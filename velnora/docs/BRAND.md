# Marke VELNORA

**Zeichen:** Ein V mit durchtrenntem rechten Arm. Der obere Abschnitt in Blau ist der Schritt über das Naheliegende hinaus.

**Slogans:** „Digital. Intelligent. Weitergedacht.“ (Deutsch), „Design. Intelligence. Growth.“ (Englisch)

| Farbe | Hex | Einsatz |
|---|---|---|
| Obsidian | `#101216` | Text, dunkle Flächen, Hauptknöpfe |
| Porcelain | `#F7F8FA` | Hintergrund |
| Intelligence Blue | `#849DFA` | Akzent und Flächen |
| Titanium | `#69717E` | Nebentext |
| Silver | `#DDE3ED` | Linien, ruhige Flächen |

Intelligence Blue hat auf hellem Grund zu wenig Kontrast für Text. Auf Blau immer Obsidian als Schriftfarbe verwenden.

**Schrift:** Instrument Sans, selbst gehostet, SIL Open Font License (`src/fonts/OFL.txt`).

## Dateien in `public/brand/`

| Ordner | Einsatz |
|---|---|
| `primary/` | Logo mit Zusatz „Digital Technologies“ |
| `horizontal/` | Kopfzeilen, Signaturen |
| `vertical/` | quadratische Flächen |
| `symbol/`, `png/` | Profilbild, App-Icon |

Endungen: `light` für hellen, `dark` für dunklen Hintergrund, `black` und `white` einfarbig. Schrift ist in Pfade umgewandelt.

**Regeln:** Schutzraum mindestens eine Balkenbreite des V. Symbol ab 16 px, Wortmarke ab 80 px Breite. Nicht drehen, verzerren, umfärben oder mit Schatten versehen.

Anpassen: Geometrie in `src/lib/brand-geometry.ts`, danach `npm run brand`.
