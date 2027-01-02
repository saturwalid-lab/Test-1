import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Page, PageHead } from "@/components/page";
import { RelatedLinks } from "@/components/related";
import { CheckList } from "@/components/ui/primitives";
import { ARTICLE_DATE, articles } from "@/content/articles";
import type { ArticleKey } from "@/content/types";
import { ui } from "@/content/ui";
import type { SlugProps } from "@/lib/page";
import { href, keyFromSlug } from "@/lib/routes";
import { JsonLd, orgId, pageMeta } from "@/lib/seo";
import { site } from "@/config/site";

async function load({ params }: SlugProps) {
  const { lang, slug } = await params;
  const key = keyFromSlug("knowledge", slug);
  if (!key) notFound();
  return { lang, key, a: articles[lang][key.split("/")[1] as ArticleKey] };
}
export async function generateMetadata(p: SlugProps): Promise<Metadata> {
  const { lang, key, a } = await load(p);
  return pageMeta(lang, key, a.title, a.metaDescription, { article: ARTICLE_DATE });
}

export default async function ArticlePage(p: SlugProps) {
  const { lang, key, a } = await load(p);
  const u = ui(lang);
  const date = new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(ARTICLE_DATE));
  const org = { "@type": "Organization", "@id": orgId(), name: "VELNORA" };
  return (
    <Page lang={lang} route={key}>
      <JsonLd data={{ "@type": "Article", headline: a.title, description: a.metaDescription, inLanguage: lang, datePublished: ARTICLE_DATE, dateModified: ARTICLE_DATE, author: org, publisher: org, mainEntityOfPage: site().url + href(lang, key), image: `${site().url}/og-${lang}.png` }} />
      <article>
        <PageHead lang={lang} title={a.title} lead={a.lead} trail={[{ key: "knowledge", label: u.nav.knowledge }, { key, label: a.title }]}>
          <p className="mt-6 text-[0.9375rem] text-muted">{u.knowledge.by} · {u.common.updated} <time dateTime={ARTICLE_DATE}>{date}</time> · {a.minutes} {u.common.minutes}</p>
        </PageHead>
        <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,42rem)_minmax(0,1fr)]">
          <nav aria-labelledby="toc" className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="toc" className="font-semibold">{u.knowledge.toc}</h2>
            <ol className="mt-2 text-[0.9375rem]">{a.sections.map((s, i) => <li key={s.h}><a href={`#s${i + 1}`} className="inline-block py-1.5 text-muted underline-offset-4 hover:text-ink hover:underline">{s.h}</a></li>)}</ol>
          </nav>
          <div className="space-y-12 text-[1.125rem] leading-[1.7]">
            {a.sections.map((s, i) => (
              <section key={s.h} id={`s${i + 1}`}>
                <h2 className="text-[1.6rem] leading-tight font-semibold tracking-tight">{s.h}</h2>
                {s.p.map((x) => <p key={x} className="mt-4">{x}</p>)}
                {s.list && <CheckList items={s.list} className="mt-6" />}
              </section>
            ))}
          </div>
        </div>
      </article>
      <div className="wrap pb-24"><div className="-mt-10"><RelatedLinks lang={lang} keys={a.related} /></div></div>
    </Page>
  );
}
