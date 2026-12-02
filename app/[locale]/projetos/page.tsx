import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectsExplorer, type ExplorerItem } from "@/components/client/ProjectsExplorer";
import { Eyebrow } from "@/components/ui/Tag";
import { listedProjects, load, projectCategory, projectSlug, type ProjectCategory } from "@/lib/content";
import { isLocale, routes, t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";
import { projectCard } from "@/lib/view";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const s = t(locale).projects;
  return pageMetadata(locale, routes.projects, s.title, s.lead);
}

export default async function Projects({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const s = t(locale);
  const { record } = load();
  const projects = listedProjects(record.artifacts);

  const items: ExplorerItem[] = projects.map((a) => ({
    key: projectSlug(a),
    category: projectCategory(a),
    card: projectCard(a, locale),
  }));
  const present = new Set(items.map((i) => i.category));
  const order: ProjectCategory[] = ["ai", "fullstack", "study"];
  const filters = [
    { value: "all", label: s.categories.all },
    ...order.filter((c) => present.has(c)).map((c) => ({ value: c, label: s.categories[c] })),
  ];

  return (
    <div className="container-page flex flex-col gap-12 pb-[112px] pt-[72px]">
      <div className="flex max-w-[720px] flex-col gap-4">
        <Eyebrow>{s.projects.eyebrow}</Eyebrow>
        <h1 className="font-display text-h1 font-extrabold leading-display tracking-display">{s.projects.title}</h1>
        <p className="text-lead text-ink-soft">{s.projects.lead}</p>
      </div>
      <ProjectsExplorer
        items={items}
        filters={filters}
        labels={{
          group: s.projects.filterLabel,
          empty: s.projects.empty,
          featured: s.project.featured,
          role: s.project.role,
          stack: s.project.stack,
          cta: s.project.seeCaseStudy,
          caseStudy: s.project.caseStudy,
        }}
      />
    </div>
  );
}
