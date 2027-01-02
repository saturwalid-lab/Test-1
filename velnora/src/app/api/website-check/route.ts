import { z } from "zod";
import { analyzeHtml } from "@/lib/html-checks";
import { parsePublicUrl } from "@/lib/public-address";
import { rateLimit } from "@/lib/rate-limit";
import { BlockedError, fetchPublic } from "@/lib/safe-fetch";
import { clientKey, logEvent, readJson, sameOrigin } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Body = z.object({ url: z.string().min(3).max(300), lang: z.enum(["de", "en"]) });
const fail = (error: string, status: number) => Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

const Psi = z.object({
  lighthouseResult: z.object({
    categories: z.record(z.string(), z.object({ score: z.number().nullable() })),
    audits: z.record(z.string(), z.object({ displayValue: z.string().optional() }).loose()),
  }),
});

async function pageSpeed(url: URL, lang: string) {
  const key = process.env.PAGESPEED_API_KEY?.trim();
  if (!key) return { state: "off" as const };
  try {
    const q = new URLSearchParams({ url: url.toString(), strategy: "mobile", locale: lang });
    for (const c of ["performance", "accessibility", "best-practices", "seo"]) q.append("category", c);
    const res = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${q}`, { headers: { "X-Goog-Api-Key": key }, signal: AbortSignal.timeout(60_000), cache: "no-store" });
    if (!res.ok) throw new Error(String(res.status));
    const { categories: c, audits: a } = Psi.parse(await res.json()).lighthouseResult;
    const score = (k: string) => (typeof c[k]?.score === "number" ? Math.round(c[k].score * 100) : null);
    return {
      state: "ok" as const,
      scores: { performance: score("performance"), accessibility: score("accessibility"), bestPractices: score("best-practices"), seo: score("seo") },
      metrics: { LCP: a["largest-contentful-paint"]?.displayValue, CLS: a["cumulative-layout-shift"]?.displayValue, TBT: a["total-blocking-time"]?.displayValue },
    };
  } catch {
    logEvent("psi_error");
    return { state: "failed" as const };
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("generic", 403);
  if (!rateLimit(`check:${clientKey(req.headers)}`, 6, 600_000).ok || !rateLimit("check:all", 120, 3_600_000).ok) return fail("rate", 429);
  const body = Body.safeParse(await readJson(req, 2_000));
  const url = body.success ? parsePublicUrl(body.data.url) : null;
  if (!body.success || !url) return fail("invalid", 422);

  let page;
  try {
    page = await fetchPublic(url);
  } catch (e) {
    return e instanceof BlockedError ? fail("blocked", 422) : fail("unreachable", 502);
  }
  const type = String(page.headers["content-type"] ?? "");
  if (!/text\/html|application\/xhtml/i.test(type)) return fail("html", 422);
  const robotsHeader = page.headers["x-robots-tag"];
  const checks = analyzeHtml(page.body, { https: page.url.protocol === "https:", status: page.status, ms: page.ms, robotsHeader: Array.isArray(robotsHeader) ? robotsHeader.join(",") : robotsHeader });
  // PageSpeed erst nach erfolgreicher eigener Prüfung: nur öffentliche, erreichbare Ziele.
  const psi = page.status < 400 ? await pageSpeed(page.url, body.data.lang) : { state: "off" as const };
  return Response.json({ url: page.url.origin + page.url.pathname, checks, psi }, { headers: { "Cache-Control": "no-store" } });
}
