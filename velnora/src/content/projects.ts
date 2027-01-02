import type { Item, L } from "./types";

/**
 * PORTFOLIO – hier bearbeiten.
 * status steuert die sichtbare Kennzeichnung:
 *   study   = Designstudie (fiktiver Auftraggeber)
 *   demo    = technische Demo
 *   concept = Konzept in Vorbereitung, keine bestätigte Geschäftsbeziehung
 *   live    = veröffentlicht; erst setzen, wenn Freigabe des Kunden schriftlich vorliegt
 */
export type ProjectStatus = "study" | "demo" | "concept" | "live";
export type ProjectKey = "nordlicht" | "wild" | "velnora" | "tayler" | "manti";
export type Project = {
  key: ProjectKey;
  name: string;
  status: ProjectStatus;
  image?: string; // unter /public/projects
  tone: "blue" | "obsidian" | "silver";
  text: L<{ kind: string; summary: string; disclosure: string; sections: Item[]; facts: Item[] }>;
};

export const projects: Project[] = [
  {
    key: "nordlicht",
    name: "Nordlicht Energie",
    status: "study",
    image: "nordlicht",
    tone: "blue",
    text: {
      de: {
        kind: "Website für Photovoltaik und Speicher",
        summary: "Eine One-Page-Website, die Photovoltaik und Batteriespeicher mit Tagesverlauf, Vergleich und Rechner verständlich macht.",
        disclosure: "Designstudie mit fiktivem Unternehmen. Zahlen, Bewertungen und Kontaktdaten in der Studie sind erfunden. Es besteht keine Geschäftsbeziehung zu einem Unternehmen dieses Namens.",
        sections: [
          { t: "Ausgangsfrage", d: "Wie erklärt man eine Technik, deren Nutzen sich über den Tag verändert, ohne Interessenten mit Fachbegriffen zu verlieren?" },
          { t: "Ansatz", d: "Ein Tagesverlauf zeigt Erzeugung und Verbrauch im Wechsel. Ein Rechner übersetzt das in eine Beispielrechnung für das eigene Dach." },
          { t: "Umsetzung", d: "Statisches HTML, CSS und JavaScript ohne externe Abhängigkeiten. Eine saisonale Edition lässt sich über einen einzigen Schalter zu- und abschalten." },
        ],
        facts: [{ t: "Umfang", d: "Konzept, Design, Entwicklung" }, { t: "Technik", d: "HTML, CSS, JavaScript" }, { t: "Besonderheit", d: "Interaktiver Rechner" }],
      },
      en: {
        kind: "Website for photovoltaics and storage",
        summary: "A one-page website that explains photovoltaics and battery storage with a daily curve, a comparison and a calculator.",
        disclosure: "Design study for a fictional company. Figures, reviews and contact details in the study are invented. There is no business relationship with any company of this name.",
        sections: [
          { t: "Starting question", d: "How do you explain a technology whose benefit changes over the day without losing people in jargon?" },
          { t: "Approach", d: "A daily curve shows generation and consumption in turn. A calculator translates that into an example for your own roof." },
          { t: "Implementation", d: "Static HTML, CSS and JavaScript with no external dependencies. A seasonal edition can be switched on and off with a single setting." },
        ],
        facts: [{ t: "Scope", d: "Concept, design, development" }, { t: "Technology", d: "HTML, CSS, JavaScript" }, { t: "Highlight", d: "Interactive calculator" }],
      },
    },
  },
  {
    key: "velnora",
    name: "VELNORA Plattform",
    status: "demo",
    tone: "obsidian",
    text: {
      de: {
        kind: "Marke, Website und KI-Assistent",
        summary: "Unser eigener Auftritt als Referenz: eigenständige Marke, zweisprachige Website, Werkzeuge und der KI-Assistent VELA.",
        disclosure: "Eigenes Projekt von VELNORA. Kein Kundenauftrag.",
        sections: [
          { t: "Ausgangsfrage", d: "Wie zeigt ein junges Digitalunternehmen, was es kann, ohne mit Kunden oder Zahlen zu werben, die es nicht belegen kann?" },
          { t: "Ansatz", d: "Die Website ist selbst der Nachweis. Rechner, Konfigurator, Website-Check und Assistent sind echte Funktionen, keine Abbildungen davon." },
          { t: "Umsetzung", d: "Gezeichnete Wort- und Bildmarke, lokal gehostete Schrift, keine Tracker, strikte Content Security Policy und eine Gestaltung, die auch ohne Animation funktioniert." },
        ],
        facts: [{ t: "Umfang", d: "Marke, Design, Entwicklung" }, { t: "Technik", d: "Next.js, TypeScript" }, { t: "Besonderheit", d: "KI-Assistent VELA" }],
      },
      en: {
        kind: "Brand, website and AI assistant",
        summary: "Our own presence as a reference: a distinctive brand, a bilingual website, tools and the AI assistant VELA.",
        disclosure: "VELNORA's own project. Not a client commission.",
        sections: [
          { t: "Starting question", d: "How does a young digital company show what it can do without advertising clients or figures it can't prove?" },
          { t: "Approach", d: "The website itself is the evidence. Calculator, configurator, website check and assistant are working features, not pictures of them." },
          { t: "Implementation", d: "A drawn word and figurative mark, self-hosted type, no trackers, a strict content security policy and a design that also works without animation." },
        ],
        facts: [{ t: "Scope", d: "Brand, design, development" }, { t: "Technology", d: "Next.js, TypeScript" }, { t: "Highlight", d: "AI assistant VELA" }],
      },
    },
  },
  {
    key: "wild",
    name: "Wild Travel",
    status: "demo",
    image: "wild",
    tone: "silver",
    text: {
      de: {
        kind: "Animierter Einstieg für eine Reisemarke",
        summary: "Ein einzelner Bildschirm, auf dem sich der Markenname öffnet und Raum für Bewegtbild schafft.",
        disclosure: "Technische Demo für eine fiktive Marke. Keine Geschäftsbeziehung, kein echtes Angebot.",
        sections: [
          { t: "Ausgangsfrage", d: "Wie viel Wirkung lässt sich allein mit Schrift, Bewegung und Weißraum erzielen?" },
          { t: "Ansatz", d: "Der Markenname ist zugleich die Bühne. Die Animation dauert nur kurz und führt den Blick." },
          { t: "Umsetzung", d: "HTML, CSS und JavaScript ohne Framework, Schrift lokal eingebunden." },
        ],
        facts: [{ t: "Umfang", d: "Design, Animation" }, { t: "Technik", d: "HTML, CSS, JavaScript" }, { t: "Besonderheit", d: "Typografische Animation" }],
      },
      en: {
        kind: "Animated opening for a travel brand",
        summary: "A single screen on which the brand name opens to make room for moving images.",
        disclosure: "Technical demo for a fictional brand. No business relationship, no real offer.",
        sections: [
          { t: "Starting question", d: "How much impact can you achieve with type, motion and white space alone?" },
          { t: "Approach", d: "The brand name is also the stage. The animation is brief and guides the eye." },
          { t: "Implementation", d: "HTML, CSS and JavaScript without a framework, self-hosted type." },
        ],
        facts: [{ t: "Scope", d: "Design, animation" }, { t: "Technology", d: "HTML, CSS, JavaScript" }, { t: "Highlight", d: "Typographic animation" }],
      },
    },
  },
  {
    key: "tayler",
    name: "Tayler Hair & Style",
    status: "concept",
    tone: "silver",
    text: {
      de: {
        kind: "Konzept für einen Salon-Auftritt",
        summary: "Ein Konzept für Website und Online-Terminbuchung im Bereich Hair & Style.",
        disclosure: "Konzept in Vorbereitung. Die Nennung bedeutet keine bestätigte Geschäftsbeziehung und keine Veröffentlichung im Auftrag des genannten Unternehmens.",
        sections: [
          { t: "Idee", d: "Leistungen, Preise und freie Termine sollen ohne Umwege auffindbar sein, auch abends am Handy." },
          { t: "Geplanter Umfang", d: "Markenauftritt, Leistungsübersicht, Anbindung eines Buchungssystems." },
          { t: "Stand", d: "Bilder und Details folgen, sobald Inhalte und Freigaben vorliegen." },
        ],
        facts: [{ t: "Status", d: "In Vorbereitung" }, { t: "Bereich", d: "Friseure & Beauty" }],
      },
      en: {
        kind: "Concept for a salon website",
        summary: "A concept for a website and online booking in the hair and style sector.",
        disclosure: "Concept in preparation. Its mention implies neither a confirmed business relationship nor publication on behalf of the named company.",
        sections: [
          { t: "Idea", d: "Services, prices and free appointments should be easy to find, even in the evening on a phone." },
          { t: "Planned scope", d: "Brand presence, service overview, connection to a booking system." },
          { t: "Status", d: "Images and details will follow once content and approvals are in place." },
        ],
        facts: [{ t: "Status", d: "In preparation" }, { t: "Sector", d: "Hair & beauty" }],
      },
    },
  },
  {
    key: "manti",
    name: "MANTI love",
    status: "concept",
    tone: "obsidian",
    text: {
      de: {
        kind: "Konzept für einen Markenauftritt",
        summary: "Ein Konzept für Marke und Website. Die inhaltliche Ausarbeitung steht noch aus.",
        disclosure: "Konzept in Vorbereitung. Die Nennung bedeutet keine bestätigte Geschäftsbeziehung und keine Veröffentlichung im Auftrag des genannten Unternehmens.",
        sections: [
          { t: "Idee", d: "Ein eigenständiger Auftritt, der Marke und Angebot auf einer klaren Seite zusammenführt." },
          { t: "Stand", d: "Beschreibung, Bilder und Umfang folgen, sobald Inhalte und Freigaben vorliegen." },
        ],
        facts: [{ t: "Status", d: "In Vorbereitung" }],
      },
      en: {
        kind: "Concept for a brand presence",
        summary: "A concept for brand and website. The content is still to be worked out.",
        disclosure: "Concept in preparation. Its mention implies neither a confirmed business relationship nor publication on behalf of the named company.",
        sections: [
          { t: "Idea", d: "A distinctive presence that brings brand and offer together on one clear page." },
          { t: "Status", d: "Description, images and scope will follow once content and approvals are in place." },
        ],
        facts: [{ t: "Status", d: "In preparation" }],
      },
    },
  },
];
