import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { ui } from "@/content/ui";
import { fillPrices } from "@/lib/knowledge";
import { rateLimit } from "@/lib/rate-limit";
import { clientKey, logEvent, readJson, sameOrigin, sign, verify } from "@/lib/security";
import { velaConfig, velaMode } from "@/lib/vela/config";
import { demoAnswer } from "@/lib/vela/demo";
import { systemPrompt } from "@/lib/vela/prompt";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Body = z.object({
  lang: z.enum(["de", "en"]),
  messages: z
    .array(
      z.discriminatedUnion("role", [
        z.object({ role: z.literal("user"), content: z.string().trim().min(1).max(600) }),
        // Assistentenbeiträge nur mit unserer Signatur: Verläufe lassen sich nicht fälschen.
        z.object({ role: z.literal("assistant"), content: z.string().min(1).max(8000), sig: z.string().max(64) }),
      ]),
    )
    .min(1)
    .max(15)
    .refine((m) => m.every((x, i) => x.role === (i % 2 ? "assistant" : "user")) && m.length % 2 === 1),
});

const err = (code: string, status: number, headers?: HeadersInit) => Response.json({ error: code }, { status, headers: { "Cache-Control": "no-store", ...headers } });

// Tagesbudget im Speicher der Instanz. Zusätzlich gehört ein Ausgabenlimit ins Konto des Anbieters.
let budget = { day: "", used: 0 };
function budgetLeft() {
  const day = new Date().toISOString().slice(0, 10);
  if (budget.day !== day) budget = { day, used: 0 };
  return velaConfig().dailyTokens - budget.used;
}

let client: Anthropic | undefined;

export async function POST(req: Request) {
  if (!sameOrigin(req)) return err("forbidden", 403);
  const who = clientKey(req.headers);
  for (const [k, n, ms] of [["m", 8, 60_000], ["h", 40, 3_600_000]] as const) {
    const r = rateLimit(`vela:${k}:${who}`, n, ms);
    if (!r.ok) return err("rate", 429, { "Retry-After": String(r.retryAfter) });
  }
  const parsed = Body.safeParse(await readJson(req, 64_000));
  if (!parsed.success) return err("invalid", 400);
  const { lang, messages } = parsed.data;
  for (const m of messages) if (m.role === "assistant" && !verify("vela", m.content, m.sig)) return err("invalid", 400);
  const question = messages.at(-1)!.content;

  const enc = new TextEncoder();
  const line = (o: object) => enc.encode(`${JSON.stringify(o)}\n`);
  const headers = { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" };

  if (velaMode() === "demo") {
    const a = demoAnswer(question, lang);
    const text = a ? `${fillPrices(a.text, lang)} [[${a.link}]]` : `${ui(lang).vela.fallback} [[contact]]`;
    return new Response(Buffer.concat([line({ text }), line({ done: true, sig: sign("vela", text) })]), { headers });
  }

  if (budgetLeft() <= 0) {
    logEvent("vela_budget_exhausted");
    return err("budget", 503);
  }

  client ??= new Anthropic({ timeout: 45_000, maxRetries: 1 });
  const cfg = velaConfig();
  const abort = new AbortController();
  const stream = client.beta.messages.stream(
    {
      model: cfg.model,
      max_tokens: cfg.maxTokens,
      output_config: { effort: "low" },
      // Lehnt das Modell eine Anfrage ab, antwortet serverseitig ein Ersatzmodell (Haiku kennt das nicht).
      ...(cfg.model.includes("haiku") ? {} : { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const }),
      system: [{ type: "text", text: systemPrompt(lang), cache_control: { type: "ephemeral" } }],
      messages: messages.map(({ role, content }) => ({ role, content })),
    },
    { signal: abort.signal },
  );

  const body = new ReadableStream<Uint8Array>({
    async start(ctrl) {
      let text = "";
      try {
        for await (const ev of stream) {
          if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") {
            text += ev.delta.text;
            ctrl.enqueue(line({ text: ev.delta.text }));
          }
        }
        const msg = await stream.finalMessage();
        const u = msg.usage;
        const tokens = u.input_tokens + u.output_tokens + (u.cache_creation_input_tokens ?? 0) + Math.ceil((u.cache_read_input_tokens ?? 0) / 10);
        budget.used += tokens;
        logEvent("vela_answer", { stop: msg.stop_reason ?? "", tokens }); // keine Inhalte
        if (msg.stop_reason === "refusal" || !text.trim()) ctrl.enqueue(line({ error: "generic" }));
        else ctrl.enqueue(line({ done: true, sig: sign("vela", text) }));
      } catch (e) {
        if (!abort.signal.aborted) {
          budget.used += 2_000; // abgebrochene Antworten vorsichtig anrechnen
          logEvent("vela_error", { kind: e instanceof Anthropic.RateLimitError ? "rate" : e instanceof Anthropic.APIError ? `api_${e.status ?? "net"}` : "unknown" });
          ctrl.enqueue(line({ error: "generic" }));
        }
      }
      try {
        ctrl.close();
      } catch {
        /* Verbindung bereits beendet */
      }
    },
    cancel() {
      budget.used += 2_000;
      abort.abort();
    },
  });
  return new Response(body, { headers });
}
