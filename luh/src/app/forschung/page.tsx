import { PageHero } from "@/components/PageHero";
import { OfficialNotice } from "@/components/OfficialNotice";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Forschung",
  description:
    "Forschung an der Leibniz Universität Hannover: fachliche Breite von Ingenieur- und Naturwissenschaften bis zu Geistes- und Sozialwissenschaften (Designstudie).",
  path: "/forschung/",
});

const fields = [
  "Architektur und Landschaft",
  "Bauingenieurwesen und Geodäsie",
  "Elektrotechnik und Informatik",
  "Maschinenbau",
  "Mathematik und Physik",
  "Naturwissenschaften",
  "Geistes- und Sozialwissenschaften",
  "Rechtswissenschaften",
  "Wirtschaftswissenschaften",
];

const ideas = [
  {
    title: "Projekte verständlich erklärt",
    text: "Kurze Einstiege zeigen, welche Frage ein Projekt stellt und warum sie zählt.",
  },
  {
    title: "Menschen im Mittelpunkt",
    text: "Porträts machen sichtbar, wer forscht – und wie Teams zusammenarbeiten.",
  },
  {
    title: "Wissen für die Gesellschaft",
    text: "Ergebnisse werden dort gezeigt, wo sie im Alltag, in Technik oder Politik wirken.",
  },
];

export default function ForschungPage() {
  return (
    <>
      <PageHero
        eyebrow="Forschung"
        title="Forschung"
        lead="Von Ingenieur- und Naturwissenschaften bis zu Rechts-, Wirtschafts-, Geistes- und Sozialwissenschaften: Forschung in großer fachlicher Breite."
      />

      <section className="section" aria-labelledby="fields-title">
        <div className="container two-col">
          <div className="section__head" data-reveal>
            <p className="eyebrow">Fachliche Breite</p>
            <h2 id="fields-title" className="h2">Viele Disziplinen, ein Ort.</h2>
            <p className="lead">
              Die fachliche Vielfalt eröffnet Raum für Zusammenarbeit über Disziplinen hinweg.
            </p>
          </div>
          <div data-reveal>
            <ul className="list-plain">
              {fields.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="source-note">
              Konzeptinhalt: Vor einer Veröffentlichung mit den aktuellen Angaben der Universität abgleichen.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="ideas-title">
        <div className="container">
          <div className="section__head" data-reveal>
            <p className="eyebrow">Gestaltungsidee</p>
            <h2 id="ideas-title" className="h2">So könnte Forschung hier erzählt werden</h2>
          </div>
          <ul className="cards">
            {ideas.map((i) => (
              <li key={i.title} className="card" data-reveal>
                <div className="card__mark" aria-hidden="true" />
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight" aria-label="Hinweis">
        <div className="container">
          <OfficialNotice topic="Forschung und Projekten" />
        </div>
      </section>
    </>
  );
}
