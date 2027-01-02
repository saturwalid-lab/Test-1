# Start-Checkliste

## Entscheiden
- [ ] Rechtsform und Firmendaten stehen fest
- [ ] Marke geprüft, Domain gesichert
- [ ] Preise und Steuerangabe freigegeben, `approved: true`
- [ ] Liste „verfügbar / auf Anfrage / geplant“ stimmt (`src/content/services.de.ts`)
- [ ] Texte gelesen, Projekte richtig gekennzeichnet

## Recht
- [ ] [PRIVACY-CHECKLIST](PRIVACY-CHECKLIST.md) abgearbeitet, keine gelben Platzhalter mehr

## Technik
- [ ] `.env` ausgefüllt, `FORM_SECRET` zufällig, Datei geschützt
- [ ] HTTPS aktiv, `www` leitet um, Port 3000 von außen nicht erreichbar
- [ ] SPF, DKIM und DMARC gesetzt, Testanfrage im Postfach angekommen
- [ ] VELA: Ausgabenlimit beim Anbieter gesetzt, 15 typische und 5 unpassende Fragen getestet
- [ ] Website-Check mit eigener Adresse getestet
- [ ] Externe Überwachung von `/api/health` eingerichtet
- [ ] Rollback einmal geprobt

## Geräte
- [ ] iPhone und iPad mit Safari: Menü, Formular, VELA mit Bildschirmtastatur, Hinzufügen zum Home-Bildschirm
- [ ] Mac mit Safari, dazu Firefox und Edge
- [ ] Android mit Chrome
- [ ] Einmal nur mit Tastatur, einmal mit VoiceOver

## Veröffentlichen
- [ ] `SITE_INDEXABLE=true` setzen und neu starten
- [ ] Sitemap in der Search Console einreichen ([docs/GOOGLE.md](docs/GOOGLE.md))
- [ ] Lighthouse auf der echten Domain messen
- [ ] Google-Unternehmensprofil und Apple Business anlegen
- [ ] `ENABLE_HSTS=true`, wenn alles stabil läuft

## Nach zwei Wochen
- [ ] Search Console auf Fehler prüfen, Core Web Vitals beobachten
- [ ] KI-Kosten und Protokoll-Ereignisse ansehen
- [ ] Häufige unbeantwortete Fragen in `src/content/knowledge.ts` ergänzen
