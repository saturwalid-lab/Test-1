import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import { Page, PageHead } from "@/components/page";
import { projectImages, ProjectVisual } from "@/components/project-card";
import { ArrowLink, Btn, Section } from "@/components/ui/primitives";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import type { SlugProps } from "@/lib/page";
import { href, keyFromSlug } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";

async function load({ params }: SlugProps) {
  const { lang, slug } = await params;
  const key = keyFromSlug("projects", slug);
  const p = projects.find((x) => `projects/${x.key}` === key);
  if (!key || !p) notFound();
  return { lang, key, p, t: p.text[lang] };
}
export async function generateMetadata(props: SlugProps): Promise<Metadata> {
  const { lang, key, p, t } = await load(props);
  // Konzepte ohne ausgearbeiteten Inhalt nicht in Suchmaschinen anbieten
  return pageMeta(lang, key, `${p.name}: ${t.kind}`, t.summary, { noindex: p.status === "concept" });
}

export default async function ProjectPage(props: SlugProps) {
  const { lang, key, p, t } = await load(props);
  const u = ui(lang);
  const more = projectImages[p.key]?.slice(1) ?? [];
  return (
    <Page lang={lang} route={key}>
      <PageHead
        lang={lang}
        title={p.name}
        lead={t.summary}
        trail={[{ key: "projects", label: u.nav.projects }, { key, label: p.name }]}
        aside={<dl className="border-t border-line">{[{ t: u.projects.title, d: u.projects.status[p.status] }, ...t.facts.filter((f) => f.t !== "Status")].map((f, i) => <div key={f.t} className="flex justify-between gap-6 border-b border-line py-3"><dt className="text-muted">{i === 0 ? (lang === "de" ? "Art" : "Type") : f.t}</dt><dd className="text-right font-semibold">{f.d}</dd></div>)}</dl>}
      />
      <div className="wrap pt-10 md:pt-14">
        <p className="flex gap-3 rounded-lg bg-sunk p-5"><Info size={20} className="mt-1 shrink-0" aria-hidden="true" /><span><strong className="font-semibold">{u.projects.note}: </strong>{t.disclosure}</span></p>
        <ProjectVisual project={p} lang={lang} priority className="mt-6 aspect-[16/10] rounded-lg md:aspect-[16/8]" sizes="(min-width: 1312px) 1100px, 88vw" />
      </div>
      <Section>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          {t.sections.map((s) => (
            <div key={s.t} className="contents"><h2 className="t-h3 max-md:-mb-6 lg:text-[2rem]">{s.t}</h2><p className="t-lead md:border-l-2 md:border-blue md:pl-8">{s.d}</p></div>
          ))}
        </div>
        {more.length > 0 && (
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {more.map((img, i) => <Image key={i} src={img} alt={`${u.projects.alt} ${p.name}, ${i + 2}`} sizes="(min-width: 768px) 44vw, 92vw" className="h-auto w-full rounded-lg border border-line" />)}
          </div>
        )}
        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3"><Btn to={href(lang, "contact")} arrow>{u.projects.ask}</Btn><ArrowLink to={href(lang, "projects")}>{u.common.all}</ArrowLink></div>
      </Section>
    </Page>
  );
}
