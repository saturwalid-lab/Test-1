> **Neu:** `luh/` enthält ein inoffizielles Website-Konzept zur Leibniz Universität Hannover (Next.js, TypeScript, Three.js). Start: `cd luh && npm install && npm run preview` → http://localhost:3000/ – Details in `luh/README.md`.

# Nordlicht Energietechnik – Website „Energie, die mitdenkt.“

Statische One-Page-Website für Photovoltaik und Batteriespeicher (HTML, CSS, JavaScript – ohne Abhängigkeiten).

## Struktur

```
index.html            Startseite
impressum.html        Impressum
datenschutz.html      Datenschutzerklärung
assets/css/style.css  Styles
assets/js/main.js     Interaktionen (Hero, Tagesverlauf, Vergleich, Rechner, Formular)
assets/img/favicon.svg
```

## Lokal ansehen

`index.html` im Browser öffnen oder einen einfachen Server starten:

```
python3 -m http.server 8000
```

Hinweis: Impressum und Datenschutz enthalten Platzhalter (fiktive Angaben) und müssen vor einer Veröffentlichung angepasst werden.

## Wild – Travel-Hero (Demo)

`wild/index.html` ist ein eigenständiger One-Screen-Hero für die fiktive Marke „Wild“ (HTML/CSS/Vanilla-JS, Inter selbst gehostet unter `wild/fonts/`). `?rec=1` aktiviert den Aufnahmemodus.

## Winter- & Weihnachts-Edition (saisonal)

Dateien: `assets/css/winter.css`, `assets/js/winter.js` (eingebunden in allen Seiten) und der Abschnitt `#winter-aktion` in `index.html` (plus Fußnote 5).

- Schneefall über die ganze Seite (Wind folgt der Maus, Klick = Glitzer), Schalter unten rechts – Auswahl wird gespeichert
- Lichterkette an der Navigation, Weihnachtsmütze auf dem Logo, Sterne & Schneeverwehung im Hero
- Winter-Aktion mit Christbaumkugeln (anstupsbar), Tannenbaum und Live-Countdown; „Aktion sichern“ füllt das Kontaktformular vor
- Aktionsleiste ganz oben (schließbar)
- Respektiert „Bewegung reduzieren“ (kein Schnee standardmäßig, keine Animationen)

An/Aus: Hauptschalter `WINTER_ENABLED` ganz oben in `winter.js` (derzeit `false` = Seite normal; alle Dateien bleiben erhalten).

Zeitraum: Oben in `winter.js` (`SEASON_START`, `SEASON_END`, `PROMO_END`). Außerhalb der Saison ist alles automatisch ausgeblendet. Zum Testen: `?winter=1` bzw. `?winter=0` an die URL hängen.
