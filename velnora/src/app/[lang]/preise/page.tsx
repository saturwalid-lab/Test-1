import { Page, PageHead } from "@/components/page";
import { CareCards, DraftNote, PackageCards } from "@/components/pricing-cards";
import { RelatedLinks } from "@/components/related";
import { Btn, DefRows, Heading, Section } from "@/components/ui/primitives";
import { pricingText } from "@/content/pricing";
import { ui } from "@/content/ui";
import { metaFrom, type LangProps } from "@/lib/page";
import { href } from "@/lib/routes";

export const generateMetadata = metaFrom("pricing", "pricing");

export default async function Pricing({ params }: LangProps) {
  const { lang } = await params;
  const t = ui(lang).pricing;
  return (
    <Page lang={lang} route="pricing">
      <PageHead lang={lang} title={t.title} lead={t.lead} trail={[{ key: "pricing", label: ui(lang).nav.pricing }]}>
        <div className="mt-8 max-w-2xl"><DraftNote lang={lang} /></div>
      </PageHead>
      <Section labelledBy="pakete"><Heading id="pakete" title={t.packages} /><div className="mt-10"><PackageCards lang={lang} /></div></Section>
      <Section className="bg-surface" labelledBy="betreuung">
        <Heading id="betreuung" title={t.care} />
        <div className="mt-10"><CareCards lang={lang} /></div>
        <div className="mt-12"><Btn to={href(lang, "contact", { anliegen: "care" })} kind="line">{t.chooseCare}</Btn></div>
      </Section>
      <Section labelledBy="zusatz">
        <Heading id="zusatz" title={pricingText[lang].extrasTitle} />
        <div className="mt-10"><DefRows items={pricingText[lang].extras} /></div>
        <RelatedLinks lang={lang} keys={["configurator", "knowledge/cost", "faq"]} />
      </Section>
    </Page>
  );
}
