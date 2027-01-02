import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Page, PageHead } from "@/components/page";
import { RelatedLinks } from "@/components/related";
import { Btn, Section } from "@/components/ui/primitives";
import { industries } from "@/content/industries";
import type { IndustryKey } from "@/content/types";
import { ui } from "@/content/ui";
import type { SlugProps } from "@/lib/page";
import { href, keyFromSlug, type RouteKey } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";

async function load({ params }: SlugProps) {
  const { lang, slug } = await params;
  const key = keyFromSlug("industries", slug);
  if (!key) notFound();
  return { lang, key, x: industries[lang][key.split("/")[1] as IndustryKey] };
}
export async function generateMetadata(p: SlugProps): Promise<Metadata> {
  const { lang, key, x } = await load(p);
  return pageMeta(lang, key, x.title, x.metaDescription);
}

export default async function IndustryPage(p: SlugProps) {
  const { lang, key, x } = await load(p);
  const u = ui(lang);
  return (
    <Page lang={lang} route={key}>
      <PageHead lang={lang} title={x.title} lead={x.lead} trail={[{ key: "industries", label: u.nav.industries }, { key, label: x.nav }]}>
        <div className="mt-8"><Btn to={href(lang, "contact")} arrow>{u.cta.primary}</Btn></div>
      </PageHead>
      <Section>
        <div className="grid gap-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <h2 className="t-h2">{u.industries.challenges}</h2>
            <ul className="mt-6 border-t border-line">{x.challenges.map((c) => <li key={c} className="border-b border-line py-4">{c}</li>)}</ul>
          </div>
          <div>
            <h2 className="t-h2">{u.industries.solutions}</h2>
            <div className="mt-6 space-y-8">
              {x.solutions.map((s) => (
                <div key={s.t} className="flex gap-5"><span className="mt-2 h-3.5 w-6 shrink-0 -skew-x-[25deg] bg-blue" aria-hidden="true" /><div><h3 className="t-h3">{s.t}</h3><p className="mt-1.5 text-muted">{s.d}</p></div></div>
              ))}
            </div>
          </div>
        </div>
      </Section>
      <Section className="on-dark" labelledBy="beispiel">
        <p className="text-muted">{u.common.example}</p>
        <h2 id="beispiel" className="t-h2 mt-1">{x.example.title}</h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-lg bg-line md:grid-cols-4">
          {x.example.steps.map((s, i) => (
            <li key={s} className="bg-surface p-6 md:min-h-44"><span aria-hidden="true" className={`mb-5 block h-4 w-7 -skew-x-[25deg] ${i === 3 ? "bg-blue" : "bg-silver"}`} /><span className="text-lg leading-snug">{s}</span></li>
          ))}
        </ol>
      </Section>
      <Section>
        <div className="-mt-20"><RelatedLinks lang={lang} keys={x.services.map((s) => `services/${s}` as RouteKey)} /></div>
      </Section>
    </Page>
  );
}
