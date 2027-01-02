# VELNORA Website

Zweisprachige Unternehmenswebsite (Deutsch unter `/`, Englisch unter `/en`) mit KI-Assistent VELA, Website-Check, KI-ROI-Rechner, Projekt-Konfigurator und Kontaktformular.

```bash
npm ci
cp .env.example .env.local   # Werte eintragen, alles ist zunächst optional
npm run dev                  # http://localhost:3000
```

Voraussetzung: Node.js 22.

## Was ohne Zugangsdaten funktioniert

| Funktion | Ohne Zugangsdaten | Mit Zugangsdaten |
|---|---|---|
| Alle Seiten, Rechner, Konfigurator, Farbschema, Sprachen | vollständig | unverändert |
| Website-Check | eigene technische Prüfungen | zusätzlich Lighthouse-Werte von Google (`PAGESPEED_API_KEY`) |
| VELA | gekennzeichneter Demo-Modus mit vorbereiteten Antworten | KI-Antworten (`ANTHROPIC_API_KEY`) |
| Kontaktformular | bedienbar, meldet offen, dass nichts gesendet wurde | Versand per SMTP |
| Impressum, Datenschutz | Entwurf mit gelben Platzhaltern | eingetragene Firmendaten, Prüfung weiterhin nötig |

## Inhalte ändern

| Was | Wo |
|---|---|
| Preise und Freigabe (`approved`) | `src/config/pricing.ts` (wirkt auf Website, Konfigurator und VELA) |
| Firmen- und Kontaktdaten | `.env` |
| Oberflächentexte | `src/content/ui.ts` |
| Leistungen, Branchen, Projekte, Artikel | `src/content/` |
| Fragen und Antworten, zugleich Wissen von VELA | `src/content/knowledge.ts` |
| Adressen der Seiten | `src/lib/routes.ts` |
| Logo und Icons neu erzeugen | `npm run brand` |

Fehlende Übersetzungen meldet `npm run typecheck`.

## Aufbau

```
src/app/[lang]/   Seiten (intern deutsche Pfade, englische Adressen per Rewrite)
src/app/api/      contact, vela, website-check, health
src/components/   Oberfläche
src/lib/          Logik: Sicherheit, SSRF-Schutz, ROI, VELA, SEO
src/proxy.ts      Content Security Policy je Anfrage, Status 404
tests/            Unit-Tests und Browser-Tests
public/brand/     Logopaket
```

Next.js (App Router), React, TypeScript, Tailwind CSS. Zwei bewusste Abweichungen von der Wunschliste:

- **Kein Motion und kein Three.js.** Alle Animationen sind CSS und SVG. Das spart Ladezeit auf Mobilgeräten und respektiert reduzierte Bewegung ohne Sonderfälle.
- **Kein Cookie-Banner und keine Cookie-Seite.** Die Website setzt keine Cookies und kein Tracking. Kommt später ein Analysedienst dazu, muss das neu bewertet werden.

Seiten werden pro Anfrage gerendert, weil jede Antwort eine eigene CSP-Nonce erhält.

## Befehle

| Befehl | Zweck |
|---|---|
| `npm run build` / `npm start` | Produktions-Build und Start |
| `npm run typecheck` / `npm run lint` | statische Prüfung |
| `npm run test:unit` | Logik- und Sicherheitstests |
| `npm run test:e2e` | Browser-Tests, vorher `npm run build` |

## Weitere Dokumente

[SETUP](SETUP.md) · [DEPLOYMENT](DEPLOYMENT.md) · [SECURITY](SECURITY.md) · [PRIVACY-CHECKLIST](PRIVACY-CHECKLIST.md) · [TEST-REPORT](TEST-REPORT.md) · [LAUNCH-CHECKLIST](LAUNCH-CHECKLIST.md)

[Marke](docs/BRAND.md) · [VELA](docs/VELA.md) · [E-Mail und DNS](docs/EMAIL-DNS.md) · [Local SEO Hannover](docs/LOCAL-SEO-HANNOVER.md) · [Google](docs/GOOGLE.md) · [Apple](docs/APPLE-BUSINESS.md) · [Admin-Bereich](docs/ADMIN-ARCHITEKTUR.md)
