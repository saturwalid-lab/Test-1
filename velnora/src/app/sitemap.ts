import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { projects } from "@/content/projects";
import { href, LANGS, routeKeys } from "@/lib/routes";

export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = site();
  const hidden = new Set<string>(projects.filter((p) => p.status === "concept").map((p) => `projects/${p.key}`));
  return routeKeys.filter((k) => !hidden.has(k)).flatMap((k) => {
    const languages = { de: url + href("de", k), en: url + href("en", k), "x-default": url + href("de", k) };
    return LANGS.map((l) => ({ url: url + href(l, k), alternates: { languages } }));
  });
}
