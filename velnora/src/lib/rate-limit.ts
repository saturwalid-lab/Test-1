/**
 * Gleitendes Zeitfenster im Arbeitsspeicher. Genügt für eine einzelne Instanz;
 * bei mehreren Instanzen durch einen gemeinsamen Speicher ersetzen (siehe SECURITY.md).
 */
const hits = new Map<string, number[]>();
const MAX_KEYS = 20_000;

export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()) {
  const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (list.length >= limit) {
    hits.set(key, list);
    return { ok: false as const, retryAfter: Math.ceil((windowMs - (now - list[0]!)) / 1000) };
  }
  list.push(now);
  hits.delete(key); // neu einsortieren → Map-Reihenfolge = zuletzt benutzt
  hits.set(key, list);
  if (hits.size > MAX_KEYS) hits.delete(hits.keys().next().value!);
  return { ok: true as const, retryAfter: 0 };
}
