import { describe, expect, it } from "vitest";
import type { Artifact, Book } from "./content";
import { bookView, projectCard, readBooks } from "./view";

const artifact: Artifact = {
  name: "ai-harness",
  status: "shipped",
  one_liner: "Evaluates LLM agents",
  url: null,
  depth: 3,
  lane: ["ai-engineer"],
  skills: ["Python", "TypeScript", "Postgres", "Docker", "Redis"],
  case_study: null,
  year: "2026",
  role: "Lead",
  i18n: { pt: { one_liner: "Avalia agentes de LLM", role: "Líder" } },
};

const book = (slug: string, status: Book["status"], read_at?: string): Book => ({
  slug,
  title: slug,
  author: "A",
  status,
  color: "green",
  read_at,
});

describe("projectCard", () => {
  it("links to the case study and derives title, category and family", () => {
    const c = projectCard(artifact, "en");
    expect(c.href).toBe("/en/projetos/ai-harness");
    expect(c.title).toBe("AI harness");
    expect(c.category).toBe("AI");
    expect(c.tone).toBe("blue");
  });

  it("shows the year by default and the main tech when asked", () => {
    expect(projectCard(artifact, "en").tags).toEqual(["2026"]);
    expect(projectCard(artifact, "en", { mainTech: true }).tags).toEqual(["Python"]);
    expect(projectCard({ ...artifact, year: undefined }, "en").tags).toEqual([]);
  });

  it("caps the stack at four technologies", () => {
    expect(projectCard(artifact, "en").stack).toBe("Python, TypeScript, Postgres, Docker");
  });

  it("uses the Portuguese overrides", () => {
    const c = projectCard(artifact, "pt");
    expect(c.href).toBe("/pt/projetos/ai-harness");
    expect(c.summary).toBe("Avalia agentes de LLM");
    expect(c.role).toBe("Líder");
  });
});

describe("books", () => {
  it("adds the link and a readable date", () => {
    const v = bookView(book("deep-work", "read", "2026-03"), "en");
    expect(v.href).toBe("/en/leituras/deep-work");
    expect(v.readAtLabel).toMatch(/2026/);
    expect(bookView(book("x", "queue"), "pt").readAtLabel).toBeUndefined();
  });

  it("lists only read books, most recent first", () => {
    const out = readBooks([book("old", "read", "2025-01"), book("now", "reading"), book("new", "read", "2026-05"), book("q", "queue")]);
    expect(out.map((b) => b.slug)).toEqual(["new", "old"]);
  });
});
