import type { Lang } from "../lib/routes.ts";

/**
 * ZENTRALE PREISKONFIGURATION
 * Alle Preise der Website (Startseite, Preisseite, Konfigurator, VELA) kommen von hier.
 * Solange `approved` false ist, erscheint überall der Hinweis „vorläufiger Preisentwurf“.
 */
export const pricing = {
  approved: false,
  currency: "EUR",
  packages: {
    starter: 499,
    business: 1299,
    intelligence: 2499,
  },
  care: {
    essential: 49,
    businessCare: 99,
    intelligenceCare: 199,
  },
  /** Zusatzmodule im Konfigurator. null = „auf Anfrage“, bis ein Preis freigegeben ist. */
  modules: {
    booking: null,
    assistant: null,
    automation: null,
    crm: null,
    branding: null,
    seo: null,
    multilingual: null,
    interactive3d: null,
  } as Record<ModuleId, number | null>,
} as const;

export type PackageId = "starter" | "business" | "intelligence";
export type CareId = "essential" | "businessCare" | "intelligenceCare";
export type ModuleId =
  | "booking" | "assistant" | "automation" | "crm" | "branding" | "seo" | "multilingual" | "interactive3d";

/** Module, die laut Paketbeschreibung bereits enthalten sind. */
export const INCLUDED: Record<PackageId, ModuleId[]> = {
  starter: [],
  business: ["seo"],
  intelligence: ["assistant", "automation"],
};

export const euro = (n: number, lang: Lang, digits = 0) =>
  new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-IE", {
    style: "currency",
    currency: pricing.currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
