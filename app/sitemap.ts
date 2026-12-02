import type { MetadataRoute } from "next";
import { listedProjects, load, projectSlug } from "@/lib/content";
import { locales, routes } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const { record } = load();
  const paths = [
    routes.home,
    routes.projects,
    routes.about,
    routes.resume,
    routes.contact,
    routes.recruiters,
    ...listedProjects(record.artifacts).map((a) => `${routes.projects}/${projectSlug(a)}`),
    ...record.books.map((b) => `${routes.readings}/${b.slug}`),
  ];
  return locales.flatMap((l) =>
    paths.map((p) => ({
      url: `${record.links.site}/${l}${p}`,
      alternates: { languages: { en: `${record.links.site}/en${p}`, "pt-BR": `${record.links.site}/pt${p}` } },
    })),
  );
}
