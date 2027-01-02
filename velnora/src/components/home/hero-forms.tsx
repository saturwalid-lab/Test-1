"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ACCENT_FROM, FORMS, transform } from "@/lib/forms";

/**
 * Dieselben Bauteile, vier Anordnungen. Wird serverseitig als fertiges SVG ausgeliefert;
 * ohne JavaScript bleibt das Markenzeichen stehen. Animation rein über CSS-Transitions.
 */
export function HeroForms({ t }: { t: { label: string; items: { t: string; d: string }[] } }) {
  const [mode, setMode] = useState(0);
  const svg = useRef<SVGSVGElement>(null);
  const frame = useRef(0);
  const form = FORMS[mode]!;

  function onMove(e: PointerEvent) {
    if (e.pointerType !== "mouse" || frame.current) return;
    const { clientX, clientY } = e;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const box = svg.current?.getBoundingClientRect();
      if (!box) return;
      const px = ((clientX - box.left) / box.width) * 600;
      const py = ((clientY - box.top) / box.height) * 600;
      svg.current!.querySelectorAll("rect").forEach((el, i) => {
        const p = form[i]!;
        const dx = p.x - px;
        const dy = p.y - py;
        const d = Math.hypot(dx, dy) || 1;
        const push = d < 110 ? (1 - d / 110) * 26 : 0;
        el.style.translate = push ? `${((dx / d) * push).toFixed(1)}px ${((dy / d) * push).toFixed(1)}px` : "";
      });
    });
  }
  function reset() {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    svg.current?.querySelectorAll("rect").forEach((el) => (el.style.translate = ""));
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <svg ref={svg} viewBox="0 0 600 600" className="forms min-h-0 w-full max-w-[36rem] flex-1 touch-pan-y" aria-hidden="true" focusable="false" onPointerMove={onMove} onPointerLeave={reset}>
        {form.map((p, i) => (
          <rect
            key={i}
            x={-0.5}
            y={-0.5}
            width={1}
            height={1}
            fill={i >= ACCENT_FROM ? "#F7F8FA" : "#101216"}
            style={{ transform: transform(p), "--d": `${(i % 21) * 12}ms`, "--sx": `${((i * 73) % 260) - 130}px`, "--sy": `${((i * 131) % 260) - 130}px` } as React.CSSProperties}
          />
        ))}
      </svg>
      <div className="w-full max-w-[30rem]">
        <div role="group" aria-label={t.label} className="grid grid-cols-4 gap-1 rounded-lg bg-obsidian/12 p-1">
          {t.items.map((item, i) => (
            <button
              key={item.t}
              type="button"
              aria-pressed={mode === i}
              onClick={() => { reset(); setMode(i); }}
              className={`min-h-11 rounded-md px-1 text-[0.875rem] font-semibold transition-colors xs:text-[0.9375rem] ${mode === i ? "bg-obsidian text-porcelain" : "hover:bg-obsidian/10"}`}
            >
              {item.t}
            </button>
          ))}
        </div>
        <p className="mt-3 min-h-12 text-center text-[0.9375rem] leading-6" aria-live="polite">{t.items[mode]!.d}</p>
      </div>
    </div>
  );
}
