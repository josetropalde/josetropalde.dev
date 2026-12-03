import { describe, expect, it } from "vitest";
import {
  formatPeriod,
  initials,
  listedProjects,
  load,
  localize,
  parseBrag,
  projectCategory,
  projectFamily,
  projectTitle,
  provenSkills,
  selectedWork,
  stackSplit,
  withFallbacks,
  type Links,
  type Record,
} from "./content";

const BRAG = `---
type: brag-entry
---

## Area

### <a id="multi"></a>Led the multitenant migration
- Impact: 5x revenue
- Skills: Node.js, Multitenancy (database-per-tenant), System Design
- PT: Liderei a migração multitenant
`;

describe("parseBrag", () => {
  it("reads title, impact, skills and the PT line", () => {
    const [a] = parseBrag("2026-12-02.md", BRAG);
    expect(a).toEqual({
      ref: "brag/entries/2026-12-02.md#multi",
      title: "Led the multitenant migration",
      impact: "5x revenue",
      skills: ["Node.js", "Multitenancy", "System Design"],
      pt: "Liderei a migração multitenant",
    });
  });
});

describe("localize", () => {
  it("picks the résumé PDF for the locale and falls back to the base one", () => {
    const links: Links = { site: "", github: "", linkedin: "", resume_pdf: "/cv/en/x.pdf", i18n: { pt: { resume_pdf: "/cv/pt/x.pdf" } } };
    expect(localize(links, "en").resume_pdf).toBe("/cv/en/x.pdf");
    expect(localize(links, "pt").resume_pdf).toBe("/cv/pt/x.pdf");
    expect(localize({ ...links, i18n: undefined }, "pt").resume_pdf).toBe("/cv/en/x.pdf");
    const noPdf: Links = { site: "", github: "", linkedin: "" };
    expect(localize(noPdf, "pt")).not.toHaveProperty("resume_pdf");
  });
  const obj = { title: "Engineer", org: "X", i18n: { pt: { title: "Engenheiro" } } };
  it("keeps English by default and drops i18n", () => {
    expect(localize(obj, "en")).toEqual({ title: "Engineer", org: "X" });
  });
  it("applies pt overrides", () => {
    expect(localize(obj, "pt")).toEqual({ title: "Engenheiro", org: "X" });
  });
});

describe("selectors", () => {
  it("shows shipped non-study work, deepest first", () => {
    const base = { one_liner: "", url: null, skills: [], case_study: null };
    const work = selectedWork([
      { ...base, name: "study", status: "shipped", kind: "study", depth: 1 },
      { ...base, name: "wip", status: "in-progress", depth: 1 },
      { ...base, name: "site", status: "shipped", depth: 2 },
      { ...base, name: "prod", status: "shipped", kind: "work-case-study", depth: 4 },
    ]);
    expect(work.map((a) => a.name)).toEqual(["prod", "site"]);
  });

  it("hides skills with no proof", () => {
    const groups = provenSkills({ a: [{ name: "X", proof: ["p"] }, { name: "Y", proof: [] }], b: [{ name: "Z", proof: [] }] });
    expect(groups).toEqual([{ group: "a", items: [{ name: "X", proof: ["p"] }] }]);
  });

  it("formats periods per locale", () => {
    expect(formatPeriod("2025-01", "present", "en")).toBe("Jan 2025 – present");
    expect(formatPeriod("2025-01", "present", "pt")).toMatch(/^jan\.? de 2025 – atual$/);
  });
});

describe("the real content/ folder", () => {
  it("every experience highlight resolves to a brag entry", () => {
    const { record, brag } = load();
    for (const job of record.experience) for (const h of job.highlights) expect(brag.has(h), h).toBe(true);
  });
  it("has no unresolved markers", () => {
    const { raw } = load();
    expect(JSON.stringify(raw)).not.toMatch(/\[(ask|measure|private)\b/i);
  });
  it("resolves a different résumé PDF per locale", () => {
    const { record } = load();
    const en = localize(record.links, "en").resume_pdf;
    const pt = localize(record.links, "pt").resume_pdf;
    expect(en).toBe("/cv/en/jose-tropalde.pdf");
    expect(pt).toBe("/cv/pt/jose-tropalde.pdf");
  });
  it("lists the placeholders still in use (informative, never fails)", () => {
    const { placeholdersUsed } = load();
    if (placeholdersUsed.length) {
      process.stdout.write(`\nPlaceholders still in use (lib/placeholders.ts):\n  ${placeholdersUsed.join("\n  ")}\n`);
    }
    expect(Array.isArray(placeholdersUsed)).toBe(true);
  });
});

describe("design fields", () => {
  const minimal = {
    profile: { name: "Ana Souza", headline: "", target_role: "", target_roles: [], summary: "" },
    links: { site: "https://x.dev", github: "", linkedin: "" },
    skills: {},
    experience: [],
    education: [],
    certifications: [],
    artifacts: [
      { name: "a", status: "shipped", one_liner: "", url: null, depth: 1, skills: [], case_study: null, i18n: { pt: { one_liner: "pt" } } },
    ],
  } as unknown as Record;

  it("fills missing fields from placeholders and reports them", () => {
    const { record, used } = withFallbacks(minimal);
    expect(record.books.length).toBeGreaterThan(0);
    expect(record.about.body.length).toBeGreaterThan(0);
    expect(used).toEqual(expect.arrayContaining(["about", "books", "recruiter", "contact", "artifacts.a.role"]));
    expect(record.artifacts[0]!.i18n?.pt?.one_liner).toBe("pt");
    expect(record.artifacts[0]!.i18n?.pt?.role).toMatch(/^\[/);
  });

  it("uses the record's value when it exists", () => {
    const about = { lead: "Real lead", body: [] };
    const { record, used } = withFallbacks({ ...minimal, about });
    expect(record.about).toBe(about);
    expect(used).not.toContain("about");
  });

  it("derives title, category and family", () => {
    expect(projectTitle({ name: "multitenant-migration" })).toBe("Multitenant migration");
    expect(projectTitle({ name: "x", title: "Custom" })).toBe("Custom");
    expect(projectTitle({ name: "ai-harness-engineering" })).toBe("AI harness engineering");
    expect(projectCategory({ kind: "study", lane: ["ai-engineer"] })).toBe("study");
    expect(projectCategory({ lane: ["ai-engineer"] })).toBe("ai");
    expect(projectCategory({ lane: ["full-stack-engineer", "ai-engineer"] })).toBe("fullstack");
    expect(projectFamily({ lane: ["ai-engineer"] })).toBe("blue");
    expect(projectFamily({ lane: ["ai-engineer"], color: "yellow" })).toBe("yellow");
  });

  it("lists shipped projects with featured first", () => {
    const base = { one_liner: "", url: null, skills: [], case_study: null, status: "shipped" as const };
    const out = listedProjects([
      { ...base, name: "deep", depth: 4 },
      { ...base, name: "star", depth: 1, featured: true },
      { ...base, name: "wip", depth: 9, status: "in-progress" },
    ]);
    expect(out.map((a) => a.name)).toEqual(["star", "deep"]);
  });

  it("splits the stack by the current job's proof", () => {
    const { daily, also } = stackSplit({
      skills: { a: [{ name: "TS", proof: ["now#1"] }, { name: "PHP", proof: ["old#1"] }, { name: "Go", proof: [] }] },
      experience: [{ title: "", org: "", start: "", end: "", highlights: ["now#1"] }],
    });
    expect(daily).toEqual(["TS"]);
    expect(also).toEqual(["PHP"]);
  });

  it("makes initials", () => {
    expect(initials("José Tropalde")).toBe("JT");
    expect(initials("Ana")).toBe("A");
  });
});
