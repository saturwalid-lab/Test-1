import { Page, PageHead } from "@/components/page";
import { RelatedLinks } from "@/components/related";
import { RoiCalculator } from "@/components/tools/roi";
import { ui } from "@/content/ui";
import { metaFrom, type LangProps } from "@/lib/page";
import { href } from "@/lib/routes";

export const generateMetadata = metaFrom("roi", "roi");

export default async function RoiPage({ params }: LangProps) {
  const { lang } = await params;
  const t = ui(lang).roi;
  return (
    <Page lang={lang} route="roi" cta={false}>
      <PageHead lang={lang} title={t.title} lead={t.lead} trail={[{ key: "roi", label: t.title }]} />
      <div className="wrap py-12 md:py-20">
        <RoiCalculator t={t} lang={lang} contactHref={href(lang, "contact", { anliegen: "consulting" })} />
        <RelatedLinks lang={lang} keys={["knowledge/automation", "services/automation", "services/consulting"]} />
      </div>
    </Page>
  );
}
