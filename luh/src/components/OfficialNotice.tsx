import { officialUrl } from "@/lib/site";

/** Verweis auf die offizielle Website als einzige verbindliche Quelle. */
export function OfficialNotice({ topic }: { topic: string }) {
  return (
    <aside className="notice" aria-label="Hinweis auf verbindliche Informationen" data-reveal>
      <span className="notice__icon" aria-hidden="true">i</span>
      <div>
        <h2 className="notice__title">Verbindliche Informationen zu {topic}</h2>
        <p className="notice__text">
          Diese Designstudie ersetzt keine offiziellen Angaben. Aktuelle Inhalte, Fristen und
          Ansprechpersonen finden Sie auf der Website der Leibniz Universität Hannover.
        </p>
      </div>
      <a className="btn btn--ghost" href={officialUrl} target="_blank" rel="noopener noreferrer">
        uni-hannover.de<span aria-hidden="true"> ↗</span>
        <span className="sr-only"> (externer Link, öffnet in neuem Tab)</span>
      </a>
    </aside>
  );
}
