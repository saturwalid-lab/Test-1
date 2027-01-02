"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { RotateCcw } from "lucide-react";
import { calcRoi, type RoiInput } from "@/lib/roi";
import type { UI } from "@/content/ui";
import type { Lang } from "@/lib/routes";

const DEFAULTS: RoiInput = { employees: 5, hoursPerWeek: 6, hourlyCost: 35, automatable: 40, systemCost: 150, setupCost: 2500 };
const RANGE: Record<keyof RoiInput, { min: number; max: number; step: number; hard: number }> = {
  employees: { min: 1, max: 50, step: 1, hard: 10_000 },
  hoursPerWeek: { min: 0, max: 40, step: 0.5, hard: 80 },
  hourlyCost: { min: 15, max: 120, step: 1, hard: 1_000 },
  automatable: { min: 0, max: 100, step: 5, hard: 100 },
  systemCost: { min: 0, max: 2000, step: 10, hard: 1_000_000 },
  setupCost: { min: 0, max: 20000, step: 100, hard: 10_000_000 },
};
const keys = Object.keys(DEFAULTS) as (keyof RoiInput)[];

export function RoiCalculator({ t, lang, contactHref }: { t: UI["roi"]; lang: Lang; contactHref: string }) {
  const [raw, setRaw] = useState<Record<keyof RoiInput, string>>(() => Object.fromEntries(keys.map((k) => [k, String(DEFAULTS[k])])) as Record<keyof RoiInput, string>);
  const id = useId();
  const loc = lang === "de" ? "de-DE" : "en-IE";
  const eur = (n: number) => new Intl.NumberFormat(loc, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  const num = (n: number, d = 0) => new Intl.NumberFormat(loc, { maximumFractionDigits: d }).format(n);
  const val = (k: keyof RoiInput) => {
    const n = Number(raw[k].replace(",", "."));
    return Number.isFinite(n) ? Math.min(Math.max(n, 0), RANGE[k].hard) : 0;
  };
  const r = calcRoi(Object.fromEntries(keys.map((k) => [k, val(k)])) as RoiInput);
  const system = val("systemCost");
  const scale = Math.max(r.gross, system, 1);
  const payback = r.payback === null ? t.noPayback : r.payback < 1 ? t.instant : `${num(r.payback, 1)} ${t.months}`;

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-line bg-surface p-6 md:p-9">
          <div className="flex items-center justify-between gap-4">
            <h2 className="t-h3">{t.inputs}</h2>
            <button type="button" onClick={() => setRaw(Object.fromEntries(keys.map((k) => [k, String(DEFAULTS[k])])) as typeof raw)} className="link text-[0.9375rem]"><RotateCcw size={16} aria-hidden="true" /><span>{t.reset}</span></button>
          </div>
          <div className="mt-5 space-y-5">
            {keys.map((k) => {
              const g = RANGE[k];
              const n = val(k);
              const pct = Math.min(100, Math.max(0, ((n - g.min) / (g.max - g.min)) * 100));
              return (
                <div key={k}>
                  <div className="flex items-end justify-between gap-x-4 gap-y-2 max-sm:flex-wrap">
                    <label htmlFor={`${id}-${k}`} className="min-w-0 font-medium max-sm:w-full">{t.f[k].t}</label>
                    <span className="flex shrink-0 items-center gap-2">
                      <input id={`${id}-${k}`} inputMode="decimal" value={raw[k]} maxLength={9} onChange={(e) => setRaw({ ...raw, [k]: e.target.value.replace(/[^\d.,]/g, "") })} onBlur={() => setRaw({ ...raw, [k]: String(val(k)) })} aria-describedby={`${id}-${k}-u`} className="field !min-h-11 !w-24 !px-3 !py-1.5 text-right font-semibold tabular-nums" />
                      <span id={`${id}-${k}-u`} className="w-17 text-[0.9375rem] text-muted">{t.f[k].u}</span>
                    </span>
                  </div>
                  <input type="range" aria-label={t.f[k].t} min={g.min} max={g.max} step={g.step} value={Math.min(Math.max(n, g.min), g.max)} onChange={(e) => setRaw({ ...raw, [k]: e.target.value })} aria-valuetext={`${num(n, 1)} ${t.f[k].u}`} style={{ "--p": `${pct}%` } as React.CSSProperties} />
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-[0.9375rem] text-muted">{t.privacy}</p>
        </div>

        <div className="on-dark flex flex-col rounded-lg p-6 md:p-9">
          <h2 className="t-h3">{t.results}</h2>
          <div aria-live="polite" aria-atomic="true">
            <p className="mt-6 text-muted">{t.net}</p>
            <p className={`mt-1 text-[clamp(2.75rem,7vw,4.5rem)] leading-none font-semibold tracking-tight tabular-nums ${r.net > 0 ? "text-blue" : ""}`}>{eur(r.net)}</p>
            {r.net <= 0 && <p className="mt-4 font-medium">{t.negative}</p>}
          </div>
          {/* Brutto gegen Kosten auf gleicher Skala */}
          <div className="mt-9 space-y-5">
            {[{ l: t.gross, n: r.gross, c: "bg-blue" }, { l: t.cost, n: system, c: "bg-silver" }].map((b) => (
              <div key={b.l}>
                <div className="flex justify-between gap-4"><span>{b.l}</span><span className="font-semibold tabular-nums">{eur(b.n)}</span></div>
                <div className="mt-2 h-3.5 bg-surface"><div className={`h-full ${b.c} transition-[width] duration-300`} style={{ width: `${(b.n / scale) * 100}%` }} /></div>
              </div>
            ))}
          </div>
          <dl className="mt-9 border-t border-line">
            {[[t.hours, num(r.hoursMonth)], [t.year, eur(r.year)], [t.payback, payback]].map(([a, b]) => (
              <div key={a} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5"><dt className="text-muted">{a}</dt><dd className="text-right text-lg font-semibold tabular-nums">{b}</dd></div>
            ))}
          </dl>
          <p className="mt-6 text-[0.9375rem] text-muted">{t.disclaimer}</p>
          <div className="mt-auto pt-7"><Link href={contactHref} className="btn btn-primary">{t.cta}</Link></div>
        </div>
      </div>
      <details className="mt-10 border-y border-line">
        <summary className="t-h3 py-5">{t.formulaTitle}</summary>
        <ul className="space-y-2 pb-6 text-muted">{t.formula.map((f) => <li key={f}>{f}</li>)}</ul>
      </details>
    </div>
  );
}
