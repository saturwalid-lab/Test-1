import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Page, PageHead } from "@/components/page";
import { Section } from "@/components/ui/primitives";
import { articleKeys, articles } from "@/content/articles";
import { ui } from "@/content/ui";
import { metaFrom, type LangProps } from "@/lib/page";
import { href } from "@/lib/routes";

export const generateMetadata = metaFrom("knowledge", "knowledge");

export default async function Knowledge({ params }: LangProps) {
  const { lang } = await params;
  const u = ui(lang);
  return (
    <Page lang={lang} route="knowledge">
      <PageHead lang={lang} title={u.knowledge.title} lead={u.knowledge.lead} trail={[{ key: "knowledge", label: u.knowledge.title }]} />
      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          {articleKeys.map((k, i) => {
            const a = articles[lang][k];
            return (
              <article key={k} className={`group relative flex min-h-72 min-w-0 flex-col hyphens-auto rounded-lg p-7 md:p-9 ${["on-blue", "bg-surface", "bg-surface", "on-dark"][i]}`}>
                <h2 className="text-[1.6rem] leading-tight font-semibold tracking-tight"><Link href={href(lang, `knowledge/${k}`)} className="after:absolute after:inset-0">{a.title}</Link></h2>
                <p className="mt-4 mb-8 text-muted hyphens-none">{a.lead}</p>
                <p className="mt-auto flex items-center justify-between">{a.minutes} {u.common.minutes}<ArrowRight size={22} className="go transition-transform" aria-hidden="true" /></p>
              </article>
            );
          })}
        </div>
      </Section>
    </Page>
  );
}
