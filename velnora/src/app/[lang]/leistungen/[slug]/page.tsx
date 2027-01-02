import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { X } from "lucide-react";
import { Page, PageHead } from "@/components/page";
import { RelatedLinks } from "@/components/related";
import { Btn, Section } from "@/components/ui/primitives";
import { services } from "@/content/services";
import type { ServiceKey } from "@/content/types";
import { ui } from "@/content/ui";
import type { SlugProps } from "@/lib/page";
import { href, keyFromSlug } from "@/lib/routes";
import { JsonLd, orgId, pageMeta } from "@/lib/seo";

async function load({ params }: SlugProps) {
  const { lang, slug } = await params;
  const key = keyFromSlug("services", slug);
  if (!key) notFound();
  const id = key.split("/")[1] as ServiceKey;
  return { lang, key, id, s: services[lang][id] };
}

export async function generateMetadata(p: SlugProps): Promise<Metadata> {
  const { lang, key, s } = await load(p);
  return pageMeta(lang, key, s.title, s.metaDescription);
}

export default async function ServicePage(p: SlugProps) {
  const { lang, key, id, s } = await load(p);
  const u = ui(lang);
  const t = u.services;
  const ask = href(lang, "contact", { anliegen: id === "crm" ? "automation" : id });
  return (
    <Page lang={lang} route={key}>
      <JsonLd data={{ "@type": "Service", name: s.title, description: s.metaDescription, serviceType: s.title, provider: { "@type": "Organization", "@id": orgId(), name: "VELNORA" }, areaServed: "DE" }} />
      <PageHead lang={lang} title={s.title} lead={s.lead} trail={[{ key: "services", label: u.nav.services }, { key, label: s.nav }]}>
        <div className="mt-8"><Btn to={ask} arrow>{t.ask}</Btn></div>
      </PageHead>

      <Section labelledBy="problem">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="font-semibold text-muted">{t.problem}</p>
            <h2 id="problem" className="t-h2 mt-2">{s.problem.title}</h2>
            <p className="mt-5 text-muted">{s.problem.text}</p>
          </div>
          <ul className="self-end border-t border-line">
            {s.problem.points.map((x) => <li key={x} className="flex gap-4 border-b border-line py-4"><X size={20} className="mt-1 shrink-0 text-muted" aria-hidden="true" />{x}</li>)}
          </ul>
        </div>
      </Section>

      <Section className="bg-surface" labelledBy="loesung">
        <p className="font-semibold text-muted">{t.solution}</p>
        <h2 id="loesung" className="t-h2 mt-2 max-w-3xl">{s.solution.title}</h2>
        <p className="t-lead mt-5 max-w-3xl">{s.solution.text}</p>
        <div className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {s.solution.items.map((x) => (
            <div key={x.t} className="flex gap-5">
              <span className="mt-2 h-3.5 w-6 shrink-0 -skew-x-[25deg] bg-blue" aria-hidden="true" />
              <div><h3 className="t-h3">{x.t}</h3><p className="mt-1.5 text-muted">{x.d}</p></div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="on-dark" labelledBy="ablauf">
        <h2 id="ablauf" className="t-h2">{t.how}</h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {s.how.map((x, i) => (
            <li key={x.t} className="border-t-2 border-blue pt-5"><span className="text-muted">{i + 1}</span><h3 className="t-h3 mt-1">{x.t}</h3><p className="mt-2 text-muted">{x.d}</p></li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="nutzen">
        <h2 id="nutzen" className="t-h2">{t.benefits}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {s.benefits.map((x) => <div key={x.t}><h3 className="t-h3">{x.t}</h3><p className="mt-2 text-muted">{x.d}</p></div>)}
        </div>
        <div className="mt-20 grid gap-4 lg:grid-cols-3">
          {[[t.collaboration, s.collaboration], [t.costs, s.costs]].map(([a, b]) => (
            <div key={a} className="rounded-lg bg-sunk p-6 md:p-8"><h2 className="t-h3">{a}</h2><p className="mt-3 text-muted">{b}</p>{a === t.costs && <p className="mt-3"><Link className="prose-link font-semibold" href={href(lang, "pricing")}>{u.nav.pricing}</Link></p>}</div>
          ))}
          <div className="on-blue rounded-lg p-6 md:p-8"><h2 className="t-h3">{t.next}</h2><p className="mt-3 mb-6">{s.next}</p><Btn to={ask}>{t.ask}</Btn></div>
        </div>
        <RelatedLinks lang={lang} keys={s.related} />
      </Section>
    </Page>
  );
}
