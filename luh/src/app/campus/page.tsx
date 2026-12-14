import { PageHero } from "@/components/PageHero";
import { OfficialNotice } from "@/components/OfficialNotice";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Campus",
  description:
    "Campus der Leibniz Universität Hannover: das Welfenschloss als Wahrzeichen, Gärten in der Nachbarschaft und weitere Standorte (Designstudie).",
  path: "/campus/",
});

const places = [
  {
    title: "Das Welfenschloss",
    text: "Das Hauptgebäude ist ein Schlossbau aus dem 19. Jahrhundert. Geplant als Residenz der Welfen, wurde es später Sitz der Hochschule.",
  },
  {
    title: "Grün in der Nachbarschaft",
    text: "Welfengarten und Georgengarten liegen direkt am Schloss, die Herrenhäuser Gärten sind nicht weit.",
  },
  {
    title: "Mehr als ein Ort",
    text: "Institute und Einrichtungen verteilen sich auf weitere Standorte in Hannover und der Region – etwa den Maschinenbau in Garbsen.",
  },
];

export default function CampusPage() {
  return (
    <>
      <PageHero
        eyebrow="Campus"
        title="Campus"
        lead="Das Welfenschloss in der Nordstadt ist das Wahrzeichen der Universität. Rundherum: Institute, Bibliotheken und viel Grün."
      />

      <section className="section" aria-labelledby="places-title">
        <div className="container">
          <div className="section__head" data-reveal>
            <p className="eyebrow">Orte</p>
            <h2 id="places-title" className="h2">Studieren zwischen Schloss und Gärten</h2>
          </div>
          <ul className="cards">
            {places.map((p) => (
              <li key={p.title} className="card" data-reveal>
                <div className="card__mark" aria-hidden="true" />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
          <p className="source-note">
            Die 3D-Darstellung auf der Startseite ist ein eigenes, nach Fotos nachgebautes und vereinfachtes Modell des
            Welfenschlosses; die Maße sind geschätzt, es ist kein vermessenes Modell.
          </p>
        </div>
      </section>

      <section className="section section--tight" aria-label="Hinweis">
        <div className="container">
          <OfficialNotice topic="Standorten und Anfahrt" />
        </div>
      </section>
    </>
  );
}
