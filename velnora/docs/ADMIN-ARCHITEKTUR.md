# Admin-Bereich: Planung

Bewusst **nicht gebaut**. Ein Verwaltungsbereich ohne geprüfte Anmeldung wäre das größte Risiko der Website. Anfragen kommen per E-Mail, Inhalte werden im Code gepflegt.

## Wann er sich lohnt
Sobald mehrere Personen Anfragen bearbeiten oder Inhalte ohne Entwickler geändert werden sollen. Vorher prüfen, ob ein fertiges CRM genügt.

## Vorschlag
- Eigene Anwendung unter `admin.<domain>`, getrennt von der öffentlichen Website.
- Anmeldung über einen Identitätsanbieter (OIDC) mit Passkeys oder zweitem Faktor. Keine eigenen Passwörter.
- PostgreSQL in der EU. Nur die API der Website darf Anfragen schreiben, nicht lesen.

| Tabelle | Inhalt |
|---|---|
| `inquiry` | Anfrage, Status, Zuständigkeit, Löschdatum |
| `inquiry_note` | interne Notizen |
| `app_user` | Kennung des Identitätsanbieters, Rolle |
| `audit_log` | wer hat wann was geändert |

Rollen: Inhaber, Bearbeitung, Lesen. Die Prüfung erfolgt bei jedem Zugriff auf dem Server.

## Voraussetzungen vor dem Start
Sitzungen mit `HttpOnly`-, `Secure`- und `SameSite`-Cookies, CSRF-Schutz, Sperre nach Fehlversuchen, automatisches Löschen nach Frist, verschlüsselte Backups mit Wiederherstellungstest, ergänzte Datenschutzerklärung, Sicherheitsprüfung durch eine zweite Person.
