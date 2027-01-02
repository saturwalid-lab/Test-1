# VELA

## Architektur

```
Browser ── Frage, signierter Verlauf ──> /api/vela ── Prüfung, Limits ──> KI-Anbieter
        <── Textstrom, Signatur ───────           (oder Demo-Antworten ohne Anbieter)
```

- Der API-Schlüssel bleibt auf dem Server.
- Das Wissen stammt nur aus `src/content/knowledge.ts` und der Preiskonfiguration. VELA soll Unbekanntes offen zugeben und zum Kontaktformular führen.
- VELA hat keine Werkzeuge, liest keine Kundendaten und schließt keine Verträge.
- Gespräche werden nicht gespeichert.

## Demo-Modus

Ohne `ANTHROPIC_API_KEY` vergleicht der Server Stichwörter und gibt vorbereitete Texte aus. Der Chat zeigt dauerhaft „Demo-Modus, ohne KI-Modell“.

## Modell und Kosten

Voreingestellt ist `claude-opus-5-6`. Preise des Anbieters je Million Token, Stand Dezember 2026, vor Aktivierung prüfen:

| `VELA_MODEL` | Eingabe | Ausgabe | grobe Schätzung je Antwort |
|---|---|---|---|
| `claude-opus-5-6` | 4 $ | 20 $ | 1 bis 3 Cent |
| `claude-sonnet-5-6` | 2 $ | 10 $ | 0,5 bis 1,5 Cent |
| `claude-haiku-5-5` | 0,10 $ | 0,50 $ | deutlich unter 0,1 Cent |

Die Schätzung nimmt rund 3.000 Token Wissen und 400 Token Antwort an und wurde nicht mit echtem Schlüssel gemessen. Für einfache FAQ kann ein kleineres Modell genügen: mit denselben 20 Testfragen vergleichen und dann entscheiden.

Zu beachten:
- Opus 5.6 setzt 30 Tage Datenspeicherung beim Anbieter voraus. Das gehört in die Datenschutzerklärung.
- Lehnt ein Opus- oder Sonnet-Modell eine Anfrage ab, kann der Anbieter automatisch ein Ersatzmodell antworten lassen. Diese Option ist eingeschaltet (`api/vela/route.ts`).

## Grenzen einstellen

`VELA_MAX_TOKENS` begrenzt die einzelne Antwort, `VELA_DAILY_TOKEN_LIMIT` den Tag. Je Besucher gelten 8 Fragen pro Minute und 40 pro Stunde.
