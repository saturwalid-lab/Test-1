import { euro, pricing } from "../config/pricing.ts";
import type { Lang } from "./routes.ts";

/** Setzt die zentral konfigurierten Preise in Wissenstexte ein. */
export const fillPrices = (s: string, lang: Lang) =>
  s
    .replace("{starter}", euro(pricing.packages.starter, lang))
    .replace("{business}", euro(pricing.packages.business, lang))
    .replace("{intelligence}", euro(pricing.packages.intelligence, lang))
    .replace("{care}", euro(pricing.care.essential, lang));
