/** Erzeugt alle Marken-Dateien aus src/lib/brand-geometry.ts:  npm run brand */
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import sharp from "sharp";
import { COLORS as C, MARK, WORDMARK } from "../src/lib/brand-geometry.ts";

const require = createRequire(import.meta.url);
const fontkit = require("fontkit");
const fontFile = new URL("../src/fonts/instrument-sans-latin-wght-normal.woff2", import.meta.url).pathname;
const base = fontkit.openSync(fontFile);

/** Text als Pfad, damit keine Schriftdatei in den Assets steckt. */
function textPath(text: string, size: number, weight: number, x: number, y: number, tracking = 0) {
  const font = base.getVariation({ wght: weight });
  const k = size / font.unitsPerEm;
  const run = font.layout(text);
  let cx = x;
  let out = "";
  run.glyphs.forEach((g: { path: { toSVG(): string } }, i: number) => {
    out += `<path transform="translate(${cx.toFixed(2)} ${y}) scale(${k.toFixed(5)} ${(-k).toFixed(5)})" d="${g.path.toSVG()}"/>`;
    cx += run.positions[i].xAdvance * k + tracking;
  });
  return { svg: out, width: cx - x - tracking };
}

const mark = (ink: string, accent: string) =>
  `<path fill="${ink}" d="${MARK.body}"/><path fill="${accent}" d="${MARK.segment}"/>`;
const word = (ink: string, x: number, y: number, h: number) =>
  `<g fill="${ink}" transform="translate(${x} ${y}) scale(${h / 100})">${WORDMARK.letters
    .map((l) => `<path transform="translate(${l.x} 0)" d="${l.d}"/>`)
    .join("")}</g>`;
const svg = (w: number, h: number, body: string, label = "VELNORA") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">${body}</svg>\n`;

// Symbol beschnitten auf seine Kontur (4..60 × 10..54), damit Lockups optisch sauber stehen.
const markAt = (ink: string, accent: string, x: number, y: number, h: number) =>
  `<g transform="translate(${x} ${y}) scale(${h / 44}) translate(-4 -10)">${mark(ink, accent)}</g>`;

const themes = {
  light: { ink: C.obsidian, accent: C.blue, sub: C.titanium },
  dark: { ink: C.porcelain, accent: C.blue, sub: "#A9B1BE" },
  black: { ink: "#000000", accent: "#000000", sub: "#000000" },
  white: { ink: "#FFFFFF", accent: "#FFFFFF", sub: "#FFFFFF" },
} as const;

const out = new URL("../public/brand/", import.meta.url).pathname;
for (const d of ["symbol", "horizontal", "vertical", "primary", "png"]) mkdirSync(out + d, { recursive: true });

const WW = (WORDMARK.width * 36) / 100; // Wortbreite bei Versalhöhe 36
for (const [name, t] of Object.entries(themes)) {
  writeFileSync(`${out}symbol/velnora-symbol-${name}.svg`, svg(64, 64, mark(t.ink, t.accent)));
  // Horizontal: Symbol + Wortmarke
  writeFileSync(
    `${out}horizontal/velnora-horizontal-${name}.svg`,
    svg(Math.ceil(16 + 71.3 + 24 + WW + 16), 88, markAt(t.ink, t.accent, 16, 16, 56) + word(t.ink, 111.3, 26, 36)),
  );
  // Primär: mit Markenzusatz
  const sub = textPath("Digital Technologies", 17, 500, 111.3, 75, 0.6);
  writeFileSync(
    `${out}primary/velnora-primary-${name}.svg`,
    svg(Math.ceil(16 + 71.3 + 24 + WW + 16), 92, markAt(t.ink, t.accent, 16, 18, 56) + word(t.ink, 111.3, 18, 36) + `<g fill="${t.sub}">${sub.svg}</g>`, "VELNORA Digital Technologies"),
  );
  // Vertikal
  const W = Math.ceil(WW + 48);
  const s2 = textPath("Digital Technologies", 17, 500, 0, 0, 0.6);
  writeFileSync(
    `${out}vertical/velnora-vertical-${name}.svg`,
    svg(W, 216, markAt(t.ink, t.accent, W / 2 - 56, 24, 88) + word(t.ink, 24, 140, 36) + `<g fill="${t.sub}" transform="translate(${(W - s2.width) / 2} 200)">${s2.svg}</g>`, "VELNORA Digital Technologies"),
  );
}

// App-Icons: Symbol auf Obsidian, mit Schutzraum
const icon = (pad: number, radius = 0) =>
  svg(512, 512, `<rect width="512" height="512" rx="${radius}" fill="${C.obsidian}"/>` +
    `<g transform="translate(${pad} ${pad}) scale(${(512 - 2 * pad) / 64})">${mark(C.porcelain, C.blue)}</g>`);
const pub = new URL("../public/", import.meta.url).pathname;
const app = new URL("../src/app/", import.meta.url).pathname;
// Favicon reagiert auf das Farbschema des Browsers
writeFileSync(`${app}icon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 2 60 60"><style>.i{fill:${C.obsidian}}.a{fill:#5f7bea}@media(prefers-color-scheme:dark){.i{fill:${C.porcelain}}.a{fill:${C.blue}}}</style><path class="i" d="${MARK.body}"/><path class="a" d="${MARK.segment}"/></svg>\n`);
const png = (s: string, size: number, file: string) => sharp(Buffer.from(s), { density: 300 }).resize(size, size).png({ compressionLevel: 9 }).toFile(file);
await png(icon(76), 180, `${app}apple-icon.png`);
await png(icon(64, 96), 192, `${pub}icon-192.png`);
await png(icon(64, 96), 512, `${pub}icon-512.png`);
await png(icon(112), 512, `${pub}icon-maskable-512.png`);
for (const [n, t] of Object.entries(themes)) await png(svg(64, 64, mark(t.ink, t.accent)), 1024, `${out}png/velnora-symbol-${n}-1024.png`);

// favicon.ico (PNG-Container 32 px)
const p32 = await sharp(Buffer.from(icon(36, 80))).resize(32, 32).png().toBuffer();
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head[6] = 32; head[7] = 32; head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
head.writeUInt32LE(p32.length, 14); head.writeUInt32LE(22, 18);
writeFileSync(`${app}favicon.ico`, Buffer.concat([head, p32]));

// Open-Graph-Bilder
for (const [lang, lines] of Object.entries({ de: ["Digital. Intelligent.", "Weitergedacht."], en: ["Design. Intelligence.", "Growth."] })) {
  const l1 = textPath(lines[0]!, 76, 600, 72, 372, -1.6).svg;
  const l2 = textPath(lines[1]!, 76, 600, 72, 458, -1.6).svg;
  const sub = textPath("Digital Technologies · Hannover", 26, 500, 72, 558).svg;
  const og = svg(1200, 630,
    `<rect width="1200" height="630" fill="${C.porcelain}"/><path d="M1010 0H1200V630H716Z" fill="${C.blue}"/>` +
    `<path d="M1010 0H1200V630H716Z" fill="none"/>` +
    markAt(C.obsidian, C.porcelain, 830, 210, 210) + markAt(C.obsidian, C.blue, 72, 72, 52) + word(C.obsidian, 160, 81, 34) +
    `<g fill="${C.obsidian}">${l1}${l2}</g><g fill="${C.titanium}">${sub}</g>`);
  await sharp(Buffer.from(og)).png({ compressionLevel: 9, palette: true }).toFile(`${pub}og-${lang}.png`);
}
console.log("Brand-Assets erzeugt.");
