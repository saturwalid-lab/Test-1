# Testbericht

Stand: 2. Januar 2027. Geprüft wurde der Produktions-Build in einem Linux-Container mit Chromium.

## Durchgeführt

| Prüfung | Ergebnis |
|---|---|
| TypeScript (strict), ESLint | ohne Fehler |
| Produktions-Build | erfolgreich |
| `npm audit` | 0 bekannte Schwachstellen |
| Unit-Tests | 19 von 19 |
| Browser-Tests | 26 von 26 |
| Docker-Image | gebaut, mit den gehärteten Einstellungen gestartet, Seiten und Bilder geprüft |

**Browser-Tests im Einzelnen**
- alle Seiten in beiden Sprachen: Status, Titel, Beschreibung, kanonische Adresse, hreflang, strukturierte Daten, alle internen Links
- kein horizontaler Überlauf und keine Konsolenfehler bei 320, 375, 390, 768, 1024, 1440 und 1920 px, jeweils auf allen Seiten
- axe (WCAG 2.2 AA und Best Practices): keine Verstöße auf allen Seiten, hell bei 1280 px und dunkel bei 390 px
- Kontakt: Pflichtfelder, Fokus, Versand an einen lokalen Mailserver, ehrliche Meldung ohne Mailzugang, Abwehr fremder Herkunft
- Konfigurator, ROI-Rechner, mobiles Menü, Sprachwechsel, Farbschema, FAQ, Seiten ohne JavaScript
- VELA im Demo-Modus sowie mit einer **Attrappe** der KI-Schnittstelle
- Website-Check: interne und ungültige Ziele blockiert. Zusätzlich einmal von Hand mit nodejs.org erfolgreich ausgeführt

**Lighthouse, lokal gemessen** (mobil mit simuliertem langsamem Netz und gedrosselter CPU)

| Seite | Leistung | Barrierefreiheit | Best Practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` mobil, zwei Läufe | 98, 99 | 100 | 100 | 100 | 0,9 s | 170, 100 ms | 0 |
| `/` Desktop ¹ | 100 | 100 | 100 | 100 | 0,3 s | 0 ms | 0 |
| `/leistungen/ki-assistenten` mobil ¹ | 99 | 100 | 100 | 100 | 0,9 s | 120 ms | 0 |
| `/kontakt` mobil | 100 | 100 | 100 | 100 | 0,9 s | 80 ms | 0 |
| `/en/pricing` mobil ¹ | 100 | 100 | 100 | 100 | 0,9 s | 80 ms | 0 |

¹ gemessen vor der letzten Optimierung. Ein weiterer Lauf brach wegen eines Werkzeugfehlers (`NO_NAVSTART`) ohne Messwert ab. Auf einem echten Server kommen Netzlaufzeit und TLS hinzu. INP lässt sich nur mit echten Nutzern messen.

## Durch Tests gefundene und behobene Fehler
- Ohne `FORM_SECRET` lehnte die API jedes Formular als abgelaufen ab.
- VELA zeigte im Demo-Modus Platzhalter statt Preise.
- Überlauf auf drei Seiten bei schmalen Breiten, auf der Leistungsseite auch bei 1024 px.
- Die 404-Seite entstand erst im Browser und verlor das dunkle Farbschema.
- Name des Sprachschalters für Screenreader passte nicht zur sichtbaren Beschriftung.

## Nicht getestet

| Was | Warum | Empfehlung |
|---|---|---|
| Safari, iPhone, iPad, Firefox, Edge | hier nicht verfügbar | auf echten Geräten laut Start-Checkliste |
| VELA mit echtem Modell | kein API-Schlüssel | 20 Testfragen, Antwortqualität und Kosten prüfen |
| E-Mail über echten Anbieter | keine Zugangsdaten | Testanfrage, SPF, DKIM und DMARC prüfen |
| PageSpeed-Anbindung | kein Schlüssel | einen Check auslösen |
| Screenreader von Hand | nicht verfügbar | VoiceOver und NVDA. axe findet nur einen Teil der Probleme |
| HTTPS, Domain, Caddy | nicht veröffentlicht | nach dem Deployment |
| Last und Penetration | nicht beauftragt | vor größerer Kampagne |

## Wiederholen

```bash
npm run typecheck && npm run lint && npm run test:unit
npm run build && npm run test:e2e
```
Auf einem neuen Rechner vorher einmal `npx playwright install chromium`.
