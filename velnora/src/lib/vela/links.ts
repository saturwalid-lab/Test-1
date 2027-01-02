import { href, type Lang } from "../routes";
import { ui } from "../../content/ui";

/** Interne Ziele, auf die VELA verweisen darf. Im Antworttext als [[schluessel]] notiert. */
export type VelaLinks = Record<string, { href: string; label: string }>;
export function velaLinks(lang: Lang): VelaLinks {
  const n = ui(lang).nav;
  const keys = ["services", "ai", "industries", "projects", "about", "pricing", "configurator", "check", "roi", "contact", "faq", "privacy"] as const;
  return Object.fromEntries(keys.map((k) => [k, { href: href(lang, k), label: n[k] }]));
}
