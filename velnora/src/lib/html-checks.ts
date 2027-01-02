/** Auswertung des ausgelieferten HTML. Gibt nur zurück, was tatsächlich vorgefunden wurde. */
export type CheckStatus = "ok" | "warn" | "bad";
export type CheckId = "https" | "status" | "response" | "title" | "description" | "viewport" | "h1" | "lang" | "alt" | "schema" | "index";
export type CheckResult = { id: CheckId; status: CheckStatus; value?: string };

const attrs = (tag: string) => {
  const out: Record<string, string> = {};
  for (const m of tag.matchAll(/([a-zA-Z:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) out[m[1]!.toLowerCase()] ??= m[2] ?? m[3] ?? m[4] ?? "";
  return out;
};
const tags = (html: string, name: string) => [...html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, "gi"))].map((m) => attrs(m[1]!));
const decode = (s: string) =>
  s.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, e: string) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " " })[e] ?? "").replace(/\s+/g, " ").trim();
const clip = (s: string) => (s.length > 120 ? `${s.slice(0, 117)}…` : s);

export function analyzeHtml(raw: string, meta: { https: boolean; status: number; ms: number; robotsHeader?: string }): CheckResult[] {
  const jsonLd = /<script\b[^>]*application\/ld\+json/i.test(raw);
  const html = raw.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1\s*>/gi, "");
  const head = html.split(/<body\b/i)[0]!;
  const metas = tags(head, "meta");
  const metaBy = (n: string) => metas.find((m) => m.name?.toLowerCase() === n)?.content;
  const title = decode(/<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(head)?.[1] ?? "");
  const desc = decode(metaBy("description") ?? "");
  const h1 = tags(html, "h1").length;
  const imgs = tags(html, "img");
  const noAlt = imgs.filter((i) => !("alt" in i)).length;
  const robots = `${metaBy("robots") ?? ""} ${meta.robotsHeader ?? ""}`;
  const len = (s: string, min: number, max: number): CheckStatus => (!s ? "bad" : s.length < min || s.length > max ? "warn" : "ok");
  return [
    { id: "https", status: meta.https ? "ok" : "bad" },
    { id: "status", status: meta.status >= 200 && meta.status < 300 ? "ok" : "bad", value: String(meta.status) },
    { id: "response", status: meta.ms <= 1000 ? "ok" : "warn", value: `${meta.ms} ms` },
    { id: "title", status: len(title, 15, 65), value: title ? clip(title) : undefined },
    { id: "description", status: len(desc, 50, 170), value: desc ? clip(desc) : undefined },
    { id: "viewport", status: metaBy("viewport")?.includes("width") ? "ok" : "bad" },
    { id: "h1", status: h1 === 1 ? "ok" : h1 ? "warn" : "bad", value: String(h1) },
    { id: "lang", status: tags(html, "html")[0]?.lang ? "ok" : "warn", value: tags(html, "html")[0]?.lang || undefined },
    ...(imgs.length ? [{ id: "alt" as const, status: noAlt ? ("warn" as const) : ("ok" as const), value: `${imgs.length - noAlt}/${imgs.length}` }] : []),
    { id: "schema", status: jsonLd || /\bitemscope\b/i.test(html) ? "ok" : "warn" },
    { id: "index", status: /\b(noindex|none)\b/i.test(robots) ? "warn" : "ok" },
  ];
}
