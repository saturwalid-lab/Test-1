import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Page } from "@/components/page";
import { Accordion, ArrowLink, Btn, Heading, Section } from "@/components/ui/primitives";
import { AreaVisual } from "@/components/home/area-visuals";
import { AiDemo } from "@/components/home/ai-demo";
import { Ecosystem } from "@/components/home/ecosystem";
import { HeroForms } from "@/components/home/hero-forms";
import { DraftNote, PackageCards } from "@/components/pricing-cards";
import { ProjectCard } from "@/components/project-card";
import { href, type Lang, type RouteKey } from "@/lib/routes";
import { JsonLd, organization, orgId, pageMeta } from "@/lib/seo";
import { fillPrices } from "@/lib/knowledge";
import { areas } from "@/content/services";
import { industries, industryKeys } from "@/content/industries";
import { knowledge } from "@/content/knowledge";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { site } from "@/config/site";

type Props = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = ui(lang).home;
  return pageMeta(lang, "home", t.metaTitle, t.metaDescription);
}

const problemLinks: RouteKey[] = ["services/webdesign", "services/visibility", "services/automation", "services/visibility", "services/crm", "services/care"];
// Bento: Reihenfolge und Fläche je Bereich
const bento: Record<string, string> = {
  design: "on-dark lg:col-span-7 lg:row-span-2",
  ai: "on-blue lg:col-span-5",
  automation: "bg-surface lg:col-span-5",
  visibility: "bg-surface lg:col-span-6",
  care: "bg-sunk lg:col-span-6",
};

export default async function Home({ params }: Props) {
  const { lang } = await params;
  const u = ui(lang);
  const t = u.home;
  const s = site();
  return (
    <Page lang={lang} route="home">
      <JsonLd data={{ "@graph": [organization(lang), { "@type": "WebSite", "@id": `${s.url}/#website`, url: s.url, name: "VELNORA", inLanguage: [lang], publisher: { "@id": orgId() } }] }} />

      {/* Hero */}
      <section className="relative overflow-hidden lg:min-h-[min(100svh,56rem)]">
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:left-[49%]">
          <div className="cut-left hidden h-full bg-blue lg:block" />
        </div>
        <div className="relative lg:wrap lg:grid lg:min-h-[min(100svh,56rem)] lg:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] lg:pt-[4.5rem]">
          <div className="max-lg:wrap flex flex-col justify-center pt-28 pb-12 md:pt-36 lg:py-12 lg:pr-4">
            <h1 className="t-hero max-w-[15ch]">
              {t.h1[0]} {t.h1[1]}
            </h1>
            <p className="t-lead mt-6 max-w-[33rem]">{t.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Btn to={href(lang, "contact")} arrow>{t.primary}</Btn>
              <Btn to={href(lang, "services")} kind="line">{t.secondary}</Btn>
            </div>
          </div>
          <div className="text-obsidian max-lg:bg-blue max-lg:px-5 max-lg:py-10 lg:py-10 lg:pl-[18%]">
            <div className="mx-auto h-full max-w-xl max-lg:max-w-md"><Suspense><HeroForms t={t.forms} /></Suspense></div>
          </div>
        </div>
      </section>

      {/* Arbeitsprinzipien */}
      <section aria-label={t.trustLabel} className="border-y border-line bg-surface">
        <ul className="wrap flex flex-wrap gap-x-10 gap-y-3 py-7 lg:justify-between lg:gap-x-4 lg:text-[0.9375rem]">
          {t.trust.map((x) => (
            <li key={x} className="flex items-center gap-3 font-medium"><span className="h-2.5 w-4 -skew-x-[25deg] bg-blue" aria-hidden="true" />{x}</li>
          ))}
        </ul>
      </section>

      {/* Fünf Bereiche */}
      <Section labelledBy="bereiche">
        <Heading id="bereiche" title={t.areas.title} text={t.areas.text} />
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {areas.map((a) => (
            <article key={a.key} className={`group rise relative flex flex-col overflow-hidden rounded-lg p-6 md:p-8 ${bento[a.key]} ${a.key === "design" ? "" : "gap-6 sm:flex-row"}`}>
              <div aria-hidden="true" className={a.key === "design" ? "mb-6 min-h-56 flex-1 sm:min-h-72" : "sm:order-2 sm:w-1/2"}>
                <AreaVisual area={a.key} lang={lang} />
              </div>
              <div className={a.key === "design" ? "max-w-lg" : "flex flex-col sm:w-1/2"}>
                <h3 className={a.key === "design" ? "t-h2" : "text-[1.4rem] leading-tight font-semibold tracking-tight"}>
                  <Link href={href(lang, `services/${a.main}`)} className="after:absolute after:inset-0">{a.title}</Link>
                </h3>
                <p className="mt-3 text-muted">{a.text[lang]}</p>
                <p className="link mt-auto pt-3" aria-hidden="true"><span>{u.common.more}</span><ArrowRight size={18} className="go" /></p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Problem und Ansatz */}
      <Section className="bg-surface" labelledBy="ausgangslagen">
        <Heading id="ausgangslagen" title={t.problems.title} text={t.problems.text} />
        <div className="mt-12">
          <div className="hidden grid-cols-[minmax(0,2fr)_minmax(0,3fr)_2rem] gap-10 pb-3 text-[0.9375rem] font-semibold text-muted md:grid" aria-hidden="true">
            <span>{t.problems.head[0]}</span><span>{t.problems.head[1]}</span>
          </div>
          <ul className="border-t border-line">
            {t.problems.items.map((x, i) => (
              <li key={x.p} className="group relative grid gap-2 border-b border-line py-6 transition-colors hover:bg-bg md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_2rem] md:items-baseline md:gap-10">
                <h3 className="t-h3"><Link className="after:absolute after:inset-0" href={href(lang, problemLinks[i]!)}>{x.p}</Link></h3>
                <p className="text-muted">{x.s}</p>
                <ArrowRight size={20} className="go hidden transition-transform md:block" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Ökosystem */}
      <Section className="on-dark" labelledBy="system">
        <Heading id="system" title={t.eco.title} text={t.eco.text} />
        <Suspense><Ecosystem t={t.eco} /></Suspense>
      </Section>

      {/* Projekte */}
      <Section labelledBy="projekte">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading id="projekte" title={t.projects.title} text={t.projects.text} />
          <ArrowLink to={href(lang, "projects")}>{u.common.all}</ArrowLink>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7"><ProjectCard project={projects[0]!} lang={lang} large /></div>
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <ProjectCard project={projects[1]!} lang={lang} />
            <ProjectCard project={projects[2]!} lang={lang} />
          </div>
        </div>
        <ul className="mt-12 border-t border-line">
          {projects.slice(3).map((p) => (
            <li key={p.key} className="group relative flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-b border-line py-5">
              <h3 className="t-h3"><Link href={href(lang, `projects/${p.key}`)} className="after:absolute after:inset-0">{p.name}</Link></h3>
              <span className="flex items-center gap-5 text-muted">{p.text[lang].kind}<span className="tag border border-line-strong text-ink">{u.projects.status[p.status]}</span></span>
            </li>
          ))}
        </ul>
      </Section>

      {/* KI-Demo */}
      <Section className="bg-sunk" labelledBy="ki-demo">
        <Heading id="ki-demo" title={t.demo.title} text={t.demo.text} />
        <Suspense><AiDemo t={t.demo} /></Suspense>
      </Section>

      {/* Branchen */}
      <Section labelledBy="branchen">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Heading id="branchen" title={t.industries.title} text={t.industries.text} />
            <ArrowLink to={href(lang, "industries")} className="mt-5">{u.common.all}</ArrowLink>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {industryKeys.map((k) => (
              <li key={k} className="group relative border-t border-line-strong/60 py-6">
                <h3 className="t-h3 flex items-center justify-between gap-3">
                  <Link href={href(lang, `industries/${k}`)} className="after:absolute after:inset-0">{industries[lang][k].nav}</Link>
                  <ArrowRight size={18} className="go transition-transform" aria-hidden="true" />
                </h3>
                <p className="mt-2 text-muted">{industries[lang][k].solutions[0]!.t} · {industries[lang][k].solutions[1]!.t}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Prozess */}
      <Section className="bg-surface" labelledBy="ablauf">
        <Heading id="ablauf" title={t.process.title} text={t.process.text} />
        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {t.process.steps.map((x, i) => (
            <li key={x.t} className="rise">
              <div className="flex items-center gap-4" aria-hidden="true">
                <span className={`flex h-10 w-14 -skew-x-[25deg] items-center justify-center font-semibold ${i === 5 ? "bg-blue text-obsidian" : "bg-ink text-bg"}`}><span className="skew-x-[25deg]">{i + 1}</span></span>
                <span className="h-px flex-1 bg-line-strong/50" />
              </div>
              <h3 className="t-h3 mt-5">{x.t}</h3>
              <p className="mt-2 text-muted">{x.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Preise */}
      <Section labelledBy="preise">
        <Heading id="preise" title={t.pricing.title} text={t.pricing.text} />
        <div className="mt-12"><PackageCards lang={lang} /></div>
        <div className="mt-4"><DraftNote lang={lang} /></div>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-1">
          <ArrowLink to={href(lang, "configurator")}>{t.pricing.cta}</ArrowLink>
          <ArrowLink to={href(lang, "pricing")}>{t.pricing.all}</ArrowLink>
        </div>
        <div className="mt-20 grid gap-4 md:grid-cols-2">
          {([["roi", t.roi], ["check", t.check]] as const).map(([k, x]) => (
            <div key={k} className={`rounded-lg p-7 md:p-10 ${k === "roi" ? "on-dark" : "bg-sunk"}`}>
              <h2 className="text-[1.6rem] leading-tight font-semibold tracking-tight">{x.title}</h2>
              <p className="mt-3 mb-5 text-muted">{x.text}</p>
              <ArrowLink to={href(lang, k)}>{x.cta}</ArrowLink>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-surface" labelledBy="faq">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <Heading id="faq" title={t.faq.title} />
            <ArrowLink to={href(lang, "faq")} className="mt-4">{t.faq.all}</ArrowLink>
          </div>
          <Accordion items={knowledge.filter((k) => k.home).map((k) => ({ q: k[lang].q, a: fillPrices(k[lang].a, lang) }))} />
        </div>
      </Section>
    </Page>
  );
}
