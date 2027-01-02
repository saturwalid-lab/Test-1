import type { Lang } from "@/lib/routes";
import type { CareId, ModuleId, PackageId } from "@/config/pricing";

type Pkg = { name: string; for: string; items: string[] };
type Text = {
  packages: Record<PackageId, Pkg>;
  care: Record<CareId, Pkg>;
  modules: Record<ModuleId, { t: string; d: string }>;
  draft: string;
  tax: string;
  from: string;
  perMonth: string;
  extrasTitle: string;
  extras: { t: string; d: string }[];
};

export const pricingText: Record<Lang, Text> = {
  de: {
    packages: {
      starter: { name: "Starter", for: "Für den ersten professionellen Auftritt", items: ["Professionelle kleine Unternehmenswebsite", "Responsive Design", "Kontaktmöglichkeit", "SEO-Grundlagen"] },
      business: { name: "Business", for: "Für Unternehmen, die Anfragen gewinnen wollen", items: ["Individuelles Webdesign", "Erweiterte Seitenstruktur", "Hochwertige Animationen", "Local SEO", "Optionale Buchungsintegration"] },
      intelligence: { name: "Intelligence", for: "Für Website, KI und Abläufe aus einer Hand", items: ["Individuelle Premium-Website", "KI-Assistent", "Automatisierungsintegration", "Erweiterte Unternehmensfunktionen"] },
    },
    care: {
      essential: { name: "Essential", for: "Das Nötige, zuverlässig erledigt", items: ["Sicherheitsupdates", "Backups", "Überwachung der Erreichbarkeit"] },
      businessCare: { name: "Business Care", for: "Mit Raum für laufende Änderungen", items: ["Alles aus Essential", "Inhaltliche Anpassungen nach Absprache", "Performance-Monitoring"] },
      intelligenceCare: { name: "Intelligence Care", for: "Für Websites mit KI und Automatisierung", items: ["Alles aus Business Care", "Pflege der Wissensbasis", "Kontrolle von Abläufen und API-Verbrauch"] },
    },
    modules: {
      booking: { t: "Online-Terminbuchung", d: "Mit Bestätigung und Erinnerung" },
      assistant: { t: "KI-Assistent", d: "Für Website oder internes Wissen" },
      automation: { t: "Automatisierter Ablauf", d: "Zum Beispiel Angebot oder Nachfassen" },
      crm: { t: "CRM-Anbindung", d: "Anfragen landen direkt im System" },
      branding: { t: "Logo & Corporate Design", d: "Zeichen, Farben, Schrift, Vorlagen" },
      seo: { t: "Local SEO", d: "Profile, Daten und Ortsbezug" },
      multilingual: { t: "Weitere Sprache", d: "Struktur und Umsetzung" },
      interactive3d: { t: "Interaktive Elemente", d: "Rechner, Konfigurator oder 3D" },
    },
    draft: "Vorläufige Preisentwürfe, noch nicht geschäftlich freigegeben. Verbindlich ist nur ein schriftliches Angebot.",
    tax: "Angaben zur Umsatzsteuer werden vor der Freigabe ergänzt.",
    from: "ab",
    perMonth: "pro Monat",
    extrasTitle: "Was zusätzlich anfallen kann",
    extras: [
      { t: "KI- und API-Nutzung", d: "Wird vom Anbieter nach Verbrauch abgerechnet. Wir richten Obergrenzen ein und geben die Kosten ohne versteckten Aufschlag an." },
      { t: "Hosting und Domain", d: "Richten sich nach Anbieter und Leistung. Verträge laufen möglichst direkt auf dich." },
      { t: "Drittanbieter", d: "Lizenzen für Buchungs-, CRM- oder Automatisierungssoftware, Schriften und Bilder." },
      { t: "Individuelle Erweiterungen", d: "Werden vorab geschätzt und erst nach deiner Zustimmung umgesetzt." },
    ],
  },
  en: {
    packages: {
      starter: { name: "Starter", for: "For your first professional presence", items: ["Professional small business website", "Responsive design", "Contact option", "SEO basics"] },
      business: { name: "Business", for: "For companies that want to win enquiries", items: ["Individual web design", "Extended page structure", "High-quality animation", "Local SEO", "Optional booking integration"] },
      intelligence: { name: "Intelligence", for: "For website, AI and workflows from one source", items: ["Individual premium website", "AI assistant", "Automation integration", "Extended business features"] },
    },
    care: {
      essential: { name: "Essential", for: "The necessary things, done reliably", items: ["Security updates", "Backups", "Availability monitoring"] },
      businessCare: { name: "Business Care", for: "With room for ongoing changes", items: ["Everything in Essential", "Content changes by arrangement", "Performance monitoring"] },
      intelligenceCare: { name: "Intelligence Care", for: "For websites with AI and automation", items: ["Everything in Business Care", "Knowledge base upkeep", "Review of workflows and API usage"] },
    },
    modules: {
      booking: { t: "Online booking", d: "With confirmation and reminder" },
      assistant: { t: "AI assistant", d: "For website or internal knowledge" },
      automation: { t: "Automated workflow", d: "For example quotes or follow-ups" },
      crm: { t: "CRM connection", d: "Enquiries go straight into the system" },
      branding: { t: "Logo & corporate design", d: "Mark, colours, type, templates" },
      seo: { t: "Local SEO", d: "Profiles, data and local relevance" },
      multilingual: { t: "Additional language", d: "Structure and implementation" },
      interactive3d: { t: "Interactive elements", d: "Calculator, configurator or 3D" },
    },
    draft: "Preliminary draft prices, not yet approved for business. Only a written quote is binding.",
    tax: "VAT details will be added before approval.",
    from: "from",
    perMonth: "per month",
    extrasTitle: "What may come on top",
    extras: [
      { t: "AI and API usage", d: "Billed by the provider based on consumption. We set limits and pass costs on without hidden mark-ups." },
      { t: "Hosting and domain", d: "Depend on provider and service. Contracts run directly in your name where possible." },
      { t: "Third parties", d: "Licences for booking, CRM or automation software, fonts and images." },
      { t: "Individual extensions", d: "Are estimated in advance and only carried out with your consent." },
    ],
  },
};
