import { Info } from "lucide-react";
import { Btn, CheckList } from "./ui/primitives";
import { euro, pricing, type CareId, type PackageId } from "@/config/pricing";
import { pricingText } from "@/content/pricing";
import { href, type Lang } from "@/lib/routes";
import { ui } from "@/content/ui";

export function DraftNote({ lang }: { lang: Lang }) {
  if (pricing.approved) return null;
  const t = pricingText[lang];
  return (
    <p className="flex gap-3 rounded-lg bg-sunk px-4 py-3.5 text-[0.9375rem]">
      <Info size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{t.draft} {t.tax}</span>
    </p>
  );
}

export function PackageCards({ lang }: { lang: Lang }) {
  const t = pricingText[lang];
  const u = ui(lang);
  return (
    <div className="grid overflow-hidden rounded-lg border border-line-strong/60 lg:grid-cols-3">
      {(Object.keys(pricing.packages) as PackageId[]).map((id, i) => (
        <div key={id} className={`flex flex-col border-line-strong/60 p-6 max-lg:not-first:border-t md:p-8 lg:not-first:border-l ${i === 1 ? "on-blue" : "bg-surface"}`}>
          <h3 className="t-h3">{t.packages[id].name}</h3>
          <p className="mt-1 min-h-12 text-[0.9375rem] leading-6 text-muted">{t.packages[id].for}</p>
          <p className="mt-5"><span className="mr-1.5 text-muted">{t.from}</span><span className="text-[2.5rem] leading-none font-semibold tracking-tight tabular-nums">{euro(pricing.packages[id], lang)}</span></p>
          <CheckList items={t.packages[id].items} className="mt-7 mb-8" />
          <Btn to={href(lang, "configurator", { paket: id })} kind={i === 1 ? "primary" : "line"} className="mt-auto">{u.pricing.choose}</Btn>
        </div>
      ))}
    </div>
  );
}

export function CareCards({ lang }: { lang: Lang }) {
  const t = pricingText[lang];
  return (
    <div className="grid gap-10 md:grid-cols-3 md:gap-8">
      {(Object.keys(pricing.care) as CareId[]).map((id) => (
        <div key={id} className="border-t-2 border-ink pt-5">
          <h3 className="t-h3">{t.care[id].name}</h3>
          <p className="mt-1 text-[0.9375rem] text-muted">{t.care[id].for}</p>
          <p className="mt-4 mb-6"><span className="mr-1.5 text-muted">{t.from}</span><span className="text-3xl font-semibold tracking-tight tabular-nums">{euro(pricing.care[id], lang)}</span> <span className="text-muted">{t.perMonth}</span></p>
          <CheckList items={t.care[id].items} />
        </div>
      ))}
    </div>
  );
}
