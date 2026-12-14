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

## Halden Peaks – Alpine Tower Ride (Demo)

`halden/index.html` ist ein eigenständiger, scroll-gesteuerter Landing-Hero für die fiktive Residenz „Halden Peaks“ (eine Datei, Schriften als Base64 eingebettet). Die Scroll-Position steuert eine 10-Sekunden-Zeitleiste: Standbilder, Flugclips (per WebCodecs dekodiert und als Frame-Cache gescrubbt), Etagenzähler, Tags und Finale. Bilder und Clips kommen vom Higgsfield-CDN; fehlen die Clips, läuft die Fahrt mit den Standbildern weiter.

Quelle: `halden/src/template.html` (Einheiten als `U(n)`/`M(n)`), gebaut mit `python3 halden/src/build.py`.
