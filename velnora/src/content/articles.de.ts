import type { Article, ArticleKey } from "./types";

export const articlesDe: Record<ArticleKey, Article> = {
  cost: {
    title: "Was kostet eine Unternehmenswebsite?",
    metaDescription: "Welche Faktoren den Preis einer Unternehmenswebsite bestimmen, welche laufenden Kosten dazukommen und wie du Angebote vergleichst.",
    lead: "Zwei Angebote für dieselbe Website können weit auseinanderliegen. Meist beschreiben sie nicht dasselbe. So erkennst du, wofür du bezahlst.",
    minutes: 4,
    sections: [
      { h: "Was den Preis bestimmt", p: ["Nicht die Zahl der Seiten ist entscheidend, sondern die Zahl der unterschiedlichen Seiten. Zehn Leistungsseiten nach demselben Aufbau sind schneller erstellt als drei völlig verschiedene.", "Oft unterschätzt werden Texte und Bilder. Wenn beides fertig vorliegt, sinkt der Aufwand spürbar. Wenn beides fehlt, sollte es ausdrücklich im Angebot stehen."], list: ["Zahl unterschiedlicher Seitentypen", "Text- und Bilderstellung", "Sonderfunktionen wie Buchung, Mehrsprachigkeit oder Rechner", "Übernahme alter Inhalte und Weiterleitungen", "Abstimmungsrunden und Zahl der Beteiligten"] },
      { h: "Einmalige und laufende Kosten trennen", p: ["Domain, Hosting, Lizenzen und Wartung fallen jedes Jahr an. Ein günstiger Einstieg kann durch hohe Monatsbeträge teurer werden als eine größere Einmalzahlung.", "Rechne deshalb alle Angebote auf drei Jahre hoch. Dann werden sie vergleichbar."] },
      { h: "Fragen, die du jedem Anbieter stellen solltest", p: ["Gute Anbieter beantworten diese Fragen ohne Umwege:"], list: ["Auf wessen Namen laufen Domain und Hosting?", "Welche Nutzungsrechte erhalte ich?", "Was kostet eine kleine Änderung nach der Veröffentlichung?", "Was passiert, wenn ich den Anbieter wechseln möchte?", "Welche Kosten Dritter kommen hinzu?"] },
      { h: "Fazit", p: ["Ein guter Preis ist einer, den du nachvollziehen kannst. Beginne lieber kleiner und mit einer erweiterbaren Basis als mit einem großen Paket, dessen Funktionen du nicht nutzt."] },
    ],
    related: ["pricing", "configurator", "services/webdesign"],
  },
  chatbot: {
    title: "KI-Assistent oder Chatbot: Was passt zu deinem Unternehmen?",
    metaDescription: "Der Unterschied zwischen regelbasiertem Chatbot und KI-Assistent, typische Einsatzfälle, Grenzen und die Kennzeichnungspflicht.",
    lead: "Beide sitzen unten rechts auf der Website und beantworten Fragen. Dahinter stecken unterschiedliche Techniken mit unterschiedlichen Folgen für Kosten und Pflege.",
    minutes: 4,
    sections: [
      { h: "Der regelbasierte Chatbot", p: ["Er folgt festen Pfaden und gibt vorbereitete Antworten. Das ist berechenbar, günstig im Betrieb und leicht zu prüfen. Bei freien Formulierungen stößt er schnell an Grenzen.", "Er passt, wenn deine Kunden wenige, klar unterscheidbare Anliegen haben, etwa Öffnungszeiten, Terminwunsch oder Anfahrt."] },
      { h: "Der KI-Assistent", p: ["Er versteht frei formulierte Fragen und formuliert Antworten selbst. Damit sie stimmen, braucht er eine gepflegte Wissensbasis und klare Grenzen.", "Er passt, wenn Fragen vielfältig sind, mehrere Sprachen vorkommen oder Anfragen im Gespräch ergänzt werden sollen."] },
      { h: "Was vor dem Start geklärt sein sollte", p: ["Technisch ist ein Assistent schnell eingebunden. Die Arbeit liegt davor."], list: ["Welche Themen sind tabu, zum Beispiel Rechts- oder Gesundheitsfragen?", "Wer pflegt die Wissensbasis?", "Wann wird an einen Menschen übergeben?", "Wo werden Eingaben verarbeitet, und wie lange werden sie gespeichert?", "Welche Kostenobergrenze gilt?"] },
      { h: "Kennzeichnung ist Pflicht", p: ["Nach Artikel 50 der europäischen KI-Verordnung müssen Menschen erkennen können, dass sie mit einem KI-System sprechen, sofern das nicht offensichtlich ist. Diese Pflicht gilt seit August 2026. Ein klarer Hinweis im Chatfenster ist ohnehin die faire Lösung.", "Dieser Beitrag ist eine allgemeine Information und keine Rechtsberatung."] },
    ],
    related: ["services/assistants", "ai", "services/consulting"],
  },
  automation: {
    title: "Welche Prozesse sich für eine Automatisierung eignen",
    metaDescription: "Eine einfache Methode, um geeignete Abläufe zu finden: Häufigkeit, Regelklarheit, Fehlerfolgen. Mit Checkliste und typischen Fehlern.",
    lead: "Nicht alles, was nervt, sollte automatisiert werden. Vier Fragen reichen für eine gute erste Auswahl.",
    minutes: 3,
    sections: [
      { h: "Vier Fragen zur Auswahl", p: ["Nimm dir eine Woche lang Zettel und Stift und notiere wiederkehrende Aufgaben. Danach prüfst du jede mit diesen Fragen:"], list: ["Wie oft kommt die Aufgabe vor?", "Folgt sie klaren Regeln, die du aufschreiben könntest?", "Was passiert, wenn dabei ein Fehler entsteht?", "Liegen die nötigen Daten digital vor?"] },
      { h: "Gute erste Kandidaten", p: ["Häufig, regelbasiert und mit geringen Fehlerfolgen: Eingangsbestätigungen, Terminerinnerungen, das Übertragen von Formularangaben in eine Kundenliste.", "Weniger geeignet für den Anfang sind Preisentscheidungen, Beschwerden und alles, was Fingerspitzengefühl verlangt. Hier kann ein System vorbereiten, entscheiden sollte ein Mensch."] },
      { h: "Der häufigste Fehler", p: ["Ein unklarer Ablauf wird durch Automatisierung nicht klarer, nur schneller. Streiche deshalb zuerst überflüssige Schritte.", "Der zweithäufigste Fehler ist fehlende Überwachung. Jede Automatisierung braucht eine Person, die erfährt, wenn sie stehen bleibt."] },
      { h: "Rechnet sich das?", p: ["Eine grobe Schätzung: eingesparte Stunden im Monat mal Stundenkosten, abzüglich laufender Systemkosten. Der KI-ROI-Rechner macht genau das und legt seine Annahmen offen. Das Ergebnis ist eine Modellrechnung, keine Zusage."] },
    ],
    related: ["roi", "services/automation", "services/crm"],
  },
  localseo: {
    title: "Local SEO in Hannover: die Grundlagen",
    metaDescription: "Wie lokale Unternehmen in Hannover und Umgebung besser gefunden werden: Unternehmensprofil, einheitliche Daten, Ortsseiten und Bewertungen.",
    lead: "Wer „in der Nähe“ sucht, will meist bald kaufen, buchen oder anrufen. Mit ein paar sorgfältigen Grundlagen wirst du dabei leichter gefunden.",
    minutes: 4,
    sections: [
      { h: "Einheitliche Unternehmensdaten", p: ["Name, Adresse und Telefonnummer sollten überall gleich geschrieben sein: auf der Website, in Karten-Apps und in Branchenverzeichnissen. Abweichungen verwirren Menschen und Suchsysteme."] },
      { h: "Unternehmensprofile pflegen", p: ["Das Google-Unternehmensprofil ist kostenlos und für lokale Suchen zentral. Voraussetzung ist, dass du Kunden vor Ort empfängst oder sie besuchst. Ohne Kundenverkehr an der Adresse gibst du ein Einzugsgebiet an, statt die Adresse zu veröffentlichen.", "Für Apple Karten verwaltest du deinen Eintrag über Apple Business, das 2026 Apple Business Connect abgelöst hat."] },
      { h: "Seiten, die einen Ort wirklich verdienen", p: ["Eine Seite für die List, eine für Linden, eine für Laatzen, alle mit demselben Text: Das hilft niemandem. Eine eigene Ortsseite lohnt sich nur, wenn es dort etwas Eigenes zu sagen gibt, zum Beispiel ein Projekt, einen Standort oder besondere Bedingungen."] },
      { h: "Bewertungen fair sammeln", p: ["Bitte echte Kunden nach Abschluss um eine ehrliche Rückmeldung. Kaufe keine Bewertungen und biete keine Gegenleistung an. Antworte sachlich, auch auf Kritik, und nenne dabei keine Kundendaten."] },
      { h: "Geduld einplanen", p: ["Änderungen wirken nicht sofort, und eine Platzierung kann niemand garantieren. Prüfe alle paar Monate Anfragen, Anrufe und Suchbegriffe statt täglich die Position."] },
    ],
    related: ["services/visibility", "check", "industries/trades"],
  },
};
