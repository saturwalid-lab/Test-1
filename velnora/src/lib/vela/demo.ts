import { knowledge } from "../../content/knowledge.ts";
import type { Lang } from "../routes.ts";

/** Demo-Modus: einfacher, nachvollziehbarer Abgleich von Stichwörtern – kein KI-Modell. */
export function demoAnswer(question: string, lang: Lang): { text: string; link: string } | null {
  const q = question.toLowerCase();
  const words = q.split(/[^\p{L}\p{N}-]+/u).filter(Boolean);
  let best: { score: number; id: number } | null = null;
  knowledge.forEach((k, id) => {
    let score = 0;
    for (const kw of k.keywords) {
      const hit = kw.includes(" ") ? q.includes(kw) : words.some((w) => (kw.length <= 3 ? w === kw || w.startsWith(`${kw}-`) : w.startsWith(kw)));
      if (hit) score += kw.length <= 3 ? 1.5 : 2 + kw.length / 10;
    }
    if (score && (!best || score > best.score)) best = { score, id };
  });
  const found = best as { score: number; id: number } | null;
  if (!found) return null;
  const k = knowledge[found.id]!;
  const top = (k.link ?? "contact").split("/")[0]!;
  return { text: k[lang].a, link: top };
}
