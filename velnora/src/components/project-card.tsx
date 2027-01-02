import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Mark } from "./brand";
import { href, type Lang } from "@/lib/routes";
import { ui } from "@/content/ui";
import type { Project, ProjectKey } from "@/content/projects";
import nord1 from "@/assets/projects/nordlicht-1.webp";
import nord2 from "@/assets/projects/nordlicht-2.webp";
import nord3 from "@/assets/projects/nordlicht-3.webp";
import wild1 from "@/assets/projects/wild-1.webp";

export const projectImages: Partial<Record<ProjectKey, StaticImageData[]>> = {
  nordlicht: [nord1, nord2, nord3],
  wild: [wild1],
};

const toneCls = { blue: "bg-blue text-obsidian", obsidian: "bg-obsidian text-porcelain", silver: "bg-silver text-obsidian" };

/** Bildfläche: echter Screenshot oder, solange keiner vorliegt, der Projektname als Typografie. */
export function ProjectVisual({ project, lang, sizes, priority, className = "" }: { project: Project; lang: Lang; sizes: string; priority?: boolean; className?: string }) {
  const img = projectImages[project.key]?.[0];
  return (
    <div className={`relative overflow-hidden ${toneCls[project.tone]} ${className}`}>
      {img ? (
        <div className="absolute inset-x-[7%] top-[11%] bottom-0 overflow-hidden rounded-t-md shadow-[0_18px_50px_rgb(16_18_22/0.3)] transition-transform duration-500 ease-out group-hover:-translate-y-2">
          <Image src={img} alt={`${ui(lang).projects.alt} ${project.name}`} fill sizes={sizes} preload={priority} className="object-cover object-top" />
        </div>
      ) : project.key === "velnora" ? (
        <Mark className="absolute top-1/2 left-1/2 h-1/2 w-auto -translate-x-1/2 -translate-y-1/2" />
      ) : (
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center px-6 text-center text-[clamp(1.75rem,4vw,3rem)] leading-none font-semibold tracking-tight">{project.name}</span>
      )}
    </div>
  );
}

export function StatusTag({ project, lang }: { project: Project; lang: Lang }) {
  return <span className="tag border border-line-strong">{ui(lang).projects.status[project.status]}</span>;
}

export function ProjectCard({ project, lang, large = false }: { project: Project; lang: Lang; large?: boolean }) {
  const t = project.text[lang];
  return (
    <article className="group relative flex h-full flex-col">
      <ProjectVisual project={project} lang={lang} className={`rounded-lg ${large ? "aspect-[4/3] lg:aspect-auto lg:min-h-[24rem] lg:flex-1" : "aspect-[16/10]"}`} sizes={large ? "(min-width: 1024px) 55vw, 92vw" : "(min-width: 768px) 42vw, 92vw"} />
      <div className="pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="t-h3">
            <Link href={href(lang, `projects/${project.key}`)} className="after:absolute after:inset-0">{project.name}</Link>
          </h3>
          <StatusTag project={project} lang={lang} />
        </div>
        <p className="mt-1.5 flex items-start justify-between gap-4 text-muted">{t.kind}<ArrowRight size={20} className="go mt-1 shrink-0 text-ink transition-transform" aria-hidden="true" /></p>
      </div>
    </article>
  );
}
