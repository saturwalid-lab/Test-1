import { PageHero } from "@/components/PageHero";
import { Ph } from "@/components/Placeholder";
import { pageMetadata } from "@/lib/metadata";
import { officialUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Impressum (Entwurf)",
  description: "Impressum-Entwurf der inoffiziellen Designstudie zur Leibniz Universität Hannover – mit Platzhaltern für die Betreiberangaben.",
  path: "/impressum/",
});

export default function ImpressumPage() {
  return (
    <>
      <PageHero eyebrow="Rechtliches" title="Impressum" lead="Entwurf mit Platzhaltern für die Angaben des tatsächlichen Betreibers." />
      <section className="section">
        <div className="container prose">
          <p className="draft-banner" role="note">
            <strong>Entwurf – nicht rechtlich geprüft.</strong> Alle markierten Platzhalter müssen vor einer
            Veröffentlichung durch die Angaben des tatsächlichen Betreibers ersetzt und rechtlich geprüft werden.
          </p>

          <h2>Betreiber dieser Website</h2>
          <p>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG):</p>
          <address>
            <Ph>Name bzw. Firma des Betreibers</Ph>
            <br />
            <Ph>Rechtsform und vertretungsberechtigte Person (falls zutreffend)</Ph>
            <br />
            <Ph>Straße und Hausnummer</Ph>
            <br />
            <Ph>PLZ und Ort</Ph>
          </address>

          <h2>Kontakt</h2>
          <p>
            E-Mail: <Ph>E-Mail-Adresse des Betreibers</Ph>
            <br />
            Weitere Kontaktmöglichkeit: <Ph>z. B. Telefonnummer, falls erforderlich</Ph>
          </p>

          <h2>Register und Umsatzsteuer</h2>
          <p>
            <Ph>Registergericht, Registernummer und USt-IdNr. – nur falls zutreffend, sonst Abschnitt entfernen</Ph>
          </p>

          <h2>Verantwortlich für den Inhalt</h2>
          <p>
            Nach § 18 Abs. 2 Medienstaatsvertrag (MStV): <Ph>Name und Anschrift der verantwortlichen Person</Ph>
          </p>

          <h2>Hinweis zum Charakter dieser Website</h2>
          <p>
            Dies ist ein inoffizielles Website-Konzept zur Leibniz Universität Hannover. Die Website wird
            nicht von der Leibniz Universität Hannover betrieben, ist nicht mit ihr abgestimmt und stellt
            kein offizielles Angebot dar. Verbindliche Informationen finden Sie ausschließlich auf{" "}
            <a href={officialUrl} target="_blank" rel="noopener noreferrer">
              uni-hannover.de<span className="sr-only"> (externer Link, öffnet in neuem Tab)</span>
            </a>
            .
          </p>

          <h2>Haftung für Links</h2>
          <p>
            Diese Website enthält Links zu externen Websites. Für deren Inhalte sind ausschließlich die
            jeweiligen Anbieter verantwortlich. <Ph>Formulierung rechtlich prüfen lassen</Ph>
          </p>

          <h2>Urheberrecht</h2>
          <p>
            Gestaltung, Bildzeichen, Illustrationen und das 3D-Modell sind eigene Arbeiten
            von <Ph>Urheber/in bzw. Betreiber</Ph>. Offizielle Logos und Fotos der Leibniz Universität
            Hannover werden nicht verwendet.
          </p>
        </div>
      </section>
    </>
  );
}
