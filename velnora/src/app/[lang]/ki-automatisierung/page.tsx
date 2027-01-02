import { X } from "lucide-react";
import { Ecosystem } from "@/components/home/ecosystem";
import { Page, PageHead } from "@/components/page";
import { RelatedLinks } from "@/components/related";
import { Btn, DefRows, Heading, Section } from "@/components/ui/primitives";
import { ui } from "@/content/ui";
import { metaFrom, type LangProps } from "@/lib/page";
import { href } from "@/lib/routes";

export const generateMetadata = metaFrom("ai", "ai");

export default async function Ai({ params }: LangProps) {
  const { lang } = await params;
  const u = ui(lang);
  const t = u.ai;
  return (
    <Page lang={lang} route="ai">
      <PageHead lang={lang} title={t.title} lead={t.lead} trail={[{ key: "ai", label: t.title }]}>
        <div className="mt-8 flex flex-wrap gap-3"><Btn to={href(lang, "roi")} arrow>{u.home.roi.cta}</Btn><Btn to={href(lang, "services/assistants")} kind="line">{u.common.more}</Btn></div>
      </PageHead>
      <Section labelledBy="einsatz">
        <Heading id="einsatz" title={t.fields.title} />
        <div className="mt-10"><DefRows items={t.fields.items} /></div>
      </Section>
      <Section className="on-dark" labelledBy="system">
        <Heading id="system" title={u.home.eco.title} text={u.home.eco.text} />
        <Ecosystem t={u.home.eco} />
      </Section>
      <Section labelledBy="regeln">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <Heading id="regeln" title={t.rules.title} />
            <dl className="mt-8 grid gap-8 sm:grid-cols-2">{t.rules.items.map((x) => <div key={x.t}><dt className="t-h3 font-semibold">{x.t}</dt><dd className="mt-1.5 text-muted">{x.d}</dd></div>)}</dl>
          </div>
          <div className="rounded-lg bg-sunk p-7 md:p-10">
            <h2 className="t-h2">{t.limits.title}</h2>
            <ul className="mt-6 space-y-4">{t.limits.items.map((x) => <li key={x} className="flex gap-3.5"><X size={20} className="mt-1 shrink-0" aria-hidden="true" />{x}</li>)}</ul>
          </div>
        </div>
        <RelatedLinks lang={lang} keys={["services/assistants", "services/automation", "services/consulting"]} />
      </Section>
    </Page>
  );
}
