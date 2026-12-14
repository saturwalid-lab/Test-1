import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ProgramCard } from "@/components/ProgramCard";
import { OfficialNotice } from "@/components/OfficialNotice";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata({
    title: "Leibniz Universität Hannover – inoffizielles Website-Konzept",
    description:
      "Designstudie zur Leibniz Universität Hannover: Studium, Forschung, Campus und Universität in einer ruhigen, klaren Website. Verbindliche Infos auf uni-hannover.de.",
    path: "/",
  }),
  title: { absolute: "Leibniz Universität Hannover – inoffizielles Website-Konzept" },
};

const areas = [
  {
    href: "/studium/",
    index: "01",
    title: "Studium",
    text: "Orientierung für Studieninteressierte – vom ersten Interesse bis zum passenden Studiengang.",
    dark: true,
  },
  {
    href: "/forschung/",
    index: "02",
    title: "Forschung",
    text: "Wissenschaft in großer fachlicher Breite – von den Ingenieur- und Naturwissenschaften bis zu den Geisteswissenschaften.",
  },
  {
    href: "/campus/",
    index: "03",
    title: "Campus",
    text: "Das Welfenschloss als Wahrzeichen, Gärten in direkter Nachbarschaft und Standorte in der Region.",
  },
  {
    href: "/ueber-die-luh/",
    index: "04",
    title: "Über die LUH",
    text: "Von der Höheren Gewerbeschule zur Leibniz Universität – eine Geschichte seit 1831.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section" aria-labelledby="intro-title">
        <div className="container">
          <p className="eyebrow" data-reveal>Willkommen</p>
          <h2 id="intro-title" className="statement" style={{ marginTop: "1.25rem" }} data-reveal>
            Eine Universität mit Geschichte im Schloss – und dem Blick <em>nach vorn.</em>
          </h2>
          <p className="lead" style={{ marginTop: "1.5rem" }} data-reveal>
            Diese Designstudie zeigt, wie sich die Leibniz Universität Hannover online ruhig, klar und
            zugänglich präsentieren könnte.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="areas-title">
        <div className="container">
          <div className="section__head" data-reveal>
            <p className="eyebrow">Bereiche</p>
            <h2 id="areas-title" className="h2">Wohin möchten Sie?</h2>
          </div>
          <div className="tiles">
            {areas.map((a) => (
              <article key={a.href} className={`tile${a.dark ? " tile--dark" : ""}`} data-reveal>
                <span className="tile__index" aria-hidden="true">{a.index}</span>
                <div>
                  <h3 className="tile__title">
                    <Link href={a.href} className="tile__link">{a.title}</Link>
                  </h3>
                  <p className="tile__text">{a.text}</p>
                </div>
                <span className="tile__more" aria-hidden="true">Mehr erfahren</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="offer-title">
        <div className="container feature">
          <div data-reveal>
            <p className="eyebrow">Für Studieninteressierte</p>
            <h2 id="offer-title" className="display" style={{ marginTop: "1.25rem" }}>
              Den passenden Studiengang finden.
            </h2>
            <p className="lead" style={{ marginTop: "1.5rem" }}>
              Starten Sie mit Ihren Interessen. Das Studienangebot zeigt, welche Wege offenstehen –
              ein Beispiel sehen Sie hier.
            </p>
            <div className="hero__actions" style={{ justifyContent: "flex-start" }}>
              <Link className="btn btn--primary" href="/studium/#studienangebot">
                Studienangebot entdecken
              </Link>
            </div>
          </div>
          <ProgramCard />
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
