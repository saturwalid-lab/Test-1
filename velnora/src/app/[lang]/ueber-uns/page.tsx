import { X } from "lucide-react";
import { Mark } from "@/components/brand";
import { Page, PageHead } from "@/components/page";
import { DefRows, Section } from "@/components/ui/primitives";
import { ui } from "@/content/ui";
import { metaFrom, type LangProps } from "@/lib/page";

export const generateMetadata = metaFrom("about", "about");

export default async function About({ params }: LangProps) {
  const { lang } = await params;
  const t = ui(lang).about;
  return (
    <Page lang={lang} route="about">
      <PageHead lang={lang} title={t.title} lead={t.lead} trail={[{ key: "about", label: ui(lang).nav.about }]} />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <h2 className="t-h2">{t.story.title}</h2>
          <div className="t-lead space-y-5">{t.story.p.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </Section>
      <section className="on-dark overflow-hidden">
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <Mark className="mx-auto h-44 w-auto md:h-64" />
          <div><h2 className="t-h2">{t.mark.title}</h2><p className="t-lead mt-5">{t.mark.text}</p></div>
        </div>
      </section>
      <Section>
        <h2 className="t-h2">{t.values.title}</h2>
        <div className="mt-10"><DefRows items={t.values.items} /></div>
      </Section>
      <Section className="bg-surface">
        <div className="grid gap-16 lg:grid-cols-2">
          <div><h2 className="t-h2">{t.not.title}</h2><ul className="mt-7 space-y-4">{t.not.items.map((x) => <li key={x} className="flex gap-3.5"><X size={20} className="mt-1 shrink-0" aria-hidden="true" />{x}</li>)}</ul></div>
          <div><h2 className="t-h2">{t.place.title}</h2><p className="t-lead mt-6">{t.place.text}</p></div>
        </div>
      </Section>
    </Page>
  );
}
