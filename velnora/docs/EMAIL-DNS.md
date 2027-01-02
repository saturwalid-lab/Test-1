# E-Mail und DNS

Die genauen Werte liefert der E-Mail-Anbieter. Muster:

| Typ | Name | Wert |
|---|---|---|
| MX | `@` | Server des Anbieters |
| TXT (SPF) | `@` | `v=spf1 include:<anbieter> -all` |
| TXT oder CNAME (DKIM) | `<selector>._domainkey` | Schlüssel des Anbieters |
| TXT (DMARC) | `_dmarc` | `v=DMARC1; p=none; rua=mailto:<eigene-adresse>` |

1. Es darf nur **einen** SPF-Eintrag je Domain geben. Mehrere Dienste kommen in denselben Eintrag.
2. DKIM beim Anbieter aktivieren und prüfen.
3. DMARC zwei bis vier Wochen mit `p=none` beobachten, dann `quarantine`, später `reject`.
4. `MAIL_FROM` muss zur eigenen Domain gehören. Die Adresse des Anfragenden steht nur in „Antworten an“, sonst scheitern SPF und DMARC.
5. Testanfrage senden und in den Kopfzeilen `spf=pass`, `dkim=pass` und `dmarc=pass` kontrollieren.

Versendet eine Domain keine E-Mails: `v=spf1 -all` und `v=DMARC1; p=reject` setzen.
