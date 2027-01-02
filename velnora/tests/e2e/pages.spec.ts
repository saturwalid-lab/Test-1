import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { href, LANGS, routeKeys } from "../../src/lib/routes";

const all = LANGS.flatMap((l) => routeKeys.map((k) => ({ l, k, path: href(l, k) })));
const WIDTHS = [320, 375, 390, 768, 1024, 1440, 1920];

test("Alle Seiten: Status, Metadaten, hreflang, strukturierte Daten, interne Links", async ({ request }) => {
  const titles = new Map<string, string>();
  const links = new Set<string>();
  for (const { l, path } of all) {
    const res = await request.get(path, { maxRedirects: 0 });
    expect(res.status(), path).toBe(200);
    const html = await res.text();
    const one = (re: RegExp) => re.exec(html)?.[1] ?? "";
    expect(one(/<html lang="(\w+)"/), path).toBe(l);
    const title = one(/<title>([^<]+)<\/title>/);
    expect(title.length, path).toBeGreaterThan(8);
    expect(titles.get(`${l}${title}`), `${path} Titel doppelt`).toBeUndefined();
    titles.set(`${l}${title}`, path);
    const desc = one(/<meta name="description" content="([^"]+)"/);
    expect(desc.length, `${path} Beschreibung`).toBeGreaterThan(20);
    expect((html.match(/<h1[\s>]/g) ?? []).length, `${path} h1`).toBe(1);
    expect(one(/<link rel="canonical" href="([^"]+)"/).replace(/\/$/, ""), path).toBe(`http://localhost:3101${path}`.replace(/\/$/, ""));
    for (const h of ["de", "en", "x-default"]) expect(html, path).toMatch(new RegExp(`hrefLang="${h}"`, "i"));
    for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(m[1]!);
    for (const m of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)) links.add(m[1]!);
    expect(html, path).not.toMatch(/undefined<|\[object Object\]|lorem ipsum/i);
  }
  const known = new Set(all.map((a) => a.path));
  expect([...links].filter((x) => !known.has(x))).toEqual([]);
});

test("Kopfzeilen, CSP, robots, Sitemap und 404", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toMatch(/script-src 'self' 'nonce-[^']+' 'strict-dynamic';/);
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["x-powered-by"]).toBeUndefined();
  expect(h["set-cookie"]).toBeUndefined();
  const map = await (await request.get("/sitemap.xml")).text();
  expect(map).toContain("/en/services");
  for (const m of map.matchAll(/<loc>([^<]+)<\/loc>/g)) expect((await request.get(new URL(m[1]!).pathname)).status(), m[1]).toBe(200);
  for (const p of ["/gibtsnicht", "/en/nope", "/projekte/unbekannt"]) expect((await request.get(p)).status(), p).toBe(404);
  expect((await request.get("/en/leistungen", { maxRedirects: 0 })).headers().location).toBe("/en/services");
});

for (const w of WIDTHS)
  test(`Kein horizontaler Überlauf bei ${w}px, keine Konsolenfehler`, async ({ browser }) => {
    test.setTimeout(90_000);
    const page = await browser.newPage({ viewport: { width: w, height: 800 }, reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(`${page.url()}: ${m.text()}`));
    page.on("pageerror", (e) => errors.push(`${page.url()}: ${e.message}`));
    for (const { path } of all) {
      await page.goto(path, { waitUntil: "load" });
      const over = await page.evaluate(() => {
        const W = document.documentElement.clientWidth;
        return document.documentElement.scrollWidth > W ? [...document.querySelectorAll("main *, header *, footer *")].filter((e) => e.getBoundingClientRect().right > W + 1).slice(0, 2).map((e) => e.outerHTML.slice(0, 140)) : null;
      });
      expect.soft(over, `${path} @${w}`).toBeNull();
    }
    expect(errors).toEqual([]);
    await page.close();
  });

// Zwei Hälften je Sprache und Farbschema, damit sich die Läufe gut auf die Worker verteilen.
for (const scheme of ["light", "dark"] as const)
  for (const half of [0, 1])
    test(`Barrierefreiheit (axe, WCAG 2.2 AA): ${scheme}, Teil ${half + 1}`, async ({ browser }) => {
      test.setTimeout(120_000);
      const ctx = await browser.newContext({ colorScheme: scheme, reducedMotion: "reduce", bypassCSP: true, viewport: { width: scheme === "light" ? 1280 : 390, height: 900 } });
      const page = await ctx.newPage();
      for (const { path } of all.filter((_, i) => i % 2 === half)) {
        await page.goto(path, { waitUntil: "load" });
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
        expect.soft(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 2).map((n) => n.target.join(" ")).join(" | ")}`), path).toEqual([]);
      }
      await ctx.close();
    });
