import { MARK, WORDMARK } from "@/lib/brand-geometry";

export function Mark({ className, animate = false }: { className?: string; animate?: boolean }) {
  return (
    <svg viewBox="2 8 60 48" className={`${className ?? ""} ${animate ? "mark-anim" : ""}`} aria-hidden="true" focusable="false">
      <path fill="currentColor" d={MARK.body} />
      <path className="seg" fill="#849DFA" d={MARK.segment} />
    </svg>
  );
}

/** Horizontale Wort-Bild-Marke als Inline-SVG; übernimmt die Textfarbe. */
export function Logo({ animate }: { animate?: boolean }) {
  return (
    <span className="logo inline-flex items-center gap-3">
      <Mark className="h-7 w-auto overflow-visible" animate={animate} />
      <svg viewBox={`0 -1 ${WORDMARK.width} 102`} className="h-[17px] w-auto" aria-hidden="true" focusable="false" fill="currentColor">
        {WORDMARK.letters.map((l) => (
          <path key={l.x} d={l.d} transform={`translate(${l.x} 0)`} />
        ))}
      </svg>
      <span className="sr-only">VELNORA</span>
    </span>
  );
}
