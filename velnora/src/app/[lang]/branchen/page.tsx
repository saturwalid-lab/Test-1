import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Page, PageHead } from "@/components/page";
import { Section } from "@/components/ui/primitives";
import { industries, industryKeys } from "@/content/industries";
import { ui } from "@/content/ui";
import { metaFrom, type LangProps } from "@/lib/page";
import { href } from "@/lib/routes";

export const generateMetadata = metaFrom("industries", "industries");

export default async function Industries({ params }: LangProps) {
  const { lang } = await params;
  const t = ui(lang).industries;
  return (
    <Page lang={lang} route="industries">
      <PageHead lang={lang} title={t.title} lead={t.lead} trail={[{ key: "industries", label: t.title }]} />
      <Section>
        <ul className="border-t border-line">
          {industryKeys.map((k) => {
            const x = industries[lang][k];
            return (
              <li key={k} className="group relative grid gap-3 border-b border-line py-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_2rem] md:gap-10">
                <h2 className="text-[1.6rem] leading-tight font-semibold tracking-tight"><Link href={href(lang, `industries/${k}`)} className="after:absolute after:inset-0">{x.title}</Link></h2>
                <p className="text-muted">{x.lead}</p>
                <ArrowRight size={22} className="go hidden transition-transform md:block" aria-hidden="true" />
              </li>
            );
          })}
        </ul>
      </Section>
    </Page>
  );
}
