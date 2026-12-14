import type { ReactNode } from "react";

/** Kopf für Unterseiten mit dezentem Bogenmotiv (eigene Grafik, dekorativ). */
export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: ReactNode }) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <svg className="page-hero__arch" viewBox="0 0 400 300" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="ph-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#efe3c4" />
            <stop offset=".5" stopColor="#c9b07c" />
            <stop offset="1" stopColor="#9a7f4e" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#ph-metal)" strokeWidth="1.5">
          <path d="M40 300V150a160 160 0 0 1 320 0v150" />
          <path d="M90 300V160a110 110 0 0 1 220 0v140" opacity=".7" />
          <path d="M140 300V170a60 60 0 0 1 120 0v130" opacity=".5" />
        </g>
      </svg>
      <div className="container">
        <div className="page-hero__inner">
          <p className="eyebrow">{eyebrow}</p>
          <h1 id="page-title">{title}</h1>
          <p className="lead">{lead}</p>
        </div>
      </div>
    </section>
  );
}
