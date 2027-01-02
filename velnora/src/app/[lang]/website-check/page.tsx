import { Page, PageHead } from "@/components/page";
import { WebsiteCheck } from "@/components/tools/website-check";
import { ui } from "@/content/ui";
import { metaFrom, type LangProps } from "@/lib/page";
import { href } from "@/lib/routes";

export const generateMetadata = metaFrom("check", "check");

export default async function CheckPage({ params }: LangProps) {
  const { lang } = await params;
  const t = ui(lang).check;
  return (
    <Page lang={lang} route="check" cta={false}>
      <PageHead lang={lang} title={t.title} lead={t.lead} trail={[{ key: "check", label: t.title }]} />
      <div className="wrap py-12 md:py-20"><WebsiteCheck t={t} lang={lang} psiEnabled={Boolean(process.env.PAGESPEED_API_KEY?.trim())} contactHref={href(lang, "contact", { anliegen: "check" })} /></div>
    </Page>
  );
}
