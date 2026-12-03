import fs from "node:fs";
import path from "node:path";
import type { Family } from "./family";
import type { Locale } from "./i18n";
import { placeholders } from "./placeholders";

const CONTENT = path.join(process.cwd(), "content");

type I18n<T> = { i18n?: { pt?: Partial<T> } };

export type TargetRole = {
  role: string;
  level: string;
  priority: number;
  slug: string;
};
export type Profile = {
  name: string;
  headline: string;
  target_role: string;
  target_roles: TargetRole[];
  years_experience?: string;
  summary: string;
  location?: string;
  work_preference?: string;
  availability?: string;
  languages?: { name: string; level: string }[];
} & I18n<{
  headline: string;
  summary: string;
  location: string;
  work_preference: string;
  availability: string;
  languages: { name: string; level: string }[];
  role_labels: string[];
}>;

export type Skill = { name: string; proof: string[] };
export type Job = {
  title: string;
  org: string;
  location?: string;
  start: string;
  end: string;
  highlights: string[];
} & I18n<{ title: string }>;

export type Block = { type: "h2" | "p" | "quote" | "figure"; text: string };

export type ProjectCategory = "ai" | "fullstack" | "study";

export type Artifact = {
  name: string;
  status: "shipped" | "in-progress" | "planned";
  kind?: "work-case-study" | "study";
  one_liner: string;
  url: string | null;
  repo?: string | null;
  depth: number;
  lane?: string[];
  skills: string[];
  main_tech?: string;
  case_study: string | null;
  slug?: string;
  title?: string;
  category?: ProjectCategory;
  featured?: boolean;
  color?: Family;
  year?: string;
  role?: string;
  period?: string;
  body?: Block[];
} & I18n<{
  one_liner: string;
  title: string;
  year: string;
  role: string;
  period: string;
  body: Block[];
}>;

export type BookStatus = "reading" | "read" | "queue";
export type Verdict = "recommend" | "worth" | "not-for-me";
export type Book = {
  slug: string;
  title: string;
  author: string;
  status: BookStatus;
  color: Family;
  cover_url?: string;
  page?: number;
  pages?: number;
  read_at?: string;
  verdict?: Verdict;
  note?: string;
  verdict_line?: string;
  reading_minutes?: number;
  body?: Block[];
} & I18n<{
  title: string;
  author: string;
  note: string;
  verdict_line: string;
  body: Block[];
}>;

export type About = { lead: string; body: Block[] } & I18n<{
  lead: string;
  body: Block[];
}>;

export type Recruiter = {
  hiring: string;
  highlights: { title: string; text: string }[];
  daily_stack?: string[];
  also_stack?: string[];
} & I18n<{ hiring: string; highlights: { title: string; text: string }[] }>;

export type ContactInfo = { timezone: string } & I18n<{ timezone: string }>;

export type Links = {
  site: string;
  github: string;
  linkedin: string;
  email?: string;
  phone?: string;
  resume_pdf?: string;
} & I18n<{ resume_pdf: string }>;

export type Record = {
  profile: Profile;
  links: Links;
  skills: { [group: string]: Skill[] };
  experience: Job[];
  education: ({
    degree: string;
    school: string;
    start: string;
    end: string;
  } & I18n<{ degree: string }>)[];
  certifications: { name: string; issuer: string }[];
  artifacts: Artifact[];
  about?: About;
  books?: Book[];
  recruiter?: Recruiter;
  contact?: ContactInfo;
};

export type SiteRecord = Omit<
  Record,
  "about" | "books" | "recruiter" | "contact"
> & {
  about: About;
  books: Book[];
  recruiter: Recruiter;
  contact: ContactInfo;
};

export type Accomplishment = {
  ref: string;
  title: string;
  pt?: string;
  impact?: string;
  skills: string[];
};

export function localize<T extends { i18n?: { pt?: object } }>(
  obj: T,
  locale: Locale,
): Omit<T, "i18n"> {
  const { i18n, ...base } = obj;
  if (locale === "pt" && i18n?.pt)
    return { ...base, ...i18n.pt } as Omit<T, "i18n">;
  return base;
}

export function parseBrag(file: string, text: string): Accomplishment[] {
  const out: Accomplishment[] = [];
  let cur: Accomplishment | null = null;
  for (const line of text.split(/\r?\n/)) {
    const h = line.match(/^###\s*<a id="([^"]+)"><\/a>(.+)$/);
    if (h) {
      cur = {
        ref: `brag/entries/${file}#${h[1]}`,
        title: h[2]!.trim(),
        skills: [],
      };
      out.push(cur);
      continue;
    }
    if (!cur) continue;
    const f = line.match(/^-\s*(Impact|Skills|PT):\s*(.+)$/);
    if (!f) continue;
    const [, key, value] = f as unknown as [string, string, string];
    if (key === "Impact") cur.impact = value.trim();
    if (key === "PT") cur.pt = value.trim();
    if (key === "Skills")
      cur.skills = value
        .split(",")
        .map((s) => s.replace(/\(.*?\)/g, "").trim())
        .filter(Boolean);
  }
  return out;
}

function mergeI18n<T extends { i18n?: { pt?: object } }>(
  base: T,
  fallback: { i18n?: { pt?: object } },
): T["i18n"] {
  if (!base.i18n?.pt && !fallback.i18n?.pt) return undefined;
  return { pt: { ...fallback.i18n?.pt, ...base.i18n?.pt } } as T["i18n"];
}

export function withFallbacks(record: Record): {
  record: SiteRecord;
  used: string[];
} {
  const used: string[] = [];
  const pick = <T>(key: string, value: T | undefined, fallback: T): T => {
    if (value !== undefined) return value;
    used.push(key);
    return fallback;
  };

  const artifacts = record.artifacts.map((a) => {
    const ph = placeholders.project;
    const out: Artifact = { ...a };
    for (const key of ["year", "role", "period", "body"] as const) {
      if (a[key] === undefined) {
        used.push(`artifacts.${a.name}.${key}`);
        (out as { [k: string]: unknown })[key] = ph[key];
      }
    }
    out.i18n = mergeI18n(a, ph);
    return out;
  });

  const recruiter: Recruiter = record.recruiter
    ? {
        ...placeholders.recruiter,
        ...record.recruiter,
        i18n: mergeI18n(record.recruiter, placeholders.recruiter),
      }
    : pick("recruiter", undefined, placeholders.recruiter);

  return {
    record: {
      ...record,
      artifacts,
      about: pick("about", record.about, placeholders.about),
      books: pick("books", record.books, placeholders.books),
      recruiter,
      contact: pick("contact", record.contact, placeholders.contact),
    },
    used,
  };
}

let cache: {
  raw: Record;
  record: SiteRecord;
  brag: Map<string, Accomplishment>;
  placeholdersUsed: string[];
  updated: string;
} | null = null;

export function load() {
  if (cache) return cache;
  const raw = JSON.parse(
    fs.readFileSync(path.join(CONTENT, "portfolio.json"), "utf8"),
  ) as Record;
  const brag = new Map<string, Accomplishment>();
  const dir = path.join(CONTENT, "brag", "entries");
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort();
  for (const file of files) {
    for (const a of parseBrag(
      file,
      fs.readFileSync(path.join(dir, file), "utf8"),
    ))
      brag.set(a.ref, a);
  }
  const { record, used } = withFallbacks(raw);
  const updated = (files.at(-1) ?? "").slice(0, 7);
  cache = { raw, record, brag, placeholdersUsed: used, updated };
  return cache;
}

export function selectedWork(artifacts: Artifact[]): Artifact[] {
  return artifacts
    .filter((a) => a.status === "shipped" && a.kind !== "study")
    .sort((a, b) => b.depth - a.depth);
}

export function listedProjects(artifacts: Artifact[]): Artifact[] {
  return artifacts
    .filter((a) => a.status === "shipped")
    .sort(
      (a, b) =>
        Number(!!b.featured) - Number(!!a.featured) || b.depth - a.depth,
    );
}

export function provenSkills(
  skills: Record["skills"],
): { group: string; items: Skill[] }[] {
  return Object.entries(skills)
    .map(([group, items]) => ({
      group,
      items: items.filter((s) => s.proof.length > 0),
    }))
    .filter((g) => g.items.length > 0);
}

export function stackSplit(
  record: Pick<Record, "skills" | "experience"> & { recruiter?: Recruiter },
) {
  const all = provenSkills(record.skills).flatMap((g) => g.items);
  const current = new Set(record.experience[0]?.highlights ?? []);
  const daily =
    record.recruiter?.daily_stack ??
    all.filter((s) => s.proof.some((p) => current.has(p))).map((s) => s.name);
  const also =
    record.recruiter?.also_stack ??
    all.map((s) => s.name).filter((n) => !daily.includes(n));
  return { daily, also };
}

export function projectSlug(a: Pick<Artifact, "name" | "slug">): string {
  return a.slug ?? a.name;
}

export function projectTitle(a: Pick<Artifact, "name" | "title">): string {
  if (a.title) return a.title;
  const acronyms: { [w: string]: string } = {
    ai: "AI",
    api: "API",
    llm: "LLM",
    rag: "RAG",
    ui: "UI",
    cli: "CLI",
  };
  const words = a.name
    .replace(/[-_]+/g, " ")
    .trim()
    .split(" ")
    .map((w) => acronyms[w.toLowerCase()] ?? w);
  const text = words.join(" ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function projectCategory(
  a: Pick<Artifact, "category" | "kind" | "lane">,
): ProjectCategory {
  if (a.category) return a.category;
  if (a.kind === "study") return "study";
  return a.lane?.[0] === "ai-engineer" ? "ai" : "fullstack";
}

const categoryFamily: { [C in ProjectCategory]: Family } = {
  ai: "blue",
  fullstack: "green",
  study: "neutral",
};

export function projectFamily(
  a: Pick<Artifact, "category" | "kind" | "lane" | "color">,
): Family {
  return a.color ?? categoryFamily[projectCategory(a)];
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return (
    (parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : "")
  ).toUpperCase();
}

export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name;
}

export function host(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export function formatMonth(ym: string, locale: Locale): string {
  if (!/^\d{4}-\d{2}$/.test(ym)) return ym;
  const [y, m] = ym.split("-").map(Number) as [number, number];
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(
    locale === "pt" ? "pt-BR" : "en-US",
    {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    },
  );
}

export function formatPeriod(
  start: string,
  end: string,
  locale: Locale,
): string {
  const fmt = (ym: string) =>
    ym === "present"
      ? locale === "pt"
        ? "atual"
        : "present"
      : formatMonth(ym, locale);
  return `${fmt(start)} – ${fmt(end)}`;
}
