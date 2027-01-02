/**
 * Vier Anordnungen derselben 63 Bauteile für die Hero-Grafik (Ansicht 600 × 600).
 * 0 Design (Markenzeichen) · 1 Daten (Säulen) · 2 Technologie (Schichten) · 3 Intelligenz (Spirale)
 * Die letzten 9 Teile tragen die Akzentfarbe.
 */
export type Piece = { x: number; y: number; r: number; k: number; w: number; h: number };
const COUNT = 63;
export const ACCENT_FROM = COUNT - 9;

const SLOPE = 20.5 / 44; // Steigung der V-Arme
const ANGLE = (Math.atan(SLOPE) * 180) / Math.PI;

function design(): Piece[] {
  const S = 9.2;
  const ox = 300 - 32 * S;
  const oy = 300 - 32 * S;
  const body: Piece[] = [];
  const seg: Piece[] = [];
  const rowH = 4;
  for (let r = 0; r < 11; r++) {
    const cy = 10 + r * rowH + rowH / 2;
    const off = SLOPE * (cy - 10);
    const shift = (SLOPE * rowH) / 2;
    const merged = cy > 37;
    const span = merged ? 28 - off - shift - 0.3 : 15;
    const n = merged ? 2 : 3;
    const gap = 0.7;
    const w = (span - gap * (n - 1)) / n;
    for (const side of [1, -1]) {
      if (side === -1 && r === 3) continue;
      for (let i = 0; i < n; i++) {
        const cx = 4 + off + i * (w + gap) + w / 2;
        const x = side === 1 ? cx : 64 - cx;
        const p = { x: ox + x * S, y: oy + cy * S, r: 0, k: side * ANGLE, w: w * S, h: (rowH - gap) * S };
        if (side === -1 && r < 3) seg.push(p);
        else body.push(p);
      }
    }
  }
  // auf genau 54 Körperteile bringen (Restteile liegen deckungsgleich auf dem ersten)
  while (body.length < ACCENT_FROM) body.push({ ...body[body.length % 20]! });
  return [...body.slice(0, ACCENT_FROM), ...seg];
}

function data(): Piece[] {
  const cols = [2, 3, 3, 4, 4, 5, 6, 6, 7, 7, 7, 9];
  const out: Piece[] = [];
  cols.forEach((n, c) => {
    for (let i = 0; i < n; i++) out.push({ x: 300 + (c - 5.5) * 43, y: 492 - i * 43, r: 0, k: 0, w: 36, h: 36 });
  });
  return out;
}

function technology(): Piece[] {
  const a = 62;
  const out: Piece[] = [];
  for (let layer = 0; layer < 3; layer++) {
    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < 7; i++) {
        const u = i - 3;
        const v = j - 1;
        out.push({ x: 300 + (u - v) * a * 0.866, y: 452 - layer * 150 + (u + v) * a * 0.5, r: 30, k: -30, w: a * 0.88, h: a * 0.88 * 0.866 });
      }
    }
  }
  // Akzent = vordere Kacheln der obersten Schicht
  return out;
}

function intelligence(): Piece[] {
  return Array.from({ length: COUNT }, (_, idx) => {
    const i = COUNT - idx; // letzte Teile → Zentrum
    const ang = i * 137.508;
    const rad = 31.5 * Math.sqrt(i);
    const size = 17 + i * 0.3;
    return { x: 300 + rad * Math.cos((ang * Math.PI) / 180), y: 300 + rad * Math.sin((ang * Math.PI) / 180), r: ang % 360, k: 0, w: size * 1.25, h: size * 0.72 };
  });
}

const f = (n: number) => Number(n.toFixed(2));
export const transform = (p: Piece) => `translate(${f(p.x)}px, ${f(p.y)}px) rotate(${f(p.r)}deg) skewX(${f(p.k)}deg) scale(${f(p.w)}, ${f(p.h)})`;
export const FORMS = [design(), data(), technology(), intelligence()].map((a) => a.slice(0, COUNT));
