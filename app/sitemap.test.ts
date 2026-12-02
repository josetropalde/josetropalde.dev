import { describe, expect, it } from "vitest";
import { listedProjects, load, projectSlug } from "@/lib/content";
import { locales, routes } from "@/lib/i18n";
import sitemap from "./sitemap";

describe("sitemap", () => {
  const entries = sitemap();
  const { record } = load();
  const urls = new Set(entries.map((e) => e.url));

  it("lists every page in both languages", () => {
    const pages = [routes.home, routes.projects, routes.about, routes.resume, routes.contact, routes.recruiters];
    for (const l of locales) for (const p of pages) expect(urls.has(`${record.links.site}/${l}${p}`), `${l}${p}`).toBe(true);
  });

  it("lists every project and book", () => {
    for (const a of listedProjects(record.artifacts)) expect(urls.has(`${record.links.site}/pt/projetos/${projectSlug(a)}`)).toBe(true);
    for (const b of record.books) expect(urls.has(`${record.links.site}/en/leituras/${b.slug}`)).toBe(true);
  });

  it("has no duplicates and links each page to its translation", () => {
    expect(urls.size).toBe(entries.length);
    for (const e of entries) {
      const langs = e.alternates?.languages as { [lang: string]: string };
      expect(Object.keys(langs)).toEqual(["en", "pt-BR"]);
      expect([langs.en, langs["pt-BR"]]).toContain(e.url);
    }
  });

  it("uses unique project and book slugs", () => {
    const slugs = listedProjects(record.artifacts).map(projectSlug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const books = record.books.map((b) => b.slug);
    expect(new Set(books).size).toBe(books.length);
  });
});
