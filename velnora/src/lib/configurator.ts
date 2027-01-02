import type { CareId, ModuleId, PackageId } from "@/config/pricing";
import { pricing } from "@/config/pricing";
import { pricingText } from "@/content/pricing";
import { ui } from "@/content/ui";
import type { Lang } from "./routes";

const own = <T extends object>(o: T, k: unknown): k is keyof T => typeof k === "string" && Object.hasOwn(o, k);

/** Baut aus geprüften Query-Parametern den Vorschlagstext für das Anfrageformular. Freitext aus der URL wird nie übernommen. */
export function summarize(lang: Lang, q: { paket?: unknown; module?: unknown; betreuung?: unknown }) {
  if (!own(pricing.packages, q.paket)) return null;
  const t = pricingText[lang];
  const p = ui(lang).contact.prefill;
  const mods = typeof q.module === "string" ? [...new Set(q.module.split(","))].filter((m) => own(t.modules, m)) as ModuleId[] : [];
  const care = own(pricing.care, q.betreuung) ? t.care[q.betreuung as CareId].name : p.none;
  return `${p.intro}\n${p.pkg}: ${t.packages[q.paket as PackageId].name}\n${p.modules}: ${mods.length ? mods.map((m) => t.modules[m].t).join(", ") : p.none}\n${p.care}: ${care}\n\n`;
}
