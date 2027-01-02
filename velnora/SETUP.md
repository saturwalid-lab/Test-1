# Einrichtung

Alle Einstellungen stehen kommentiert in `.env.example`. Nach jeder Änderung die Anwendung neu starten; ein neuer Build ist nicht nötig.

## 1. Pflicht für den Betrieb

| Variable | Wert |
|---|---|
| `SITE_URL` | endgültige Adresse mit `https://` |
| `FORM_SECRET` | `openssl rand -hex 32` |
| `LEGAL_*`, `CONTACT_EMAIL` | geprüfte Firmendaten |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM`, `MAIL_TO` | Zugang des E-Mail-Anbieters |

Ohne `FORM_SECRET` funktioniert die Website, aber geöffnete Formulare und Chatverläufe werden bei jedem Neustart ungültig. Mit mehreren Instanzen ist die Variable zwingend.

## 2. Kontaktformular testen

Port 465 nutzt TLS direkt, jeder andere Port verlangt STARTTLS. Zugangsdaten eintragen, neu starten, eine Testanfrage senden und den Eingang im Postfach `MAIL_TO` prüfen. Die Erfolgsmeldung erscheint erst, wenn der Mailserver die Nachricht angenommen hat.

## 3. VELA mit KI verbinden

1. Konto unter console.anthropic.com anlegen, Zahlungsart hinterlegen und dort **ein monatliches Ausgabenlimit** setzen.
2. Datenschutz klären, siehe [PRIVACY-CHECKLIST](PRIVACY-CHECKLIST.md).
3. `ANTHROPIC_API_KEY` eintragen und neu starten. Der Hinweis im Chat wechselt automatisch von Demo zu KI.

Modellwahl, Kosten und Grenzen stehen in [docs/VELA.md](docs/VELA.md).

## 4. PageSpeed (optional)

In der Google Cloud Console die „PageSpeed Insights API“ aktivieren, einen Schlüssel erstellen, auf diese API und die Server-IP beschränken und als `PAGESPEED_API_KEY` eintragen.

## 5. Terminbuchung, WhatsApp, Social Media

Nur eintragen, was wirklich existiert (`https://…`). Leere Werte blenden den jeweiligen Link aus.

## 6. Preise freigeben

`src/config/pricing.ts` prüfen, Module mit `null` bei Bedarf bepreisen, `approved: true` setzen und neu bauen. Vorher klären, ob Preise netto oder brutto gelten (Kleinunternehmerregelung, Preisangaben gegenüber Verbrauchern), und die Angabe ergänzen.
