import { PageHero } from "@/components/PageHero";
import { Ph } from "@/components/Placeholder";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Datenschutz (Entwurf)",
  description: "Datenschutzhinweise (Entwurf) der inoffiziellen Designstudie zur Leibniz Universität Hannover: kein Tracking, keine Cookies, keine externen Dienste.",
  path: "/datenschutz/",
});

export default function DatenschutzPage() {
  return (
    <>
      <PageHero eyebrow="Rechtliches" title="Datenschutz" lead="Entwurf der Datenschutzhinweise – datensparsam von Anfang an." />
      <section className="section">
        <div className="container prose">
          <p className="draft-banner" role="note">
            <strong>Entwurf – nicht rechtlich geprüft.</strong> Platzhalter ersetzen und die Hinweise an das
            tatsächliche Hosting anpassen, bevor die Website veröffentlicht wird.
          </p>

          <h2>1. Verantwortlicher</h2>
          <p>
            Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
            <br />
            <Ph>Name bzw. Firma des Betreibers</Ph>, <Ph>Anschrift</Ph>, <Ph>E-Mail-Adresse</Ph>
          </p>
          <p>
            Die Leibniz Universität Hannover ist nicht Betreiberin dieser Website und nicht
            Verantwortliche für die hier beschriebene Datenverarbeitung.
          </p>

          <h2>2. Grundsatz: so wenig Daten wie möglich</h2>
          <ul>
            <li>keine Cookies und kein Tracking oder Analyse-Werkzeug</li>
            <li>keine extern geladenen Schriftarten – es werden Systemschriften genutzt</li>
            <li>keine eingebetteten Drittanbieterdienste (z. B. Videos, Karten, Social Media)</li>
            <li>keine Formulare zur Datenerfassung</li>
          </ul>

          <h2>3. Hosting und Server-Logdateien</h2>
          <p>
            Beim Aufruf der Website verarbeitet der Hosting-Anbieter technisch notwendige Daten (z. B.
            IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser-Informationen), um die Website auszuliefern
            und ihre Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
          </p>
          <p>
            Hosting-Anbieter: <Ph>Name und Anschrift des Hosting-Anbieters</Ph>
            <br />
            Auftragsverarbeitungsvertrag: <Ph>abgeschlossen am / Hinweis</Ph>
            <br />
            Speicherdauer der Logdateien: <Ph>Speicherdauer laut Hosting-Konfiguration</Ph>
            <br />
            Datenübermittlung in Drittländer: <Ph>ja/nein, ggf. Garantien nennen</Ph>
          </p>

          <h2>4. Externe Links</h2>
          <p>
            Links zu anderen Websites, etwa zur offiziellen Website der Leibniz Universität Hannover,
            werden erst beim Anklicken aufgerufen. Ab dann gelten die Datenschutzhinweise des
            jeweiligen Anbieters.
          </p>

          <h2>5. Ihre Rechte</h2>
          <p>
            Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17),
            Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch
            (Art. 21). Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren
            (Art. 77 DSGVO).
          </p>
          <p>
            Zuständige Aufsichtsbehörde: <Ph>zuständige Aufsichtsbehörde je nach Sitz des Betreibers</Ph>
          </p>

          <h2>6. Stand</h2>
          <p>
            <Ph>Datum der Veröffentlichung</Ph>
          </p>
        </div>
      </section>
    </>
  );
}
