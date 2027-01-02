import "server-only";
import type { Metadata } from "next";
import { href, type Lang, type RouteKey } from "./routes";
import { site } from "@/config/site";

/** Titel, Beschreibung, Canonical, hreflang und Social-Vorschau für jede Seite. */
export function pageMeta(lang: Lang, key: RouteKey, title: string, description: string, opts: { noindex?: boolean; article?: string } = {}): Metadata {
  const s = site();
  const abs = (l: Lang) => s.url + href(l, key);
  const full = key === "home" ? `VELNORA – ${title}` : `${title} | VELNORA`;
  return {
    title: full,
    description,
    alternates: { canonical: abs(lang), languages: { de: abs("de"), en: abs("en"), "x-default": abs("de") } },
    robots: s.indexable && !opts.noindex ? { index: true, follow: true } : { index: false, follow: !!s.indexable },
    openGraph: {
      title: full,
      description,
      url: abs(lang),
      siteName: "VELNORA",
      locale: lang === "de" ? "de_DE" : "en_GB",
      alternateLocale: lang === "de" ? "en_GB" : "de_DE",
      type: opts.article ? "article" : "website",
      ...(opts.article ? { publishedTime: opts.article } : {}),
      images: [{ url: `${s.url}/og-${lang}.png`, width: 1200, height: 630, alt: lang === "de" ? "VELNORA – Digital. Intelligent. Weitergedacht." : "VELNORA – Design. Intelligence. Growth." }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export const orgId = () => `${site().url}/#organization`;

/** Nur belegbare Angaben. ProfessionalService (LocalBusiness) erst mit vollständiger Anschrift. */
export function organization(lang: Lang) {
  const s = site();
  const full = Boolean(s.street && s.zip);
  return {
    "@type": full ? ["Organization", "ProfessionalService"] : "Organization",
    "@id": orgId(),
    name: "VELNORA",
    alternateName: "VELNORA Digital Technologies",
    ...(s.legalName ? { legalName: s.legalName } : {}),
    url: s.url + href(lang, "home"),
    logo: `${s.url}/icon-512.png`,
    image: `${s.url}/og-${lang}.png`,
    slogan: lang === "de" ? "Digital. Intelligent. Weitergedacht." : "Design. Intelligence. Growth.",
    description: lang === "de" ? "Webdesign, künstliche Intelligenz und Automatisierung für kleine und mittlere Unternehmen." : "Web design, artificial intelligence and automation for small and medium-sized businesses.",
    address: {
      "@type": "PostalAddress",
      ...(full ? { streetAddress: s.street, postalCode: s.zip } : {}),
      addressLocality: "Hannover",
      addressRegion: "Niedersachsen",
      addressCountry: "DE",
    },
    areaServed: ["Hannover", "Region Hannover", "Deutschland"],
    knowsLanguage: ["de", "en"],
    ...(s.email ? { email: s.email } : {}),
    ...(s.phone ? { telephone: s.phone } : {}),
    ...(s.social.length ? { sameAs: s.social.map((x) => x.url) } : {}),
  };
}

export function breadcrumbs(lang: Lang, trail: { key: RouteKey; label: string }[]) {
  const s = site();
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.label, item: s.url + href(lang, t.key) })),
  };
}
