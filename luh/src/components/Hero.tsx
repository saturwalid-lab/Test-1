import Link from "next/link";
import { HeroFallback } from "./HeroFallback";
import { HeroScene } from "./HeroScene";
import { officialUrl } from "@/lib/site";

/**
 * Einstieg: Überschrift und Buttons sind serverseitig gerendertes HTML und
 * sofort nutzbar. Die 3D-Szene legt sich später darüber.
 */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__sticky">
        <div className="hero__visual">
          <HeroFallback />
          <HeroScene />
          <div className="hero__fade" aria-hidden="true" />
          <div className="hero__veil" aria-hidden="true" />
        </div>
        <div className="hero__content container">
          <p className="eyebrow">Website-Konzept · Designstudie</p>
          <h1 id="hero-title" className="hero__title">
            Leibniz Universität <span className="nowrap">Hannover</span>
          </h1>
          <p className="hero__lead">
            Studieren und forschen in Hannover – neu gedacht als ruhige, klare Website.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--primary" href="/studium/#studienangebot">
              Studienangebot entdecken
            </Link>
            <a className="btn btn--ghost" href={officialUrl} target="_blank" rel="noopener noreferrer">
              Offizielle Website<span aria-hidden="true"> ↗</span>
              <span className="sr-only"> (externer Link, öffnet in neuem Tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
