import { Page, PageHead } from "@/components/page";
import { ArrowLink, Section } from "@/components/ui/primitives";
import { areas, offerLabel, services } from "@/content/services";
import { ui } from "@/content/ui";
import { metaFrom, type LangProps } from "@/lib/page";
import { href } from "@/lib/routes";

export const generateMetadata = metaFrom("services", "services");

export default async function Services({ params }: LangProps) {
  const { lang } = await params;
  const t = ui(lang).services;
  return (
    <Page lang={lang} route="services">
      <PageHead lang={lang} title={t.title} lead={t.lead} trail={[{ key: "services", label: t.title }]} />
      <Section>
        <div className="space-y-20">
          {areas.map((a) => (
            <section key={a.key} aria-labelledby={a.key} className="grid gap-8 border-t-2 border-ink pt-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
              <div>
                <h2 id={a.key} className="t-h2">{a.title}</h2>
                <p className="mt-4 text-muted">{a.text[lang]}</p>
                <ul className="mt-5">
                  {a.services.map((k) => <li key={k}><ArrowLink to={href(lang, `services/${k}`)}>{services[lang][k].title}</ArrowLink></li>)}
                </ul>
              </div>
              <ul className="grid content-start gap-x-8 sm:grid-cols-2">
                {a.offers.map((o) => (
                  <li key={o[0]} className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-3">
                    <span className="min-w-0 hyphens-auto">{offerLabel(o, lang)}</span>
                    {o[2] && <span className={`tag shrink-0 ${o[2] === "planned" ? "border border-dashed border-line-strong" : "bg-sunk"}`}>{t.status[o[2]]}</span>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-12 max-w-3xl text-[0.9375rem] text-muted">{t.legend}</p>
      </Section>
    </Page>
  );
}
