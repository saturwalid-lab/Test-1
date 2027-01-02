import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Header } from "./header";
import { Btn } from "./ui/primitives";
import { MARK } from "@/lib/brand-geometry";
import { href, type Lang, type RouteKey } from "@/lib/routes";
import { breadcrumbs, JsonLd } from "@/lib/seo";
import { ui } from "@/content/ui";

type Crumb = { key: RouteKey; label: string };

/** Rahmen jeder Seite: Kopf mit aktivem Menüpunkt und passendem Sprachwechsel, Inhalt, Abschluss-CTA. */
export function Page({ lang, route, children, cta = true }: { lang: Lang; route: RouteKey | null; children: ReactNode; cta?: boolean }) {
  return (
    <>
      <Header lang={lang} route={route} />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        {children}
        {cta && <FinalCta lang={lang} />}
      </main>
    </>
  );
}

export function PageHead({ lang, trail, title, lead, children, aside }: { lang: Lang; trail: Crumb[]; title: string; lead?: string; children?: ReactNode; aside?: ReactNode }) {
  const t = ui(lang);
  const full: Crumb[] = [{ key: "home", label: t.nav.home }, ...trail];
  return (
    <div className="border-b border-line">
      <JsonLd data={breadcrumbs(lang, full)} />
      <div className="wrap pt-28 pb-14 md:pt-36 md:pb-20">
        <nav aria-label={t.common.breadcrumb} className="mb-8 text-[0.9375rem] text-muted">
          <ol className="flex flex-wrap items-center gap-x-1.5">
            {full.map((c, i) => {
              const last = i === full.length - 1;
              return (
                <li key={c.key} className="flex items-center gap-1.5">
                  {last ? <span aria-current="page">{c.label}</span> : <Link href={href(lang, c.key)} className="py-1 underline-offset-4 hover:underline">{c.label}</Link>}
                  {!last && <ChevronRight size={15} aria-hidden="true" />}
                </li>
              );
            })}
          </ol>
        </nav>
        <div className={aside ? "grid items-end gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]" : ""}>
          <div>
            <h1 className="t-h1 max-w-4xl">{title}</h1>
            {lead && <p className="t-lead mt-6 max-w-2xl">{lead}</p>}
            {children}
          </div>
          {aside}
        </div>
      </div>
    </div>
  );
}

export function FinalCta({ lang }: { lang: Lang }) {
  const t = ui(lang).cta;
  return (
    <section className="on-blue relative overflow-hidden" aria-labelledby="cta-title">
      <svg viewBox="2 8 60 48" className="pointer-events-none absolute -right-[6%] -bottom-[30%] hidden h-[150%] w-auto md:block" aria-hidden="true">
        <path fill="#7690f2" d={MARK.body} />
        <path fill="#f7f8fa" d={MARK.segment} />
      </svg>
      <div className="wrap section relative">
        <h2 id="cta-title" className="t-h1 max-w-3xl">{t.title}</h2>
        <p className="t-lead mt-6 max-w-xl">{t.text}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Btn to={href(lang, "contact")} arrow>{t.primary}</Btn>
          <Btn to={href(lang, "configurator")} kind="line" className="bg-blue">{t.secondary}</Btn>
        </div>
      </div>
    </section>
  );
}
