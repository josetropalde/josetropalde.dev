import { describe, expect, it } from "vitest";
import type { Artifact, Book } from "./content";
import { bookView, otherBooks, projectCard, readBooks, shelfBooks } from "./view";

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

  it("prefers main_tech over the first skill as the main tech tag", () => {
    expect(projectCard({ ...artifact, main_tech: "Node.js" }, "en", { mainTech: true }).tags).toEqual(["Node.js"]);
    expect(projectCard({ ...artifact, main_tech: "Node.js" }, "en").tags).toEqual(["2026"]);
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

  it("puts every reading book on the shelf and leaves the queue and read list empty when there are none", () => {
    const shelf = shelfBooks([book("a", "reading"), book("b", "reading"), book("c", "reading")]);
    expect(shelf.reading.map((b) => b.slug)).toEqual(["a", "b", "c"]);
    expect(shelf.next).toBeUndefined();
    expect(shelf.read).toEqual([]);
  });

  it("finds the next book and caps the read list", () => {
    const shelf = shelfBooks([book("r1", "read", "2026-01"), book("q", "queue"), book("r2", "read", "2026-02"), book("now", "reading")], 1);
    expect(shelf.next?.slug).toBe("q");
    expect(shelf.read.map((b) => b.slug)).toEqual(["r2"]);
  });

  it("suggests other reads even when every book is being read", () => {
    const books = ["a", "b", "c", "d", "e"].map((s) => book(s, "reading"));
    expect(otherBooks(books, "b").map((b) => b.slug)).toEqual(["a", "c", "d"]);
    expect(otherBooks([book("x", "reading"), book("old", "read", "2025-01"), book("new", "read", "2026-01")], "x").map((b) => b.slug)).toEqual(["new", "old"]);
  });
});
