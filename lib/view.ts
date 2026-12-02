import type { ProjectCardData } from "@/components/cards/ProjectCard";
import {
  formatMonth,
  localize,
  projectCategory,
  projectFamily,
  projectSlug,
  projectTitle,
  type Artifact,
  type Book,
} from "./content";
import { href, routes, t, type Locale } from "./i18n";

export function projectCard(raw: Artifact, locale: Locale, opts: { mainTech?: boolean } = {}): ProjectCardData {
  const a = localize(raw, locale);
  const s = t(locale);
  return {
    href: href(locale, `${routes.projects}/${projectSlug(raw)}`),
    title: projectTitle(a),
    summary: a.one_liner,
    tone: projectFamily(raw),
    category: s.categories[projectCategory(raw)],
    tags: [opts.mainTech ? a.skills[0] : a.year].filter((x): x is string => !!x),
    role: a.role,
    stack: a.skills.slice(0, 4).join(", "),
  };
}

export type BookView = Omit<Book, "i18n"> & { href: string; readAtLabel?: string };

export function bookView(raw: Book, locale: Locale): BookView {
  const b = localize(raw, locale);
  return {
    ...b,
    href: href(locale, `${routes.readings}/${raw.slug}`),
    readAtLabel: b.read_at ? formatMonth(b.read_at, locale) : undefined,
  };
}

export function readBooks(books: Book[]): Book[] {
  return books.filter((b) => b.status === "read").sort((a, b) => (b.read_at ?? "").localeCompare(a.read_at ?? ""));
}
