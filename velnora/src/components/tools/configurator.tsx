"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { euro, INCLUDED, pricing, type CareId, type ModuleId, type PackageId } from "@/config/pricing";
import type { UI } from "@/content/ui";
import type { Lang } from "@/lib/routes";

type Named = { t: string; d: string };
type Props = {
  t: UI["configurator"]; lang: Lang; initial: PackageId; contactHref: string; from: string; perMonth: string;
  packages: Record<PackageId, { name: string; for: string }>; care: Record<CareId, { name: string; for: string }>; modules: Record<ModuleId, Named>;
};

export function Configurator({ t, lang, initial, contactHref, from, perMonth, packages, care, modules }: Props) {
  const [pkg, setPkg] = useState<PackageId>(initial);
  const [mods, setMods] = useState<ModuleId[]>([]);
  const [plan, setPlan] = useState<CareId | "none">("none");
  const incl = INCLUDED[pkg];
  const extra = mods.filter((m) => !incl.includes(m));
  const priced = extra.reduce((s, m) => s + (pricing.modules[m] ?? 0), 0);
  const unpriced = extra.some((m) => pricing.modules[m] === null);
  const q = new URLSearchParams({ paket: pkg, module: extra.join(","), betreuung: plan });
  const price = (n: number, suffix = "") => <span className="ml-auto shrink-0 pl-3 text-right text-[0.9375rem] font-semibold tabular-nums">{from} {euro(n, lang)}{suffix && <span className="block font-normal text-muted">{suffix}</span>}</span>;
  const step = "t-h2 mb-6 block";

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16">
      <div className="space-y-14">
        <fieldset>
          <legend className={step}>{t.s1}</legend>
          <div className="grid gap-3">
            {(Object.keys(packages) as PackageId[]).map((id) => (
              <label key={id} className="choice">
                <input type="radio" name="pkg" checked={pkg === id} onChange={() => setPkg(id)} />
                <span><span className="block font-semibold">{packages[id].name}</span><span className="text-muted">{packages[id].for}</span></span>
                {price(pricing.packages[id])}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={step}>{t.s2}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {(Object.keys(modules) as ModuleId[]).map((id) => {
              const inc = incl.includes(id);
              const p = pricing.modules[id];
              return (
                <label key={id} className="choice">
                  <input type="checkbox" checked={inc || mods.includes(id)} disabled={inc} onChange={(e) => setMods(e.target.checked ? [...mods, id] : mods.filter((m) => m !== id))} />
                  <span>
                    <span className="block font-semibold">{modules[id].t}</span>
                    <span className="block text-muted">{modules[id].d}</span>
                    <span className="mt-1 block text-[0.9375rem]">{inc ? t.included : p === null ? t.onRequest : `${from} ${euro(p, lang)}`}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <fieldset>
          <legend className={step}>{t.s3}</legend>
          <div className="grid gap-3">
            <label className="choice"><input type="radio" name="care" checked={plan === "none"} onChange={() => setPlan("none")} /><span><span className="block font-semibold">{t.none}</span><span className="text-muted">{t.noneD}</span></span></label>
            {(Object.keys(care) as CareId[]).map((id) => (
              <label key={id} className="choice">
                <input type="radio" name="care" checked={plan === id} onChange={() => setPlan(id)} />
                <span><span className="block font-semibold">{care[id].name}</span><span className="text-muted">{care[id].for}</span></span>
                {price(pricing.care[id], perMonth)}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <section aria-labelledby="summary" className="on-dark rounded-lg p-6 md:p-8 lg:sticky lg:top-28">
        <h2 id="summary" className="t-h3">{t.summary}</h2>
        <dl className="mt-5 space-y-4">
          <div><dt className="text-[0.9375rem] text-muted">{t.base}</dt><dd className="font-semibold">{packages[pkg].name}</dd></div>
          <div><dt className="text-[0.9375rem] text-muted">{t.modules}</dt><dd className="font-semibold">{extra.length ? extra.map((m) => modules[m].t).join(", ") : t.noModules}</dd></div>
          <div><dt className="text-[0.9375rem] text-muted">{t.care}</dt><dd className="font-semibold">{plan === "none" ? t.none : care[plan].name}</dd></div>
        </dl>
        <div aria-live="polite" className="mt-6 border-t border-line pt-5">
          <p className="text-[0.9375rem] text-muted">{t.total}</p>
          <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums"><span className="text-lg font-normal text-muted">{from} </span>{euro(pricing.packages[pkg] + priced, lang)}</p>
          {plan !== "none" && <p className="mt-1 font-semibold tabular-nums">+ {from} {euro(pricing.care[plan], lang)} {perMonth}</p>}
          {unpriced && <p className="mt-3 text-[0.9375rem] text-muted">{t.totalNote}</p>}
        </div>
        <Link href={`${contactHref}?${q}`} className="btn btn-primary mt-7 w-full">{t.send}<ArrowRight size={18} className="go" aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
