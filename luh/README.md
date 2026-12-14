# Leibniz Universität Hannover – inoffizielles Website-Konzept

Designstudie für eine ruhige, präzise Hochschul-Website mit eigenem 3D-Einstieg:
einem nach Fotos nachgebauten, vereinfachten Modell des Welfenschlosses. **Kein offizielles Angebot der Leibniz Universität
Hannover (LUH).** Verbindliche Informationen: https://www.uni-hannover.de/

Stack: Next.js 16 (statischer Export), React 19, TypeScript, Three.js.
Keine externen Schriften, kein Tracking, keine Cookies, keine eingebetteten Dienste, keine Formulare.

## Lokal starten

```bash
cd luh
npm install
npm run preview      # baut den statischen Export und startet http://localhost:3000/
```

Weitere Befehle:

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver mit Hot Reload (http://localhost:3000/) |
| `npm run build` | Vorschau-Build nach `out/` (noindex) |
| `npm run serve` | `out/` lokal ausliefern (nur 127.0.0.1, Header `X-Robots-Tag: noindex`) |
| `npm run typecheck` | TypeScript-Prüfung |
| `npm run build:production` | Produktions-Build – bricht ohne echte `SITE_URL` bewusst ab |

## Struktur

```
src/app/                 Seiten (je eigener Titel + Beschreibung), robots.ts, sitemap.ts, globals.css
  page.tsx               Startseite mit 3D-Hero
  studium/ forschung/ campus/ ueber-die-luh/
  impressum/ datenschutz/  Entwürfe mit markierten Platzhaltern
src/components/          Header, Footer, Hero, HeroScene (3D-Lader), HeroFallback (statisches Standbild) …
src/scene/welfenschloss.ts        Szene: Materialien, Licht, Schatten, Kamerafahrt
src/scene/welfenschloss-model.ts  Prozedurales Modell des Welfenschlosses (Maße in Metern)
public/images/welfenschloss-modell*.webp  Standbild des Modells (statisches Motiv)
scripts/render-fallback.cjs       Erzeugt das Standbild neu
src/lib/site.ts          Zentrale Konfiguration (Modus, Domain, offizielle Links)
scripts/serve.mjs        Minimaler lokaler Server für den Export
```

## 3D-Szene und statisches Motiv

- Überschrift, Text und Buttons sind vorgerendertes HTML und sofort nutzbar.
- Das statische Motiv (Standbild des eigenen 3D-Modells, WebP, ca. 37 KB) ist immer im HTML. Die 3D-Szene wird erst nach dem
  `load`-Ereignis im Leerlauf per `import()` nachgeladen (eigener JS-Chunk) und blendet sich darüber ein.
- Statisches Motiv statt 3D bei: fehlendem WebGL, Software-Rendering, `saveData`,
  ≤ 2 GB Gerätespeicher, ≤ 2 CPU-Kernen, zu langsamen ersten Frames oder Kontextverlust.
- `prefers-reduced-motion`: keine Kamerafahrt, keine Scroll-Strecke, keine Einblendungen – ein ruhiges Standbild.
- Gerendert wird nur bei Bewegung und nur, solange der Hero sichtbar ist.
- Test-Parameter: `/?3d=0` erzwingt das statische Motiv, `/?3d=1` erzwingt 3D (auch bei Software-Rendering),
  `/?debug=1` stellt die Szene als `window.__luhScene` bereit; `__luhScene.debugView([x,y,z], [x,y,z], fov)`
  setzt eine freie Kamera (z. B. Fotostandpunkt zum Abgleich).
- Nach Änderungen am Modell das Standbild neu erzeugen: `npm run preview`, dann `node scripts/render-fallback.cjs`
  (braucht ein lokal installiertes Playwright).

## Quellen und Lizenzen

**Modell.** Das Welfenschloss ist ein eigenes, prozedural in Three.js gebautes Modell
(`src/scene/welfenschloss-model.ts`). Es wurde ausschließlich nach Referenzfotos und frei
zugänglichen Sachangaben nachgebaut. Es enthält keine fremden Geometrien, Texturen oder Fotos.

- Abgebildet sind: der Hauptbau mit Arkadengalerie, Zinnenkranz und zwei Rundbogenportalen,
  der hohe Mittelturm mit Belvedere, der gedrungene Eckturm links, der achteckige Kuppelturm
  rechts hinten, die niedrigen Flügel mit Arkadenfenstern und die Endpavillons mit Giebeln.
- Die Maße sind aus den Fotos geschätzt (Maßstab über Geschosshöhen; Hauptbau ca. 75 m breit
  und 22 m hoch, Mittelturm ca. 41 m, Gesamtfront ca. 170 m). Es ist kein vermessenes Modell.
- Bewusst weggelassen bzw. vereinfacht: das Sachsenross-Denkmal vor dem Schloss, Bauschmuck,
  Maßwerk und Fensterteilungen im Detail, Rückseite und Innenhöfe (nur angedeutet).
- Abgleich: Die Frontal- und die Schrägansicht wurden im Browser mit gleicher Kameraposition
  wie die Referenzfotos gerendert und nebeneinander verglichen (Silhouette, Turmpositionen,
  Achsen, Flügel und Pavillons).

**Referenzfotos.** Grundlage waren zwei vom Auftraggeber bereitgestellte Fotos (Frontal-
panorama und Schrägansicht). Ihre Lizenz ist nicht bekannt. Sie dienten nur als Vorlage und
sind **nicht** Teil der Website oder dieses Repositorys.

**Vorhandene 3D-Modelle.** Gesucht wurde nach einem frei lizenzierten Modell des
Welfenschlosses; keines wurde gefunden. Das einzige Hannover-Modell
([„City model for Hannover“ auf Sketchfab](https://sketchfab.com/3d-models/city-model-for-hannover-c9c365fe37ff425fa31dec79bc3b8a67),
CC BY) ist ein Spielmodell, zeigt nicht erkennbar das Welfenschloss und wurde nicht verwendet.

**Sachangaben** (Bauzeit 1857–1866, Architekt Christian Heinrich Tramm, Rundbogenstil,
Sitz der Hochschule seit 1879) nach:
[Wikipedia: Welfenschloss](https://en.wikipedia.org/wiki/Welfenschloss) und
[hannover.de: Welfenschloss](https://www.hannover.de/Kultur-Freizeit/Geschichte-Geschichten/Historische-Bauten/Welfenschloss). Vor dem Launch mit offiziellen Quellen abgleichen.

**Software.** Three.js (MIT-Lizenz), Next.js und React (MIT-Lizenz). Das Standbild
`public/images/welfenschloss-modell*.webp` ist ein Rendering des eigenen Modells.

**Weitere Campusgebäude.** Die Website zeigt keine weiteren Gebäude als Bild oder Modell;
Campus-Orte werden nur im Text genannt. Es gibt deshalb nichts weiter abzugleichen.

## Suchmaschinen-Vorbereitung

- Standard ist **Vorschau**: `<meta name="robots" content="noindex, nofollow">` auf allen Seiten,
  `robots.txt` mit `Disallow: /`, keine Canonical-URLs. Die Sitemap enthält nur localhost-Adressen.
- Erst mit `SITE_ENV=production` und einer echten eigenen `SITE_URL` (siehe `.env.production.example`) werden
  Indexierung, Canonicals, `og:url`, freigebende `robots.txt` und eine Sitemap mit echter Domain erzeugt.
- Der Build verweigert `uni-hannover.de` als `SITE_URL`: Die Designstudie darf die offizielle Domain nicht als Canonical führen.
- Jede Seite hat genau eine H1, einen eindeutigen Titel und eine eigene Beschreibung.

## Barrierefreiheit (umgesetzt)

Skip-Link, sichtbarer Fokus, vollständige Tastaturbedienung (Menü inkl. Escape), `aria-current`,
Alternativtext für das Motiv, dekorative Grafiken mit `aria-hidden`, Kennzeichnung externer Links,
Mindestgröße der Bedienelemente von 44 px, Kontraste auf WCAG AA ausgelegt, Inhalte auch ohne JavaScript.

## Vor dem Launch prüfen

**Betreiber und Recht**
- [ ] Impressum (`src/app/impressum/page.tsx`): alle Platzhalter `[…]` mit den Angaben des tatsächlichen Betreibers füllen (§ 5 DDG, § 18 Abs. 2 MStV). Die LUH darf dort nicht als Betreiberin stehen.
- [ ] Datenschutz (`src/app/datenschutz/page.tsx`): Verantwortlichen, Hosting-Anbieter, Auftragsverarbeitungsvertrag, Log-Speicherdauer, Drittlandübermittlung, zuständige Aufsichtsbehörde und Datum eintragen.
- [ ] Beide Texte rechtlich prüfen lassen. Die Entwurfs-Banner erst danach entfernen.
- [ ] Namensnutzung klären: Darf „Leibniz Universität Hannover“ in Titel, Überschrift und Marke einer inoffiziellen Seite stehen (Namens- und Markenrecht, Verwechslungsgefahr)? Am besten vorab mit der LUH abstimmen.
- [ ] Darstellung des Welfenschlosses: Das 3D-Modell und das Standbild sind eigene Arbeiten. Prüfen, ob für die Veröffentlichung weitere Rechte oder Abstimmungen nötig sind (z. B. Abbildung eines Gebäudes, Nähe zur Marke LUH).
- [ ] Modell bei Bedarf mit Plänen oder weiteren Fotos (Rückseite, Seitenflügel) nachschärfen; die Maße sind geschätzt.
- [ ] Die Referenzfotos des Auftraggebers nicht veröffentlichen, solange ihre Lizenz unklar ist.
- [ ] Eigene Grafiken (Bildzeichen, Favicon) auf Verwechslungsgefahr mit dem offiziellen Erscheinungsbild prüfen.
- [ ] Werden später Fotos, Logos oder Texte Dritter genutzt: nur mit dokumentierter Nutzungserlaubnis und Bildnachweis.

**Inhalte**
- [ ] Offizielle Studiengangsseite Wirtschaftsingenieurwesen B.Sc. im Browser prüfen und in `src/lib/site.ts` (`wiingProgramUrl`) eintragen. Sie war bei der Erstellung von der Arbeitsumgebung aus nicht erreichbar, deshalb verlinkt die Seite vorerst nur die Startseite.
- [ ] Optional weitere geprüfte Direktlinks ergänzen (Studienangebot, Forschung, Standorte). Derzeit führen alle externen Links nur auf https://www.uni-hannover.de/.
- [ ] Sachangaben mit offiziellen Quellen abgleichen: 1831 (Höhere Gewerbeschule), 1879 (Einzug ins Welfenschloss), 2006 (Name), TU9-Mitgliedschaft, Liste der Fachbereiche, Standort Garbsen sowie Welfen- und Georgengarten.
- [ ] Bewusst nicht enthalten: Zahlen, Fristen, Ansprechpersonen, Kontaktdaten. Das sollte so bleiben oder nur mit geprüften Quellen ergänzt werden.

**Technik und Betrieb**
- [ ] Eigene Domain festlegen und `SITE_ENV=production` sowie `SITE_URL=https://…` setzen. Danach `npm run build:production`, `out/` deployen.
- [ ] Hosting: HTTPS, 404-Seite (`404.html`), Weiterleitung auf Trailing Slash und Sicherheits-Header (CSP mit Hash oder `unsafe-inline` für das kleine Inline-Skript im `<head>`, HSTS, Referrer-Policy) konfigurieren. Keine Logs über das Nötige hinaus.
- [ ] Nach dem Deploy prüfen: `robots.txt` erlaubt das Crawlen, die Sitemap nutzt die echte Domain, die Canonicals stimmen und kein `noindex` ist mehr gesetzt.
- [ ] Erst danach die Search Console einrichten und die Sitemap einreichen (bisher bewusst nicht geschehen).
- [ ] Optional: Open-Graph-Bild ergänzen (eigene Grafik).
- [ ] 3D-Leistung auf echten Geräten testen (ältere iPhones und Android-Geräte, iPad, integrierte GPUs) und die Schwellen in `HeroScene.tsx` und `welfenschloss.ts` bei Bedarf anpassen.
- [ ] Barrierefreiheit mit echten Screenreadern (VoiceOver, NVDA) und einem Audit nach WCAG 2.1 AA bzw. BITV 2.0 prüfen.
