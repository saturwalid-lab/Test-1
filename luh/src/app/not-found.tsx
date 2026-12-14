import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  description: "Diese Seite gibt es im Website-Konzept nicht.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <p className="eyebrow">Fehler 404</p>
        <h1 className="display" style={{ marginTop: "1rem" }}>Seite nicht gefunden</h1>
        <p className="lead">Die gewünschte Seite gibt es in diesem Website-Konzept nicht.</p>
        <Link className="btn btn--primary" href="/">Zur Startseite</Link>
      </div>
    </section>
  );
}
