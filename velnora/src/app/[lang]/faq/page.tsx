import { Page, PageHead } from "@/components/page";
import { routeLabel } from "@/components/related";
import { Accordion, ArrowLink } from "@/components/ui/primitives";
import { knowledge } from "@/content/knowledge";
import { ui } from "@/content/ui";
import { fillPrices } from "@/lib/knowledge";
import { metaFrom, type LangProps } from "@/lib/page";
import { href } from "@/lib/routes";
import { JsonLd } from "@/lib/seo";

export const generateMetadata = metaFrom("faq", "faq");

export default async function Faq({ params }: LangProps) {
  const { lang } = await params;
  const t = ui(lang).faq;
  const items = knowledge.filter((k) => k.faq).map((k) => ({ ...k[lang], a: fillPrices(k[lang].a, lang), link: k.link }));
  return (
    <Page lang={lang} route="faq">
      <JsonLd data={{ "@type": "FAQPage", inLanguage: lang, mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) }} />
      <PageHead lang={lang} title={t.title} lead={t.lead} trail={[{ key: "faq", label: "FAQ" }]} />
      <div className="wrap py-14 md:py-20">
        <h2 className="sr-only">{t.title}</h2>
        <div className="max-w-4xl"><Accordion items={items.map((i) => ({ q: i.q, a: i.a, link: i.link && <ArrowLink to={href(lang, i.link)}>{routeLabel(lang, i.link)}</ArrowLink> }))} /></div>
      </div>
    </Page>
  );
}
