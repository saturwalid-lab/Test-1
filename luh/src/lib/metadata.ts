import type { Metadata } from "next";
import { isProduction, siteName, siteUrl } from "./site";

interface PageMeta {
  title: string;
  description: string;
  path: string;
}

/** Einheitliche Metadaten je Seite: eindeutiger Titel, Beschreibung, Robots, Canonical. */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  return {
    title,
    description,
    ...(isProduction ? { alternates: { canonical: `${siteUrl}${path}` } } : {}),
    openGraph: {
      type: "website",
      locale: "de_DE",
      siteName,
      title,
      description,
      ...(isProduction ? { url: `${siteUrl}${path}` } : {}),
    },
  };
}
