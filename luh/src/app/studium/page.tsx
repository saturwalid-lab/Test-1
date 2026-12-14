import { PageHero } from "@/components/PageHero";
import { ProgramCard } from "@/components/ProgramCard";
import { OfficialNotice } from "@/components/OfficialNotice";
import { pageMetadata } from "@/lib/metadata";
import { officialUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Studium",
  description:
    "Studium an der Leibniz Universität Hannover: klarer Einstieg für Studieninteressierte, Studienangebot entdecken, Beispiel Wirtschaftsingenieurwesen B.Sc. (Designstudie).",
  path: "/studium/",
});

export default function StudiumPage() {
  return (
    <>
      <PageHero
        eyebrow="Studium"
        title="Studium"
        lead="Ein klarer Einstieg für Studieninteressierte: Interessen sortieren, Studiengänge vergleichen, Details offiziell prüfen."
      />

      <section id="studienangebot" className="section" aria-labelledby="angebot-title">
        <div className="container feature">
          <div data-reveal>
            <p className="eyebrow">Studienangebot</p>
            <h2 id="angebot-title" className="display" style={{ marginTop: "1.25rem" }}>
              Studienangebot entdecken
            </h2>
            <p className="lead" style={{ marginTop: "1.5rem" }}>
              Die Universität bietet Studiengänge in vielen Fachrichtungen an. Die vollständige und
              aktuelle Übersicht finden Sie auf der offiziellen Website.
            </p>
            <div className="hero__actions" style={{ justifyContent: "flex-start" }}>
              <a className="btn btn--primary" href={officialUrl} target="_blank" rel="noopener noreferrer">
                Offizielle Website öffnen<span aria-hidden="true"> ↗</span>
                <span className="sr-only"> (externer Link, öffnet in neuem Tab)</span>
              </a>
            </div>
          </div>
          <ProgramCard />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="steps-title">
        <div className="container">
          <div className="section__head" data-reveal>
            <p className="eyebrow">Orientierung</p>
            <h2 id="steps-title" className="h2">In drei Schritten zur Entscheidung</h2>
          </div>
          <ol className="steps">
            <li data-reveal>
              <h3>Interessen klären</h3>
              <p>Welche Fragen begeistern Sie? Technik, Natur, Gesellschaft, Sprache oder Wirtschaft?</p>
            </li>
            <li data-reveal>
              <h3>Studiengänge vergleichen</h3>
              <p>Inhalte, Abschluss und Schwerpunkte nebeneinanderlegen – und Fragen notieren.</p>
            </li>
            <li data-reveal>
              <h3>Offiziell prüfen</h3>
              <p>Zulassung, Fristen und Bewerbung immer auf uni-hannover.de nachlesen.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section--tight" aria-label="Hinweis">
        <div className="container">
          <OfficialNotice topic="Studium und Bewerbung" />
        </div>
      </section>
    </>
  );
}
