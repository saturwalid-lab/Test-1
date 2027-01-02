import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articles } from "@/content/articles";
import { industries } from "@/content/industries";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import type { ArticleKey, IndustryKey, ServiceKey } from "@/content/types";
import { ui } from "@/content/ui";
import { href, type Lang, type RouteKey } from "@/lib/routes";

/** Lesbarer Name zu jedem Routenschlüssel. */
export function routeLabel(lang: Lang, key: RouteKey): string {
  const [area, id] = key.split("/");
  if (!id) return ui(lang).nav[key as keyof ReturnType<typeof ui>["nav"]];
  if (area === "services") return services[lang][id as ServiceKey].title;
  if (area === "industries") return industries[lang][id as IndustryKey].title;
  if (area === "knowledge") return articles[lang][id as ArticleKey].title;
  return projects.find((p) => p.key === id)!.name;
}

export function RelatedLinks({ lang, keys }: { lang: Lang; keys: RouteKey[] }) {
  return (
    <nav aria-labelledby="passend" className="mt-20">
      <h2 id="passend" className="t-h3">{ui(lang).common.related}</h2>
      <ul className="mt-4 grid gap-x-8 border-t border-line md:grid-cols-3">
        {keys.map((k) => (
          <li key={k} className="max-md:border-b max-md:border-line">
            <Link href={href(lang, k)} className="group flex min-h-16 items-center justify-between gap-4 py-4 font-semibold">{routeLabel(lang, k)}<ArrowRight size={18} className="go shrink-0 transition-transform" aria-hidden="true" /></Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
