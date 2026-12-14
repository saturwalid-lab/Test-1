import { PageHero } from "@/components/PageHero";
import { OfficialNotice } from "@/components/OfficialNotice";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Über die LUH",
  description:
    "Über die Leibniz Universität Hannover: benannt nach Gottfried Wilhelm Leibniz, gegründet 1831, Mitglied der TU9 – und Hinweise zu dieser Designstudie.",
  path: "/ueber-die-luh/",
});

const milestones = [
  { year: "1831", title: "Gründung", text: "Die Geschichte beginnt mit der Höheren Gewerbeschule in Hannover." },
  { year: "1879", title: "Einzug ins Welfenschloss", text: "Die Hochschule bezieht das Schloss, das bis heute ihr Hauptgebäude ist." },
  { year: "2006", title: "Neuer Name", text: "Seitdem trägt die Universität den Namen Leibniz Universität Hannover." },
];

export default function UeberPage() {
  return (
    <>
      <PageHero
        eyebrow="Über die LUH"
        title="Über die LUH"
        lead="Benannt nach dem Universalgelehrten Gottfried Wilhelm Leibniz, der lange in Hannover wirkte."
      />

      <section className="section" aria-labelledby="history-title">
        <div className="container two-col">
          <div className="section__head" data-reveal>
            <p className="eyebrow">Geschichte</p>
            <h2 id="history-title" className="h2">Wurzeln seit 1831</h2>
            <p className="lead">
              Aus einer technischen Schule wurde eine Universität mit großer fachlicher Breite.
              Als Mitglied der TU9 gehört sie zum Verbund führender Technischer Universitäten in Deutschland.
            </p>
          </div>
          <div>
            <ol className="timeline">
              {milestones.map((m) => (
                <li key={m.year} data-reveal>
                  <span className="timeline__year">{m.year}</span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </li>
              ))}
            </ol>
            <p className="source-note">
              Konzepttext: Historische Angaben vor einer Veröffentlichung mit offiziellen Quellen prüfen.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="study-title">
        <div className="container">
          <div className="section__head" data-reveal>
            <p className="eyebrow">Über diese Website</p>
            <h2 id="study-title" className="h2">Eine Designstudie – kein offizielles Angebot</h2>
          </div>
          <ul className="cards">
            <li className="card" data-reveal>
              <div className="card__mark" aria-hidden="true" />
              <h3>Inoffiziell</h3>
              <p>Die Website wird nicht von der Leibniz Universität Hannover betrieben.</p>
            </li>
            <li className="card" data-reveal>
              <div className="card__mark" aria-hidden="true" />
              <h3>Eigenes Design</h3>
              <p>Gestaltung, Bildzeichen und 3D-Modell sind eigene Arbeiten – ohne offizielle Logos oder Fotos.</p>
            </li>
            <li className="card" data-reveal>
              <div className="card__mark" aria-hidden="true" />
              <h3>Datensparsam</h3>
              <p>Kein Tracking, keine Cookies, keine externen Schriften, keine eingebetteten Dienste.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section--tight" aria-label="Hinweis">
        <div className="container">
          <OfficialNotice topic="der Universität" />
        </div>
      </section>
    </>
  );
}
