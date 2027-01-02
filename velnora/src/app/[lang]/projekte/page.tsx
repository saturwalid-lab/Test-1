import { Page, PageHead } from "@/components/page";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/ui/primitives";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { metaFrom, type LangProps } from "@/lib/page";

export const generateMetadata = metaFrom("projects", "projects");

export default async function Projects({ params }: LangProps) {
  const { lang } = await params;
  const t = ui(lang).projects;
  return (
    <Page lang={lang} route="projects">
      <PageHead lang={lang} title={t.title} lead={t.lead} trail={[{ key: "projects", label: t.title }]} />
      <Section>
        <h2 className="sr-only">{t.title}</h2>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((p) => <ProjectCard key={p.key} project={p} lang={lang} />)}
        </div>
        <p className="mt-16 max-w-3xl text-muted">{ui(lang).home.projects.text}</p>
      </Section>
    </Page>
  );
}
