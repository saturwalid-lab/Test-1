import type { Metadata } from "next";
import { pageMeta } from "./seo";
import type { Lang, RouteKey } from "./routes";
import { ui, type UI } from "@/content/ui";

export type LangProps = { params: Promise<{ lang: Lang }> };
export type SlugProps = { params: Promise<{ lang: Lang; slug: string }> };
type Titled = { [K in keyof UI]: UI[K] extends { title: string; metaDescription: string } ? K : never }[keyof UI];

/** Metadaten für Seiten, deren Titel und Beschreibung im Wörterbuch stehen. */
export const metaFrom = (key: RouteKey, section: Titled) => async ({ params }: LangProps): Promise<Metadata> => {
  const { lang } = await params;
  const t = ui(lang)[section];
  return pageMeta(lang, key, t.title, t.metaDescription);
};
