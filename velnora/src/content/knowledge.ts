import type { RouteKey } from "../lib/routes.ts";

/**
 * UNTERNEHMENSWISSENSBASIS
 * Eine Quelle für die FAQ-Seite, den Demo-Modus von VELA und den Systemprompt der KI.
 * `faq: true` zeigt den Eintrag zusätzlich auf der FAQ-Seite, `home: true` auf der Startseite.
 * `keywords` steuern nur den Demo-Modus (kleingeschrieben, Wortanfänge genügen).
 * {starter}, {business}, {intelligence}, {care} werden aus config/pricing.ts ersetzt.
 */
export type KnowledgeEntry = {
  id: string;
  faq?: boolean;
  home?: boolean;
  keywords: string[];
  link?: RouteKey;
  de: { q: string; a: string };
  en: { q: string; a: string };
};

export const knowledge: KnowledgeEntry[] = [
  {
    id: "costs", faq: true, home: true, link: "pricing",
    keywords: ["kost", "preis", "teuer", "budget", "paket", "euro", "price", "cost", "expensive", "package", "how much"],
    de: { q: "Was kostet eine Website bei VELNORA?", a: "Als Orientierung beginnt das Paket Starter ab {starter}, Business ab {business} und Intelligence ab {intelligence}. Das sind vorläufige Preisentwürfe. Ein verbindlicher Preis steht erst in einem schriftlichen Angebot, nachdem wir deinen Bedarf kennen." },
    en: { q: "What does a website from VELNORA cost?", a: "As a guide, the Starter package begins at {starter}, Business at {business} and Intelligence at {intelligence}. These are preliminary draft prices. A binding price is only given in a written quote once we know your needs." },
  },
  {
    id: "extra", faq: true, link: "pricing",
    keywords: ["zusätzlich", "versteckt", "api-kosten", "laufend", "gebühr", "lizenz", "hidden", "running", "fee", "licen"],
    de: { q: "Welche laufenden Kosten kommen hinzu?", a: "Typisch sind Domain, Hosting, optional Betreuung ab {care} im Monat und Gebühren für Drittdienste, zum Beispiel Buchungssoftware oder die Nutzung eines KI-Modells. Wir listen diese Posten vor dem Start einzeln auf." },
    en: { q: "Which running costs come on top?", a: "Typically domain, hosting, optional care from {care} per month and fees for third-party services such as booking software or the use of an AI model. We list these items individually before we start." },
  },
  {
    id: "process", faq: true, home: true, link: "services",
    keywords: ["ablauf", "prozess", "zusammenarbeit", "läuft", "schritt", "process", "work together", "steps", "collaborat"],
    de: { q: "Wie läuft ein Projekt ab?", a: "In sechs Schritten: Kennenlernen und Analyse, Strategie und Konzeption, Design und Entwicklung, Integration und Tests, Veröffentlichung, danach Betreuung und Optimierung. Nach jedem Schritt entscheidest du, ob es so weitergeht." },
    en: { q: "How does a project work?", a: "In six steps: introduction and analysis, strategy and concept, design and development, integration and testing, launch, then care and optimisation. After each step you decide whether to continue." },
  },
  {
    id: "duration", faq: true, link: "contact",
    keywords: ["dauer", "dauert", "wie lange", "zeit", "frist", "wann fertig", "how long", "duration", "deadline", "timeline"],
    de: { q: "Wie lange dauert ein Website-Projekt?", a: "Das hängt von Umfang, Textarbeit und der Geschwindigkeit der Rückmeldungen ab. Einen realistischen Zeitplan nennen wir nach dem Erstgespräch. Wenn du einen festen Termin hast, sag ihn uns gleich zu Beginn." },
    en: { q: "How long does a website project take?", a: "That depends on scope, copywriting and how quickly feedback comes in. We give you a realistic schedule after the first conversation. If you have a fixed date, tell us at the start." },
  },
  {
    id: "hosting", faq: true, home: true, link: "services/care",
    keywords: ["hosting", "server", "domain", "ssl", "wartung", "update", "backup", "maintenance"],
    de: { q: "Wer kümmert sich um Hosting und Domain?", a: "Wahlweise du selbst oder wir. Domain und Hosting-Vertrag laufen nach Möglichkeit auf deinen Namen, damit du unabhängig bleibst. Updates, Backups und Überwachung kannst du über eine monatliche Betreuung an uns abgeben." },
    en: { q: "Who takes care of hosting and domain?", a: "Either you or us. Where possible, domain and hosting contract run in your name so you stay independent. Updates, backups and monitoring can be handed to us through a monthly care plan." },
  },
  {
    id: "ai", faq: true, home: true, link: "services/assistants",
    keywords: ["ki", "assistent", "chatbot", "künstliche", "ai", "assistant", "artificial", "bot"],
    de: { q: "Was kann ein KI-Assistent, und was nicht?", a: "Er beantwortet Fragen auf Grundlage einer gepflegten Wissensbasis, nimmt Anfragen auf und arbeitet mehrsprachig. Er kann sich irren und sollte keine verbindlichen Zusagen machen. Deshalb planen wir Grenzen, Tests und die Übergabe an Menschen immer mit ein." },
    en: { q: "What can an AI assistant do, and what can't it do?", a: "It answers questions based on a maintained knowledge base, captures enquiries and works in several languages. It can be wrong and should not make binding commitments. That's why we always plan limits, tests and human handover." },
  },
  {
    id: "privacy", faq: true, home: true, link: "privacy",
    keywords: ["datenschutz", "dsgvo", "daten", "cookie", "tracking", "privacy", "gdpr", "data"],
    de: { q: "Wie geht ihr mit Datenschutz um?", a: "Wir erheben nur, was für den Zweck nötig ist, binden Schriften lokal ein und laden optionale Dienste erst nach Einwilligung. Für jeden Drittanbieter klären wir Vertrag, Datenstandort und Alternativen. Eine rechtliche Prüfung durch Fachleute ersetzt das nicht." },
    en: { q: "How do you handle data protection?", a: "We only collect what the purpose requires, host fonts locally and load optional services only after consent. For every third party we clarify contract, data location and alternatives. This does not replace a review by legal professionals." },
  },
  {
    id: "ownership", faq: true, home: true, link: "contact",
    keywords: ["eigentum", "rechte", "gehört", "quellcode", "nutzungsrecht", "own", "rights", "source code"],
    de: { q: "Wem gehört die Website am Ende?", a: "Deine Inhalte, Zugänge und Daten gehören dir. Welche Nutzungsrechte du an Gestaltung und Code erhältst, regeln wir eindeutig im Angebot. Für Schriften, Bilder oder Software Dritter gelten deren Lizenzen." },
    en: { q: "Who owns the website in the end?", a: "Your content, access and data belong to you. The usage rights you receive for design and code are set out clearly in the quote. Third-party fonts, images and software are subject to their own licences." },
  },
  {
    id: "care", faq: true, home: true, link: "pricing",
    keywords: ["betreuung", "support", "danach", "nach dem launch", "care", "after launch", "ongoing"],
    de: { q: "Was passiert nach der Veröffentlichung?", a: "Du kannst die Website selbst weiterführen oder eine monatliche Betreuung ab {care} vereinbaren. Umfang und Reaktionszeiten stehen im Betreuungsvertrag." },
    en: { q: "What happens after launch?", a: "You can run the website yourself or agree monthly care from {care}. Scope and response times are set out in the care contract." },
  },
  {
    id: "seo", faq: true, link: "services/visibility",
    keywords: ["seo", "google", "gefunden", "suchmaschine", "platz 1", "ranking", "maps", "search", "found", "visib"],
    de: { q: "Garantiert ihr eine gute Platzierung bei Google?", a: "Nein. Über Platzierungen entscheiden Suchmaschinen, und niemand kann sie seriös garantieren. Wir sorgen für saubere Technik, eindeutige Unternehmensdaten und hilfreiche Inhalte, also für die Voraussetzungen." },
    en: { q: "Do you guarantee a good Google ranking?", a: "No. Search engines decide on rankings, and nobody can seriously guarantee them. We provide clean technology, clear business data and helpful content, in other words the prerequisites." },
  },
  {
    id: "existing", faq: true, link: "check",
    keywords: ["bestehende", "relaunch", "überarbeit", "alte website", "veraltet", "existing", "redesign", "outdated", "old website"],
    de: { q: "Könnt ihr eine bestehende Website überarbeiten?", a: "Ja, wenn die technische Basis es hergibt. Wir prüfen zuerst den Zustand und sagen dir, ob eine Überarbeitung oder ein Neubau sinnvoller ist. Der kostenlose Website-Check ist ein guter Anfang." },
    en: { q: "Can you rework an existing website?", a: "Yes, if the technical basis allows it. We first check its condition and tell you whether a rework or a rebuild makes more sense. The free website check is a good start." },
  },
  {
    id: "region", faq: true, link: "contact",
    keywords: ["hannover", "standort", "vor ort", "region", "wo seid", "sitz", "location", "where are you", "on site", "remote"],
    de: { q: "Arbeitet ihr nur in Hannover?", a: "VELNORA sitzt in Hannover. In der Region sind persönliche Treffen nach Absprache möglich, alles andere funktioniert per Videogespräch und Telefon auch überregional." },
    en: { q: "Do you only work in Hannover?", a: "VELNORA is based in Hannover, Germany. Meetings in person are possible in the region by arrangement; everything else works by video call and phone anywhere." },
  },
  {
    id: "services", link: "services",
    keywords: ["leistung", "angebot", "was macht", "was bietet", "anbiet", "service", "offer", "what do you do"],
    de: { q: "Was bietet VELNORA an?", a: "Fünf Bereiche: Design & Development, Artificial Intelligence, Business Automation, Digital Visibility und Digital Care. Kurz gesagt: Websites, KI-Assistenten, automatisierte Abläufe, Auffindbarkeit und laufende technische Betreuung." },
    en: { q: "What does VELNORA offer?", a: "Five areas: Design & Development, Artificial Intelligence, Business Automation, Digital Visibility and Digital Care. In short: websites, AI assistants, automated workflows, findability and ongoing technical care." },
  },
  {
    id: "automation", link: "services/automation",
    keywords: ["automat", "workflow", "termin", "buchung", "crm", "schnittstelle", "booking", "appointment", "integration"],
    de: { q: "Welche Abläufe lassen sich automatisieren?", a: "Gut geeignet sind häufige Aufgaben mit klaren Regeln: Terminbuchung, Bestätigungen, Erinnerungen, Datenübertragung ins CRM oder Angebotsentwürfe. Wir beginnen mit einem Ablauf und erweitern erst, wenn er zuverlässig läuft." },
    en: { q: "Which workflows can be automated?", a: "Frequent tasks with clear rules work well: booking, confirmations, reminders, data transfer into a CRM or draft quotes. We start with one workflow and only expand once it runs reliably." },
  },
  {
    id: "contact", link: "contact",
    keywords: ["kontakt", "sprechen", "mensch", "anruf", "telefon", "gespräch", "anfrage", "contact", "human", "call", "talk", "person", "enquir"],
    de: { q: "Wie erreiche ich einen Menschen?", a: "Über das Kontaktformular. Beschreibe kurz dein Vorhaben, dann meldet sich eine Person bei dir. Das Erstgespräch ist kostenlos und unverbindlich." },
    en: { q: "How do I reach a human?", a: "Use the contact form. Briefly describe your project and a person will get back to you. The first conversation is free and without obligation." },
  },
  {
    id: "vela", link: "services/assistants",
    keywords: ["vela", "wer bist du", "bist du", "who are you", "are you"],
    de: { q: "Wer ist VELA?", a: "VELA ist der digitale Assistent von VELNORA, also eine Software und kein Mensch. VELA beantwortet Fragen zum Angebot und hilft, die passende Leistung zu finden." },
    en: { q: "Who is VELA?", a: "VELA is VELNORA's digital assistant: software, not a human. VELA answers questions about the offer and helps you find the right service." },
  },
];
