/**
 * Erzeugt das statische Motiv (public/images/welfenschloss-modell*.webp)
 * als Standbild der eigenen 3D-Szene in der Startansicht.
 *
 * Voraussetzungen: laufende Vorschau (npm run preview) und ein lokal
 * installiertes Playwright mit Chromium (nicht Teil der Abhängigkeiten).
 * Aufruf: node scripts/render-fallback.cjs
 */
const path = require("node:path");
const { chromium } = require("playwright");
const sharp = require("sharp");

const outDir = path.join(__dirname, "..", "public", "images");

(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.5 });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000/?3d=1", { waitUntil: "load" });
  await page.waitForFunction(() => document.querySelector(".hero")?.dataset.mode === "ready", null, { timeout: 30000 });
  await page.addStyleTag({
    content: `html,body,.hero,.hero__sticky,.hero__visual{background:transparent!important}
      .hero__content{visibility:hidden!important}
      .hero__visual::before,.hero__fade,.hero__veil,.hero__fallback,header,.concept-bar{opacity:0!important}`,
  });
  await page.waitForTimeout(2500);
  const box = await (await page.$(".hero__visual")).boundingBox();
  const png = await page.screenshot({ omitBackground: true, clip: box });
  await browser.close();

  const img = sharp(png).extract({ left: 0, top: 800, width: 2400, height: 550 });
  await img.clone().webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(path.join(outDir, "welfenschloss-modell.webp"));
  await img.clone().resize(1200).webp({ quality: 78, effort: 6 }).toFile(path.join(outDir, "welfenschloss-modell-1200.webp"));
  console.log("Statisches Motiv erzeugt in", outDir);
})();
