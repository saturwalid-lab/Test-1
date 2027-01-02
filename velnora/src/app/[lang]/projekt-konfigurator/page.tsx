import { Page, PageHead } from "@/components/page";
import { DraftNote } from "@/components/pricing-cards";
import { Configurator } from "@/components/tools/configurator";
import { Section } from "@/components/ui/primitives";
import { pricing, type PackageId } from "@/config/pricing";
import { pricingText } from "@/content/pricing";
import { ui } from "@/content/ui";
import { metaFrom, type LangProps } from "@/lib/page";
import { href } from "@/lib/routes";

export const generateMetadata = metaFrom("configurator", "configurator");

export default async function ConfiguratorPage({ params, searchParams }: LangProps & { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { lang } = await params;
  const { paket } = await searchParams;
  const t = ui(lang).configurator;
  const p = pricingText[lang];
  const initial = typeof paket === "string" && Object.hasOwn(pricing.packages, paket) ? (paket as PackageId) : "business";
  return (
    <Page lang={lang} route="configurator" cta={false}>
      <PageHead lang={lang} title={t.title} lead={t.lead} trail={[{ key: "configurator", label: t.title }]} />
      <Section>
        <Configurator key={initial} t={t} lang={lang} initial={initial} contactHref={href(lang, "contact")} from={p.from} perMonth={p.perMonth} packages={p.packages} care={p.care} modules={p.modules} />
        <div className="mt-14"><DraftNote lang={lang} /></div>
      </Section>
    </Page>
  );
}
