import { z } from "zod";
import { ui } from "@/content/ui";
import { ContactSchema } from "@/lib/contact";
import { mailConfigured, sendMail } from "@/lib/mail";
import { rateLimit } from "@/lib/rate-limit";
import { checkFormToken, clientKey, logEvent, readJson, sameOrigin } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Envelope = z.object({
  token: z.string().max(200),
  lang: z.enum(["de", "en"]),
  website: z.string().max(500).optional(), // Honigtopf: für Menschen unsichtbar
  data: z.unknown(),
});
const fail = (error: string, status: number, extra: object = {}) => Response.json({ error, ...extra }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("failed", 403);
  const who = clientKey(req.headers);
  if (!rateLimit(`contact-try:${who}`, 30, 3_600_000).ok) return fail("rate", 429);

  const env = Envelope.safeParse(await readJson(req, 24_000));
  if (!env.success) return fail("failed", 400);
  const { token, lang, website, data } = env.data;

  const parsed = ContactSchema.safeParse(data);
  if (!parsed.success) return fail("validation", 422, { fields: [...new Set(parsed.error.issues.map((i) => String(i.path[0])))] });

  const tok = checkFormToken(token);
  if (tok === "too_fast") return fail("too_fast", 425);
  if (tok !== "ok") return fail("expired", 400);
  if (website) {
    // Ehrliche Ablehnung statt vorgetäuschtem Erfolg – falls Autofill das Feld doch einmal füllt.
    logEvent("contact_spam");
    return fail("failed", 400);
  }
  if (!mailConfigured()) return fail("not_configured", 503);
  if (!rateLimit(`contact:${who}`, 5, 3_600_000).ok || !rateLimit("contact:all", 60, 3_600_000).ok) return fail("rate", 429);

  const d = parsed.data;
  const t = ui("de").contact;
  const text = [
    `Anliegen: ${t.services[d.service]}`,
    `Name: ${d.name}`,
    `Unternehmen: ${d.company}`,
    `E-Mail: ${d.email}`,
    `Telefon: ${d.phone ?? "–"}`,
    `Budget: ${d.budget ? t.budgets[d.budget] : "–"}`,
    `Zeitraum: ${d.timeframe ? t.timeframes[d.timeframe] : "–"}`,
    `Sprache der Website: ${lang}`,
    "",
    d.message,
  ].join("\n");
  try {
    await sendMail({ subject: `Projektanfrage: ${t.services[d.service]} – ${d.company}`, text, replyTo: { name: d.name, address: d.email } });
  } catch (e) {
    logEvent("contact_mail_error", { code: String((e as { code?: string }).code ?? "unknown") });
    return fail("failed", 502);
  }
  logEvent("contact_sent", { service: d.service });
  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
