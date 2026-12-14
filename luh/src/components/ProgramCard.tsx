import { officialUrl, wiingProgramUrl } from "@/lib/site";

/**
 * Beispiel-Studiengang. Enthält bewusst keine Zahlen (Semester, Fristen,
 * Zulassung) – diese stehen verbindlich nur auf der offiziellen Seite.
 */
export function ProgramCard({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="program-card" aria-labelledby="program-wiing" data-reveal>
      <span className="program-card__label">Beispiel-Studiengang</span>
      <Heading id="program-wiing" className="program-card__title">
        Wirtschaftsingenieurwesen
      </Heading>
      <p className="program-card__degree">Bachelor of Science (B.Sc.)</p>
      <p className="program-card__text">
        Für alle, die Technik und Wirtschaft zusammendenken: Der Studiengang verbindet
        ingenieurwissenschaftliche Grundlagen mit Betriebs- und Volkswirtschaft.
      </p>
      <ul className="program-card__facts">
        <li>Schnittstelle zwischen Ingenieurwesen und Management</li>
        <li>Inhalte, Studienverlauf und Zulassung: siehe offizielle Studiengangsseite</li>
        <li>Bewerbungsfristen: ausschließlich verbindlich auf uni-hannover.de</li>
      </ul>
      <div className="program-card__actions">
        {wiingProgramUrl ? (
          <a className="btn btn--primary" href={wiingProgramUrl} target="_blank" rel="noopener noreferrer">
            Zur offiziellen Studiengangsseite<span aria-hidden="true"> ↗</span>
            <span className="sr-only"> (externer Link, öffnet in neuem Tab)</span>
          </a>
        ) : (
          <a className="btn btn--primary" href={officialUrl} target="_blank" rel="noopener noreferrer">
            Details auf uni-hannover.de<span aria-hidden="true"> ↗</span>
            <span className="sr-only"> (externer Link, öffnet in neuem Tab)</span>
          </a>
        )}
      </div>
      {!wiingProgramUrl && (
        <p className="pending-note">
          Der Direktlink zur Studiengangsseite wird ergänzt, sobald die offizielle Adresse geprüft ist.
        </p>
      )}
    </article>
  );
}
