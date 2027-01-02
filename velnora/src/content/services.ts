import type { Lang } from "@/lib/routes";
import type { L, ServiceKey } from "./types";
import { servicesDe } from "./services.de";
import { servicesEn } from "./services.en";

export const services = { de: servicesDe, en: servicesEn };
export const serviceKeys = Object.keys(servicesDe) as ServiceKey[];

/** Verfügbarkeit laut Geschäftsplanung – hier ändern, sobald eine Leistung produktionsreif ist. */
export type Availability = "available" | "request" | "planned";
type Offer = [de: string, en: string, status?: Availability];

export type AreaKey = "design" | "ai" | "automation" | "visibility" | "care";
export const areas: { key: AreaKey; title: string; main: ServiceKey; services: ServiceKey[]; text: L<string>; offers: Offer[] }[] = [
  {
    key: "design",
    title: "Design & Development",
    main: "webdesign",
    services: ["webdesign", "branding"],
    text: {
      de: "Websites, Landingpages und Markenauftritte, die eigenständig aussehen, schnell laden und mit dir wachsen.",
      en: "Websites, landing pages and brand identities that look distinctive, load fast and grow with you.",
    },
    offers: [
      ["Individuelle Unternehmenswebseiten", "Individual company websites"],
      ["Landingpages", "Landing pages"],
      ["Premium-Webdesign", "Premium web design"],
      ["Responsive Webentwicklung", "Responsive web development"],
      ["UX/UI-Design", "UX/UI design"],
      ["Corporate Design", "Corporate design"],
      ["Logoentwicklung", "Logo development"],
      ["Interaktive Webseiten", "Interactive websites"],
      ["3D-Animationen", "3D animations", "request"],
      ["Digitale Produktpräsentationen", "Digital product presentations"],
      ["Website-Relaunch", "Website relaunch"],
      ["Performance-Optimierung", "Performance optimisation"],
    ],
  },
  {
    key: "ai",
    title: "Artificial Intelligence",
    main: "assistants",
    services: ["assistants", "consulting"],
    text: {
      de: "Assistenten, die Fragen beantworten und Anfragen vorbereiten. Mit gepflegtem Wissen, klaren Grenzen und Übergabe an Menschen.",
      en: "Assistants that answer questions and prepare enquiries. With maintained knowledge, clear limits and human handover.",
    },
    offers: [
      ["Individuelle KI-Assistenten", "Individual AI assistants"],
      ["Intelligente Website-Chatbots", "Intelligent website chatbots"],
      ["KI-gestützte Kundenkommunikation", "AI-supported customer communication", "request"],
      ["Mehrsprachige KI-Systeme", "Multilingual AI systems"],
      ["Unternehmensinterne Wissensassistenten", "Internal knowledge assistants", "request"],
      ["KI-gestützte Dokumentenverarbeitung", "AI-supported document processing", "request"],
      ["KI-Beratung", "AI consulting"],
      ["KI-Schulungen", "AI training"],
      ["KI-gestützte Anfragequalifizierung", "AI-supported lead qualification", "request"],
      ["KI-Telefonassistenten", "AI phone assistants", "planned"],
    ],
  },
  {
    key: "automation",
    title: "Business Automation",
    main: "automation",
    services: ["automation", "crm"],
    text: {
      de: "Termine, E-Mails, Angebote und Kundendaten laufen zusammen, statt von Hand übertragen zu werden.",
      en: "Appointments, emails, quotes and customer data flow together instead of being transferred by hand.",
    },
    offers: [
      ["Automatisierte Terminbuchung", "Automated appointment booking"],
      ["Automatische Terminbestätigungen", "Automatic appointment confirmations"],
      ["E-Mail-Automatisierung", "Email automation"],
      ["CRM-Integration", "CRM integration"],
      ["Automatisierte Angebotserstellung", "Automated quote preparation", "request"],
      ["Lead-Management", "Lead management"],
      ["Digitale Kundenverwaltung", "Digital customer management"],
      ["Individuelle Dashboards", "Individual dashboards", "request"],
      ["Workflow-Automatisierung", "Workflow automation"],
      ["Schnittstellenintegration", "Interface integration", "request"],
    ],
  },
  {
    key: "visibility",
    title: "Digital Visibility",
    main: "visibility",
    services: ["visibility"],
    text: {
      de: "Saubere Technik, eindeutige Unternehmensdaten und Inhalte, die Suchende wirklich weiterbringen.",
      en: "Clean technology, unambiguous business data and content that genuinely helps people searching.",
    },
    offers: [
      ["Technische Suchmaschinenoptimierung", "Technical search engine optimisation"],
      ["Local SEO", "Local SEO"],
      ["Google Business Profile", "Google Business Profile"],
      ["Apple Business (früher Business Connect)", "Apple Business (formerly Business Connect)"],
      ["Apple Maps und Google Maps", "Apple Maps and Google Maps"],
      ["Bewertungsmanagement", "Review management"],
      ["Strukturierte Unternehmensdaten", "Structured business data"],
      ["Optimierung für KI-gestützte Suchsysteme", "Optimisation for AI-supported search"],
      ["Conversion-Optimierung", "Conversion optimisation"],
      ["Datenschutzorientierte Webanalyse", "Privacy-focused web analytics"],
    ],
  },
  {
    key: "care",
    title: "Digital Care",
    main: "care",
    services: ["care"],
    text: {
      de: "Updates, Backups, Überwachung und ein fester Ansprechpartner, damit deine Website zuverlässig bleibt.",
      en: "Updates, backups, monitoring and a fixed contact person, so your website stays reliable.",
    },
    offers: [
      ["Hosting-Betreuung", "Hosting support"],
      ["Domain-Management", "Domain management"],
      ["SSL/TLS", "SSL/TLS"],
      ["Technische Wartung", "Technical maintenance"],
      ["Sicherheitsupdates", "Security updates"],
      ["Backups", "Backups"],
      ["Fehlerüberwachung", "Error monitoring"],
      ["Performance-Monitoring", "Performance monitoring"],
      ["Laufende Website-Optimierung", "Ongoing website optimisation"],
      ["Persönlicher technischer Support", "Personal technical support"],
    ],
  },
];
export const offerLabel = (o: Offer, lang: Lang) => (lang === "de" ? o[0] : o[1]);
