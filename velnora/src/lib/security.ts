import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Ohne FORM_SECRET gilt ein zufälliger Schlüssel je Prozess (Formulare verfallen dann bei Neustart).
 * Er liegt auf globalThis, weil Next.js dieses Modul für Seiten und API-Routen getrennt lädt.
 */
const shared = globalThis as { __velnoraSecret?: string };
const secret = process.env.FORM_SECRET || (shared.__velnoraSecret ??= randomBytes(32).toString("hex"));

export const sign = (purpose: string, value: string) =>
  createHmac("sha256", secret).update(`${purpose}\n${value}`).digest("base64url");

export function verify(purpose: string, value: string, sig: string) {
  const a = Buffer.from(sign(purpose, value));
  const b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const issueFormToken = (now = Date.now()) => `${now}.${sign("form", String(now))}`;

/** Zu schnelles Absenden (Bots) und abgelaufene Formulare erkennen – ohne Cookie. */
export function checkFormToken(token: string, now = Date.now()): "ok" | "invalid" | "too_fast" | "expired" {
  const [ts, sig] = token.split(".");
  if (!ts || !sig || !/^\d{13}$/.test(ts) || !verify("form", ts, sig)) return "invalid";
  const age = now - Number(ts);
  if (age < 3_000) return "too_fast";
  if (age > 12 * 3_600_000) return "expired";
  return "ok";
}

/**
 * IP nur als kurzlebiger, gesalzener Hash im Arbeitsspeicher – wird nie gespeichert oder protokolliert.
 * TRUSTED_PROXY_HOPS = Anzahl eigener Proxys vor der App (nginx = 1).
 */
export function clientKey(headers: Headers) {
  const hops = Math.max(1, Number(process.env.TRUSTED_PROXY_HOPS) || 1);
  const chain = (headers.get("x-forwarded-for") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  return sign("ip", chain.at(-hops) ?? "unknown").slice(0, 22);
}

/** CSRF-Schutz für JSON-Endpunkte: nur gleiche Herkunft, nur application/json. */
export function sameOrigin(req: Request) {
  if (!req.headers.get("content-type")?.startsWith("application/json")) return false;
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Liest JSON mit harter Größengrenze, unabhängig vom Content-Length-Header. */
export async function readJson(req: Request, maxBytes: number): Promise<unknown> {
  const reader = req.body?.getReader();
  if (!reader) return undefined;
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return undefined;
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return undefined;
  }
}

/** Ereignisprotokoll ohne personenbezogene Inhalte. */
export function logEvent(event: string, data: Record<string, string | number | boolean> = {}) {
  console.log(JSON.stringify({ t: new Date().toISOString(), event, ...data }));
}
