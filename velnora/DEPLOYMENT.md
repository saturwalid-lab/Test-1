# Deployment

Noch nichts ist veröffentlicht. Empfehlung: ein kleiner VPS in Deutschland oder der EU mit Docker und Caddy. Feste Kosten, eine dauerhaft laufende Instanz (wichtig für Rate-Limits und VELA-Tagesbudget) und ein klarer Auftragsverarbeiter.

## Option A: VPS (z. B. Hostinger)

Voraussetzung: Ubuntu oder Debian mit 1 GB RAM oder mehr. Der Build selbst braucht kurzzeitig mehr, 2 GB sind angenehmer.

1. Server absichern: SSH nur mit Schlüssel, Firewall mit Port 22, 80 und 443, automatische Sicherheitsupdates.
2. Docker mit Compose-Plugin und [Caddy](https://caddyserver.com/docs/install) installieren.
3. Repository klonen, in `velnora/` wechseln, `.env` aus `.env.example` erstellen und mit `chmod 600 .env` schützen.
4. Starten:
   ```bash
   TAG=$(git rev-parse --short HEAD) docker compose up -d --build
   curl http://127.0.0.1:3000/api/health
   ```
5. `deploy/Caddyfile` mit der eigenen Domain nach `/etc/caddy/Caddyfile` übernehmen, dann `systemctl reload caddy`. Das TLS-Zertifikat holt Caddy selbst.

Hostinger „Node.js Web App“-Tarife ohne Docker: `npm ci && npm run build`, Startbefehl `npm start`.

## Option B: Google Cloud Run

```bash
gcloud run deploy velnora --source . --region europe-west3 --max-instances 1 --allow-unauthenticated
```

Geheimnisse über Secret Manager einbinden. `PORT` setzt Cloud Run selbst. `--max-instances 1` hält Rate-Limits und Tagesbudget wirksam; beim Herunterfahren auf null beginnen sie neu. Die Kette in `X-Forwarded-For` prüfen und `TRUSTED_PROXY_HOPS` anpassen.

## Option C: Vercel

Root Directory auf `velnora` setzen, Umgebungsvariablen eintragen. Einschränkung: Serverlose Instanzen teilen keinen Arbeitsspeicher. Rate-Limits und VELA-Tagesbudget sind dort nur schwach. Vor der Aktivierung von VELA einen gemeinsamen Speicher (z. B. Redis) oder die Firewall-Regeln der Plattform einsetzen.

## Option D: anderer Node-Server

`npm ci && npm run build`, dann den Inhalt von `.next/standalone` übertragen und mit `node server.js` hinter einem HTTPS-Proxy starten (z. B. per systemd).

## Domain, DNS, HTTPS

| Typ | Name | Wert |
|---|---|---|
| A | `@` | IPv4 des Servers |
| AAAA | `@` | IPv6, nur wenn eingerichtet |
| CNAME | `www` | eigene Domain |
| CAA | `@` | `0 issue "letsencrypt.org"` (optional) |

Vor dem Umzug die TTL auf 300 senken. E-Mail-Einträge: [docs/EMAIL-DNS.md](docs/EMAIL-DNS.md). Nach erfolgreichem HTTPS-Betrieb `ENABLE_HSTS=true` setzen, aber nur, wenn alle Subdomains HTTPS können: Browser merken sich das ein Jahr.

Hinweis: Mit `SITE_URL=https://…` weist die CSP Browser an, alles über HTTPS zu laden. Ein Test über `http://IP` zeigt dann keine Styles. Das ist beabsichtigt.

## Backup

Die Website hat keine Datenbank. Zu sichern sind der Code (Git) und die `.env` (verschlüsselt, z. B. Passwortmanager). Anfragen liegen ausschließlich im E-Mail-Postfach: dort Backup und Löschfristen regeln.

## Rollback

```bash
docker image ls velnora-web            # vorherigen Tag ablesen
TAG=<alter-tag> docker compose up -d --no-build
```

Die letzten zwei bis drei Images behalten.

## Monitoring

- `https://domain/api/health` alle fünf Minuten durch einen externen Dienst prüfen lassen.
- Protokolle: `docker compose logs`. Wichtige Ereignisse: `contact_mail_error`, `vela_error`, `vela_budget_exhausted`. Inhalte oder IP-Adressen protokolliert die Anwendung nicht; der Proxy kann es je nach Einstellung.
- Kosten und Limits im Konto des KI-Anbieters beobachten.
- Monatlich: `npm outdated`, `npm audit`, Image neu bauen, Testanfrage senden.
