/**
 * Geometrie der Marke VELNORA – einzige Quelle für Website-Logo und Asset-Export.
 * Markensymbol: 64er-Raster. Der rechte Arm des V ist durchtrennt und setzt sich
 * als eigenständiges Segment fort („weitergedacht“).
 */
export const MARK = {
  size: 64,
  body: "M4 10H19L32 37.9L36.61 28H51.61L39.5 54H24.5Z",
  segment: "M45 10H60L53.94 23H38.94Z",
} as const;

/** Wortmarke, Versalhöhe 100. Eigens gezeichnete Buchstaben, keine Schriftdatei nötig. */
const V = "M0 0H17L44 76.06L71 0H88L52.5 100H35.5Z";
const E = "M0 0H58V14.5H15.5V42.75H54V57.25H15.5V85.5H58V100H0Z";
const L = "M0 0H15.5V85.5H54V100H0Z";
const N = "M0 0H17L62.5 74V0H78V100H61L15.5 26V100H0Z";
const O = "M51 -1A51 51 0 1 0 51 101A51 51 0 1 0 51 -1ZM51 14A36 36 0 1 1 51 86A36 36 0 1 1 51 14Z";
const R =
  "M0 0H43A30.5 30.5 0 0 1 50.6 60.05L73 100H55.2L33.5 61H15.5V100H0ZM15.5 14.5V46.5H42.5A16 16 0 0 0 42.5 14.5Z";
const A = "M35.5 0H52.5L88 100H71L44 23.94L17 100H0Z";

export const WORDMARK = {
  height: 100,
  width: 661,
  letters: [
    { d: V, x: 0 },
    { d: E, x: 102 },
    { d: L, x: 185 },
    { d: N, x: 261 },
    { d: O, x: 361 },
    { d: R, x: 487 },
    { d: A, x: 573 },
  ],
} as const;

export const COLORS = {
  obsidian: "#101216",
  porcelain: "#F7F8FA",
  blue: "#849DFA",
  titanium: "#69717E",
  silver: "#DDE3ED",
} as const;
