/**
 * Zentrale Routentabelle. Deutsch liegt an der Wurzel (/leistungen), Englisch unter /en/….
 * Intern existiert jede Seite einmal unter src/app/[lang]/<deutscher Pfad>;
 * next.config.ts leitet daraus Rewrites und Redirects ab.
 */
export const LANGS = ["de", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const routes = {
  home: { de: "", en: "" },
  services: { de: "leistungen", en: "services" },
  "services/webdesign": { de: "leistungen/premium-webdesign", en: "services/premium-web-design" },
  "services/branding": { de: "leistungen/branding-corporate-design", en: "services/branding-corporate-design" },
  "services/assistants": { de: "leistungen/ki-assistenten", en: "services/ai-assistants" },
  "services/consulting": { de: "leistungen/ki-management-beratung", en: "services/ai-management-consulting" },
  "services/automation": { de: "leistungen/prozessautomatisierung", en: "services/process-automation" },
  "services/visibility": { de: "leistungen/digitale-sichtbarkeit-seo", en: "services/digital-visibility-seo" },
  "services/crm": { de: "leistungen/crm-unternehmenssysteme", en: "services/crm-business-systems" },
  "services/care": { de: "leistungen/hosting-wartung-sicherheit", en: "services/hosting-maintenance-security" },
  ai: { de: "ki-automatisierung", en: "ai-automation" },
  industries: { de: "branchen", en: "industries" },
  "industries/gastro": { de: "branchen/restaurants-gastronomie", en: "industries/restaurants-hospitality" },
  "industries/beauty": { de: "branchen/friseure-beauty", en: "industries/hair-beauty" },
  "industries/creative": { de: "branchen/fotografie-kreativ", en: "industries/photography-creative" },
  "industries/trades": { de: "branchen/handwerk", en: "industries/trades" },
  "industries/realestate": { de: "branchen/immobilien", en: "industries/real-estate" },
  "industries/energy": { de: "branchen/energie", en: "industries/energy" },
  "industries/b2b": { de: "branchen/b2b-dienstleister", en: "industries/b2b-services" },
  "industries/startups": { de: "branchen/start-ups-selbststaendige", en: "industries/start-ups-freelancers" },
  projects: { de: "projekte", en: "projects" },
  "projects/nordlicht": { de: "projekte/nordlicht-energie", en: "projects/nordlicht-energie" },
  "projects/tayler": { de: "projekte/tayler-hair-style", en: "projects/tayler-hair-style" },
  "projects/manti": { de: "projekte/manti-love", en: "projects/manti-love" },
  "projects/wild": { de: "projekte/wild-travel", en: "projects/wild-travel" },
  "projects/velnora": { de: "projekte/velnora-plattform", en: "projects/velnora-platform" },
  about: { de: "ueber-uns", en: "about" },
  pricing: { de: "preise", en: "pricing" },
  configurator: { de: "projekt-konfigurator", en: "project-configurator" },
  check: { de: "website-check", en: "website-check" },
  roi: { de: "ki-roi-rechner", en: "ai-roi-calculator" },
  knowledge: { de: "wissen", en: "insights" },
  "knowledge/cost": { de: "wissen/was-kostet-eine-unternehmenswebsite", en: "insights/what-does-a-business-website-cost" },
  "knowledge/chatbot": { de: "wissen/ki-assistent-oder-chatbot", en: "insights/ai-assistant-or-chatbot" },
  "knowledge/automation": { de: "wissen/welche-prozesse-automatisieren", en: "insights/which-processes-to-automate" },
  "knowledge/localseo": { de: "wissen/local-seo-hannover", en: "insights/local-seo-hannover" },
  contact: { de: "kontakt", en: "contact" },
  faq: { de: "faq", en: "faq" },
  imprint: { de: "impressum", en: "legal-notice" },
  privacy: { de: "datenschutz", en: "privacy" },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;
export const routeKeys = Object.keys(routes) as RouteKey[];

export function href(lang: Lang, key: RouteKey, query?: Record<string, string>): string {
  const p = routes[key][lang];
  const path = lang === "de" ? `/${p}` : p ? `/en/${p}` : "/en";
  return query ? `${path}?${new URLSearchParams(query)}` : path;
}

/** Löst ein internes Segment (deutscher Slug) innerhalb eines Bereichs auf. */
export function keyFromSlug(area: string, slug: string): RouteKey | undefined {
  return routeKeys.find((k) => k.startsWith(`${area}/`) && routes[k].de.split("/")[1] === slug);
}

export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);
