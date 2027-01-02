"use client";

import { useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import type { UI } from "@/content/ui";

/** Simulation mit festem Dialog. Die Kennzeichnung als Demo steht sichtbar im Kopf der Karte. */
export function AiDemo({ t }: { t: UI["home"]["demo"] }) {
  const [s, setS] = useState(0);
  const [step, setStep] = useState(0);
  const sc = t.scenarios[s]!;
  const last = step === sc.steps.length - 1;
  const captured = sc.steps[step]!.f;

  return (
    <div className="mt-10">
      <div role="group" aria-label={t.title} className="flex flex-wrap gap-2">
        {t.scenarios.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === s} onClick={() => { setS(i); setStep(0); }} className={`min-h-11 rounded-md border px-4 font-semibold transition-colors ${i === s ? "border-ink bg-ink text-bg" : "border-line-strong hover:border-ink"}`}>
            {x.name}
          </button>
        ))}
      </div>
      <div className="mt-5 grid overflow-hidden rounded-lg border border-line bg-surface lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="flex flex-col">
          <p className="border-b border-line bg-blue px-5 py-3 text-[0.9375rem] font-semibold text-obsidian">{t.badge}</p>
          <ol className="flex-1 space-y-3 p-5 md:min-h-[25rem] md:p-7" aria-live="polite">
            {sc.steps.slice(0, step + 1).flatMap((m, i) => [
              <li key={`${s}-${i}-u`} className="fade-up flex justify-end">
                <p className="max-w-[85%] rounded-lg rounded-br-sm bg-obsidian px-4 py-3 text-porcelain dark:bg-silver dark:text-obsidian"><span className="sr-only">{t.user}: </span>{m.u}</p>
              </li>,
              <li key={`${s}-${i}-b`} className="fade-up">
                <p className="max-w-[88%] rounded-lg rounded-bl-sm bg-sunk px-4 py-3"><span className="sr-only">{t.bot}: </span>{m.b}</p>
              </li>,
            ])}
          </ol>
          <div className="border-t border-line p-4 md:px-7">
            {last ? (
              <button type="button" className="btn btn-line w-full sm:w-auto" onClick={() => setStep(0)}><RotateCcw size={18} aria-hidden="true" />{t.restart}</button>
            ) : (
              <button type="button" className="btn btn-primary w-full sm:w-auto" onClick={() => setStep(step + 1)}>{t.next}<ArrowRight size={18} aria-hidden="true" /></button>
            )}
          </div>
        </div>
        <div className="border-t border-line bg-sunk p-5 md:p-7 lg:border-t-0 lg:border-l">
          <h3 className="t-h3">{t.record}</h3>
          <dl className="mt-5 space-y-4">
            {sc.fields.map((f, i) => (
              <div key={f} className="border-b border-line-strong/40 pb-3">
                <dt className="text-[0.9375rem] text-muted">{f}</dt>
                <dd className={captured[i] ? "font-semibold" : "text-muted italic"}>{captured[i] ?? t.empty}</dd>
              </div>
            ))}
          </dl>
          {last && <p className="fade-up mt-5 flex items-center gap-2 font-semibold"><Check size={20} aria-hidden="true" />{t.done}</p>}
        </div>
      </div>
    </div>
  );
}
