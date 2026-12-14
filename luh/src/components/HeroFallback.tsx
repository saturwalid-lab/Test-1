/**
 * Statisches Motiv: eigene Vektor-Illustration eines Schlossbaus, inspiriert
 * vom Welfenschloss. Ist immer im HTML vorhanden (ohne JS, ohne WebGL,
 * schwache Geräte) und liegt unter der 3D-Szene.
 */

const WIN_W = 20;
const WIN_H = 44;

function arch(x: number, y: number, w = WIN_W, h = WIN_H) {
  const r = w / 2;
  return `M${x} ${y + h}V${y + r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h}Z`;
}

function windowRow(x0: number, x1: number, y: number, step: number) {
  const out: string[] = [];
  for (let x = x0; x + WIN_W <= x1; x += step) out.push(arch(x, y));
  return out.join("");
}

function crenels(x0: number, x1: number, y: number, size = 10, gap = 8) {
  const out: string[] = [];
  for (let x = x0; x + size <= x1; x += size + gap) out.push(`M${x} ${y}h${size}v-${size}h-${size}Z`);
  return out.join("");
}

const rows = [588, 650, 712];

const windows = [
  ...rows.map((y) => windowRow(402, 680, y, 38)),
  ...rows.map((y) => windowRow(928, 1210, y, 38)),
  ...rows.map((y) => windowRow(248, 372, y - 28, 42)),
  ...rows.map((y) => windowRow(1238, 1362, y - 28, 42)),
  windowRow(742, 868, 532, 42),
  windowRow(742, 868, 604, 42),
].join("");

const battlements = [
  crenels(380, 690, 560),
  crenels(910, 1220, 560),
  crenels(220, 380, 520),
  crenels(1220, 1380, 520),
  crenels(730, 870, 480),
  crenels(690, 730, 420, 8, 6),
  crenels(870, 910, 420, 8, 6),
].join("");

const trees = [
  [150, 742, 46], [98, 760, 34], [1450, 742, 46], [1506, 760, 34],
  [560, 800, 30], [1040, 800, 30], [470, 812, 24], [1130, 812, 24],
];

export function HeroFallback() {
  return (
    <svg
      className="hero__fallback"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-labelledby="hero-fallback-title"
    >
      <title id="hero-fallback-title">
        Illustration: stilisierter Schlossbau mit Mittelrisalit und Ecktürmen, inspiriert vom Welfenschloss, dem Hauptgebäude der Leibniz Universität Hannover
      </title>
      <defs>
        <linearGradient id="fb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe6f1" stopOpacity="0" />
          <stop offset=".62" stopColor="#f3efe8" stopOpacity=".7" />
          <stop offset="1" stopColor="#faf8f4" />
        </linearGradient>
        <linearGradient id="fb-stone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f3ecdf" />
          <stop offset=".5" stopColor="#ebe2d0" />
          <stop offset="1" stopColor="#ddd1bb" />
        </linearGradient>
        <linearGradient id="fb-stone-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4d9c4" />
          <stop offset="1" stopColor="#d3c5ab" />
        </linearGradient>
        <linearGradient id="fb-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2d4569" />
          <stop offset="1" stopColor="#14284a" />
        </linearGradient>
        <linearGradient id="fb-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1e6c9" />
          <stop offset=".5" stopColor="#c8ae7a" />
          <stop offset="1" stopColor="#8d7446" />
        </linearGradient>
        <radialGradient id="fb-sun" cx=".78" cy=".22" r=".55">
          <stop offset="0" stopColor="#fff4dc" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff4dc" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fb-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9e3d6" />
          <stop offset="1" stopColor="#faf8f4" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#fb-sky)" />
      <rect width="1600" height="900" fill="url(#fb-sun)" />
      <rect y="780" width="1600" height="120" fill="url(#fb-ground)" />
      <path d="M720 900 L780 780 H820 L880 900Z" fill="#f6f1e7" />

      {/* Seitenflügel & Hauptflügel */}
      <rect x="380" y="560" width="840" height="220" fill="url(#fb-stone)" />
      <rect x="220" y="520" width="160" height="260" fill="url(#fb-stone-dark)" />
      <rect x="1220" y="520" width="160" height="260" fill="url(#fb-stone-dark)" />
      {/* Mittelrisalit mit Türmen */}
      <rect x="690" y="480" width="220" height="300" fill="url(#fb-stone)" />
      <rect x="690" y="420" width="40" height="360" fill="#efe7d8" />
      <rect x="870" y="420" width="40" height="360" fill="#dccfb7" />
      {/* Ecktürme */}
      <rect x="204" y="470" width="30" height="310" fill="#efe7d8" />
      <rect x="1366" y="470" width="30" height="310" fill="#d8cab0" />

      <path d={battlements} fill="#e2d7c2" />
      <path d="M204 470 L219 440 L234 470Z M1366 470 L1381 440 L1396 470Z M690 420 L710 386 L730 420Z M870 420 L890 386 L910 420Z" fill="url(#fb-metal)" />

      {/* Gesimse */}
      <path d="M380 640h310M910 640h310M380 702h310M910 702h310M220 610h160M1220 610h160M220 672h160M1220 672h160M690 580h220M690 660h220" stroke="#d2c4a9" strokeWidth="3" />
      <rect x="200" y="772" width="1200" height="8" fill="#cfc1a6" />

      <path d={windows} fill="url(#fb-glass)" />
      {/* Portal */}
      <path d={arch(770, 684, 60, 96)} fill="url(#fb-glass)" />
      <path d={arch(764, 678, 72, 102)} fill="none" stroke="url(#fb-metal)" strokeWidth="3" />

      <g fill="#a9b39a" opacity=".9">
        {trees.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy - r} r={r} />
        ))}
      </g>
    </svg>
  );
}
