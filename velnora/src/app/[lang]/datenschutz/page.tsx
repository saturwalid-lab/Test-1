import type { Metadata } from "next";
import { Gap, LegalBody } from "@/components/legal";
import { Page, PageHead } from "@/components/page";
import { site } from "@/config/site";
import { ui } from "@/content/ui";
import type { LangProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { mailConfigured } from "@/lib/mail";
import { velaMode } from "@/lib/vela/config";

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang, "privacy", lang === "de" ? "Datenschutzerklärung" : "Privacy policy", lang === "de" ? "Welche Daten diese Website verarbeitet, wofür und wie lange. Ohne Tracking und ohne externe Schriftarten." : "Which data this website processes, for what purpose and for how long. Without tracking and without external fonts.");
}

/** Abschnitte richten sich nach den tatsächlich konfigurierten Diensten. */
export default async function Privacy({ params }: LangProps) {
  const { lang } = await params;
  const s = site();
  const ai = velaMode() === "ai";
  const psi = Boolean(process.env.PAGESPEED_API_KEY?.trim());
  const de = lang === "de";
  const title = de ? "Datenschutzerklärung" : "Privacy policy";
  const addr = <p>{s.legalName ?? <Gap>{de ? "Name bzw. Firma" : "Name or company"}</Gap>}<br />{s.street ?? <Gap>{de ? "Straße und Hausnummer" : "Street and number"}</Gap>}<br />{s.zip ?? <Gap>{de ? "PLZ" : "Postcode"}</Gap>} Hannover<br />{s.email ? <a href={`mailto:${s.email}`}>{s.email}</a> : <Gap>{de ? "E-Mail-Adresse" : "email address"}</Gap>}</p>;
  const host = s.hostingProvider ?? <Gap>{de ? "Hosting-Anbieter, Anschrift, Serverstandort" : "hosting provider, address, server location"}</Gap>;

  const sections = de
    ? [
        { h: "1. Verantwortlicher", c: addr },
        { h: "2. Das Wichtigste in Kürze", c: <ul><li>Diese Website verwendet keine Analyse-, Werbe- oder Tracking-Dienste.</li><li>Sie setzt keine Cookies. Schriften, Bilder und Skripte kommen von unserem eigenen Server.</li><li>Personenbezogene Daten verarbeiten wir nur, wenn du uns schreibst, VELA oder den Website-Check nutzt, und soweit es technisch für die Auslieferung nötig ist.</li></ul> },
        { h: "3. Aufruf der Website", c: <><p>Beim Aufruf verarbeitet der Server technisch notwendige Daten: IP-Adresse, Zeitpunkt, aufgerufene Adresse, Statuscode und Browserkennung. Das ist erforderlich, um die Seite auszuliefern und Angriffe abzuwehren.</p><p>Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren Betrieb). Hosting: {host}. Server-Protokolle werden nach <Gap>Anzahl Tage, zum Beispiel 7</Gap> gelöscht. Mit dem Hosting-Anbieter besteht ein Vertrag zur Auftragsverarbeitung <Gap>Abschluss bestätigen</Gap>.</p></> },
        { h: "4. Schutz vor Missbrauch", c: <p>Formular, Chat und Website-Check sind in der Häufigkeit begrenzt. Dafür bilden wir aus der IP-Adresse eine verschlüsselte Kennung, die ausschließlich im Arbeitsspeicher liegt. Maßgeblich ist ein Zeitfenster von höchstens einer Stunde; die Kennung wird überschrieben oder spätestens beim Neustart der Anwendung gelöscht. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.</p> },
        { h: "5. Kontaktformular", c: <><p>Wir verarbeiten deine Angaben (Name, Unternehmen, E-Mail, Anliegen, Beschreibung und freiwillige Angaben), um deine Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO bei Anfragen zu einem Vertrag, sonst Art. 6 Abs. 1 lit. f DSGVO.</p><p>Die Angaben werden per E-Mail an uns übermittelt und nicht in einer Datenbank dieser Website gespeichert. {mailConfigured() ? "" : "Der Versand ist derzeit noch nicht eingerichtet. "}E-Mail-Dienstleister: <Gap>Anbieter, Anschrift, Serverstandort</Gap>. Wir löschen Anfragen, aus denen kein Vertrag entsteht, nach <Gap>Frist, zum Beispiel 6 Monaten</Gap>, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.</p></> },
        { h: "6. KI-Assistent VELA", c: ai
            ? <><p>VELA ist ein KI-System. Deine Eingaben werden über unseren Server an den Anbieter des KI-Modells, <Gap>Vertragspartner laut Vertrag prüfen, zum Beispiel Anthropic Ireland Limited</Gap>, übermittelt, um eine Antwort zu erzeugen. Deine IP-Adresse geben wir dabei nicht weiter.</p><p>Wir speichern keine Gespräche. Der Verlauf liegt nur in deinem Browserfenster und verschwindet beim Neuladen oder Schließen der Seite. Beim Anbieter können Eingaben für begrenzte Zeit gespeichert werden <Gap>Speicherdauer laut Vertrag, derzeit voraussichtlich 30 Tage</Gap>. Eine Verarbeitung in den USA ist möglich; Grundlage sind <Gap>Standardvertragsklauseln oder Angemessenheitsbeschluss prüfen</Gap>.</p><p>Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO beziehungsweise lit. b bei vorvertraglichen Fragen. Die Nutzung ist freiwillig. Bitte gib keine sensiblen Daten ein. VELA trifft keine Entscheidungen über dich.</p></>
            : <p>VELA läuft derzeit im Demo-Modus. Antworten kommen aus vorbereiteten Texten auf unserem eigenen Server. Es werden keine Eingaben an einen KI-Anbieter übermittelt und keine Gespräche gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.</p> },
        { h: "7. Website-Check", c: <><p>Wenn du eine Adresse eingibst, ruft unser Server deren Startseite einmal ab und zeigt dir das Ergebnis. Adresse und Ergebnis speichern wir nicht. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.</p>{psi && <p>Für die Leistungsmessung übermitteln wir die eingegebene Adresse an Google PageSpeed Insights (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Deine IP-Adresse geben wir nicht weiter. Eine Verarbeitung in den USA ist möglich.</p>}</> },
        { h: "8. Rechner und Konfigurator", c: <p>Der KI-ROI-Rechner arbeitet vollständig in deinem Browser. Die Auswahl im Projekt-Konfigurator wird erst übertragen, wenn du sie in das Kontaktformular übernimmst.</p> },
        { h: "9. Speicherung im Browser", c: <p>Wenn du zwischen hellem und dunklem Design wechselst, merkt sich dein Browser diese Wahl im lokalen Speicher („theme“). Das ist für die von dir gewünschte Funktion erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Weitere Einträge setzen wir nicht, deshalb gibt es auch kein Cookie-Banner.</p> },
        ...(s.bookingUrl || s.whatsappUrl || s.social.length ? [{ h: "10. Externe Links", c: <p>{s.bookingUrl && "Der Link zur Terminbuchung führt zu einem externen Anbieter. "}{s.whatsappUrl && "Der WhatsApp-Link führt zu einem Dienst der WhatsApp Ireland Limited. "}Daten werden erst übertragen, wenn du einen solchen Link anklickst. Danach gelten die Datenschutzhinweise des jeweiligen Anbieters. <Gap>Anbieter und Verträge ergänzen</Gap></p> }] : []),
        { h: "Deine Rechte", c: <><p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit (Art. 15 bis 20 DSGVO). Einer Verarbeitung auf Grundlage berechtigter Interessen kannst du aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO). Eine Nachricht an die oben genannte Adresse genügt.</p><p>Du kannst dich bei einer Aufsichtsbehörde beschweren. Für Hannover zuständig: Der Landesbeauftragte für den Datenschutz Niedersachsen, Prinzenstraße 5, 30159 Hannover, <a href="https://www.lfd.niedersachsen.de" rel="noopener noreferrer">lfd.niedersachsen.de</a>.</p></> },
        { h: "Stand", c: <p><Gap>Datum der rechtlichen Freigabe</Gap></p> },
      ]
    : [
        { h: "1. Controller", c: addr },
        { h: "2. Summary", c: <ul><li>This website uses no analytics, advertising or tracking services.</li><li>It sets no cookies. Fonts, images and scripts come from our own server.</li><li>We only process personal data when you write to us, use VELA or the website check, and as technically required to deliver the site.</li></ul> },
        { h: "3. Visiting the website", c: <><p>When you visit, the server processes technically necessary data: IP address, time, requested address, status code and browser identifier. This is needed to deliver the page and fend off attacks.</p><p>The legal basis is Art. 6(1)(f) GDPR (legitimate interest in secure operation). Hosting: {host}. Server logs are deleted after <Gap>number of days, e.g. 7</Gap>. A data processing agreement is in place with the hosting provider <Gap>confirm</Gap>.</p></> },
        { h: "4. Protection against abuse", c: <p>Form, chat and website check are rate-limited. For this we derive an encrypted identifier from the IP address that exists in working memory only. The relevant window is one hour at most; the identifier is overwritten or deleted at the latest when the application restarts. The legal basis is Art. 6(1)(f) GDPR.</p> },
        { h: "5. Contact form", c: <><p>We process your details (name, company, email, concern, description and optional details) to answer your enquiry. The legal basis is Art. 6(1)(b) GDPR for contract-related enquiries, otherwise Art. 6(1)(f) GDPR.</p><p>The details are sent to us by email and not stored in a database of this website. {mailConfigured() ? "" : "Delivery is not set up yet. "}Email provider: <Gap>provider, address, server location</Gap>. We delete enquiries that don&apos;t lead to a contract after <Gap>period, e.g. 6 months</Gap> unless statutory retention duties apply.</p></> },
        { h: "6. AI assistant VELA", c: ai
            ? <><p>VELA is an AI system. Your input is sent via our server to the provider of the AI model, <Gap>verify contracting party, e.g. Anthropic Ireland Limited</Gap>, to generate an answer. We don&apos;t pass on your IP address.</p><p>We don&apos;t store conversations. The history exists only in your browser window and disappears when you reload or close the page. The provider may store input for a limited period <Gap>retention per contract, currently expected to be 30 days</Gap>. Processing in the USA is possible, based on <Gap>verify standard contractual clauses or adequacy decision</Gap>.</p><p>The legal basis is Art. 6(1)(f) GDPR, or (b) for pre-contractual questions. Use is voluntary. Please don&apos;t enter sensitive data. VELA makes no decisions about you.</p></>
            : <p>VELA currently runs in demo mode. Answers come from prepared texts on our own server. No input is sent to an AI provider and no conversations are stored. The legal basis is Art. 6(1)(f) GDPR.</p> },
        { h: "7. Website check", c: <><p>When you enter an address, our server fetches its home page once and shows you the result. We store neither address nor result. The legal basis is Art. 6(1)(b) GDPR.</p>{psi && <p>For the performance measurement we send the address you entered to Google PageSpeed Insights (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland). We don&apos;t pass on your IP address. Processing in the USA is possible.</p>}</> },
        { h: "8. Calculator and configurator", c: <p>The AI ROI calculator runs entirely in your browser. The configurator selection is only transmitted when you carry it over to the contact form.</p> },
        { h: "9. Storage in your browser", c: <p>If you switch between light and dark design, your browser remembers the choice in local storage (“theme”). This is necessary for the function you requested (Section 25(2) no. 2 TDDDG). We set no other entries, which is why there is no cookie banner.</p> },
        ...(s.bookingUrl || s.whatsappUrl || s.social.length ? [{ h: "10. External links", c: <p>{s.bookingUrl && "The booking link leads to an external provider. "}{s.whatsappUrl && "The WhatsApp link leads to a service of WhatsApp Ireland Limited. "}Data is only transmitted when you click such a link. The provider&apos;s privacy policy then applies. <Gap>add providers and contracts</Gap></p> }] : []),
        { h: "Your rights", c: <><p>You have the right of access, rectification, erasure, restriction of processing and data portability (Art. 15 to 20 GDPR). You may object at any time, on grounds relating to your particular situation, to processing based on legitimate interests (Art. 21 GDPR). A message to the address above is enough.</p><p>You can lodge a complaint with a supervisory authority. Responsible for Hannover: Der Landesbeauftragte für den Datenschutz Niedersachsen, Prinzenstraße 5, 30159 Hannover, <a href="https://www.lfd.niedersachsen.de" rel="noopener noreferrer">lfd.niedersachsen.de</a>.</p></> },
        { h: "Version", c: <p><Gap>date of legal approval</Gap></p> },
      ];

  return (
    <Page lang={lang} route="privacy" cta={false}>
      <PageHead lang={lang} title={title} trail={[{ key: "privacy", label: ui(lang).nav.privacy }]} />
      <LegalBody note={de ? "Entwurf auf Grundlage der tatsächlich verwendeten Technik. Nicht anwaltlich geprüft. Gelb markierte Angaben müssen vor der Veröffentlichung ergänzt werden." : "Draft based on the technology actually used. Not reviewed by a lawyer. Details marked in yellow must be completed before publication. The German version prevails."} sections={sections} />
    </Page>
  );
}
