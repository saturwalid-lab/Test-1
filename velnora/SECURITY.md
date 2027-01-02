# Sicherheit

## Umgesetzt

| Risiko | Maßnahme | Ort |
|---|---|---|
| XSS | CSP mit Nonce und `strict-dynamic`, kein `unsafe-inline` für Skripte; KI-Antworten nur als Text, Links nur aus fester Liste | `src/proxy.ts`, `components/vela/panel.tsx` |
| SSRF | nur http/https, Standardports, Domains statt IPs; Adressprüfung beim Verbindungsaufbau (kein DNS-Rebinding); jede Weiterleitung neu geprüft; Limits für Zeit und Größe | `src/lib/public-address.ts`, `safe-fetch.ts` |
| CSRF | gleiche Herkunft und `application/json` Pflicht; signiertes Formular-Token | `src/lib/security.ts` |
| Spam | Honigtopf, Mindestzeit, Token-Ablauf, Rate-Limits. Kein Captcha, kein Drittanbieter | `api/contact` |
| Header-Injection in E-Mails | Zeilenumbrüche verboten, Validierung mit zod auf dem Server | `src/lib/contact.ts` |
| Missbrauch und Kosten der KI | Limits je Minute, Stunde und Tag, Eingabe- und Ausgabelänge begrenzt | `api/vela` |
| Gefälschte Chatverläufe | Antworten sind signiert, unsignierte Verläufe werden abgelehnt | `api/vela` |
| Clickjacking, MIME, Referrer | `frame-ancestors 'none'`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP | `next.config.ts` |
| Geheimnisse | nur serverseitige Umgebungsvariablen, keine `NEXT_PUBLIC_`-Werte | `.env.example` |
| Container | Nutzer ohne Root, schreibgeschützt, ohne Capabilities, Speicherlimit | `Dockerfile`, `docker-compose.yml` |

Fehlermeldungen nennen keine internen Details. Protokolle enthalten keine Nachrichten und keine IP-Adressen.

## Vor oder beim Start noch nötig

- `FORM_SECRET` setzen, HTTPS einrichten, danach `ENABLE_HSTS=true`.
- `TRUSTED_PROXY_HOPS` korrekt setzen. Ist die App ohne Proxy erreichbar, lassen sich Rate-Limits durch gefälschte Kopfzeilen umgehen. Port 3000 deshalb nie öffentlich freigeben.
- Ausgabenlimit beim KI-Anbieter setzen. Das Tagesbudget der App ist eine Schätzung je Instanz.
- Server absichern und Updates automatisieren.
- Kontakt für Sicherheitsmeldungen festlegen und danach `public/.well-known/security.txt` anlegen.

## Bekannte Grenzen

- Rate-Limits und Tagesbudget liegen im Arbeitsspeicher. Mehrere Instanzen brauchen einen gemeinsamen Speicher (Redis).
- `style-src-attr 'unsafe-inline'` ist erlaubt, weil Grafiken CSS-Variablen in `style`-Attributen nutzen. Skripte betrifft das nicht.
- Prompt-Injection ist bei Sprachmodellen nie ganz auszuschließen. VELA hat deshalb keinen Zugriff auf Werkzeuge, Daten oder Aktionen.
- Der Website-Check lässt den Server fremde Seiten abrufen. In einem Netz mit internen Diensten zusätzlich ausgehende Verbindungen zu privaten Adressen per Firewall sperren.
- Es gab keinen unabhängigen Penetrationstest.

## Admin-Bereich

Nicht enthalten. Es gibt keine Zugänge, keine Standardpasswörter und keine Demo-Konten. Die Planung steht in [docs/ADMIN-ARCHITEKTUR.md](docs/ADMIN-ARCHITEKTUR.md).
