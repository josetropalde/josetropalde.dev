<div align="center">

**Documentation:** English | [Português (Brasil)](README.pt-BR.md)

# josetropalde.dev — Portfolio as a Data Projection

**A bilingual (EN/PT) static portfolio in Next.js where every page is generated from one private career record: no hand-written content, flat design enforced in code, and a one-page A4 résumé that prints straight from the browser.**

![Next.js](https://img.shields.io/badge/Next.js-16_App_Router-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-7_strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4_%40theme-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-69_tests-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

## Overview

This repository is my personal site, live at **https://josetropalde.dev**. It presents my work as an **AI Engineer and Full-Stack Engineer** to two audiences: people who want to read about projects, and recruiters who need the facts in 30 seconds.

The site has **no hand-written content**. Every name, job, bullet point, skill and project comes from `content/`, a public projection of a private career record. The record lives in a separate private repository and reaches this one by pull request. The site is therefore a renderer: if a fact is not in the record, it does not appear on the site.

The rules that keep it honest are enforced in code, not left to discipline:

- only skills with at least one piece of proof are listed;
- every experience bullet must resolve to a "brag" entry, a dated record of something I did;
- only shipped work is featured.

**The goal is to show product and front-end engineering on a small, real codebase: content pipeline, design system, accessibility, i18n and print CSS, all statically generated and tested.**

## Architecture

```mermaid
flowchart TD
    subgraph Private[1. Private record — career-private]
        A[record/ JSON + brag entries] --> B[publish.py: public projection]
    end

    subgraph Site[2. This repository]
        B -- pull request --> C[content/portfolio.json + content/brag/entries/*.md]
        C --> D[lib/content.ts: parse, localize, withFallbacks]
        P[lib/placeholders.ts — temporary] --> D
        D --> E[Selectors: selectedWork, provenSkills, stackSplit...]
        E --> F[lib/view.ts: view models per locale]
        T[app/tokens.css — @theme] --> G
        F --> G[Server components: pages + shared components]
    end

    subgraph Build[3. Build, checks and deploy]
        G --> H[next build: SSG, every route x en/pt]
        H --> I[CI: design lint, typecheck, Vitest, build]
        I --> J[Vercel: josetropalde.dev]
    end
```

The flow has three stages:

- **Record → content:** a script in the private repo turns the full record into a public subset (`portfolio.json` plus Markdown brag entries) and opens a PR here. CI runs on that PR like on any other, so a content change that breaks a rule never ships.
- **Content → pages:** `lib/content.ts` parses the JSON and the brag files and applies the Portuguese overrides (`i18n.pt`). It fills optional design fields from placeholders while the record does not have them yet. Selectors and view models then shape the data for each page.
- **Pages → site:** every route is statically generated for both locales, checked in CI and deployed on Vercel.

## How I built it

### 1. Made the record the single source of truth

`content/portfolio.json` holds the profile, links, skills (each with `proof`), experience, education, certifications and artifacts (projects). Each experience entry lists `highlights` as references such as `brag/entries/2026-12-02.md#multitenant-migration`.

`parseBrag()` reads the Markdown brag files and turns each `### <a id="..."></a>Title` section into an accomplishment with its impact, skills and Portuguese line.

Text fields can carry an `i18n.pt` object. `localize(obj, locale)` merges it over the English base, so translations live next to the fact they translate.

### 2. Encoded the content rules as selectors

The site never decides what is true. It only filters:

| Selector         | Rule                                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------- |
| `selectedWork`   | Home and résumé show only `shipped` work that is not a study repo, deepest first                              |
| `listedProjects` | `/projetos` shows shipped work and studies, `featured` first                                                  |
| `provenSkills`   | A skill with an empty `proof` list does not exist on the site                                                 |
| `stackSplit`     | "Daily stack" means skills proven by the **current** job's highlights; the rest goes under "also used"        |
| `projectCategory` | `category`, otherwise derived: `kind: study` → Studies, `lane[0]: ai-engineer` → AI, otherwise Full-stack |

A test asserts that every experience highlight resolves to a real brag entry, and that the record has no unresolved `[ask]`/`[measure]` markers.

### 3. Designed for missing data: placeholders in one file

The new design needs fields the record does not have yet: the About text, the bookshelf, recruiter FAQ and case-study bodies. Instead of scattering fake text through the pages, `withFallbacks(record)` fills these fields from **`lib/placeholders.ts`**, the only file allowed to contain `[bracketed]` text.

It returns the list of placeholders it used. `npm test` prints that list, so I always know what is still missing from the record. When a field arrives in `portfolio.json`, the record's value wins and the placeholder can be deleted.

### 4. Turned the design tokens into the only possible styles

`app/tokens.css` declares every color, font, size, radius and tracking value inside Tailwind v4's `@theme static`. Each token becomes a utility such as `bg-green-pastel`, `text-ink-soft`, `rounded-card` or `text-h2`.

Tailwind's default palette and shadows are switched off (`--color-*: initial`, `--shadow-*: initial`). As a result, `bg-white` or `shadow-lg` do not even compile into anything.

On top of that, `scripts/check-design.mjs` (`npm run lint`) scans `app/`, `components/` and `lib/` and fails on:

- loose hex colors;
- shadows and gradients;
- default Tailwind color classes.

The design is **100% flat**: navy ink for text and borders, with green, yellow and blue in pastel, mid and strong tones. `lib/family.ts` maps each color family to literal class names, so Tailwind can detect them.

### 5. Built the pages from shared, accessible components

All pages are server components. Only three small client islands exist:

- the project filters (`aria-pressed`);
- the copy-email button (`navigator.clipboard` with an `aria-live` confirmation and a `mailto:` fallback);
- the print button.

The nav marks the current page with `aria-current`, and the EN/PT switch keeps you on the same page. Other accessibility measures:

- a skip link;
- semantic HTML (`nav`, `main`, `article`, `dl`, `ol`);
- a 3px focus ring (yellow on dark blocks);
- decorative shapes marked `aria-hidden`;
- touch targets of 44px or more (buttons are 52px);
- hover motion disabled under `prefers-reduced-motion`.

### 6. Printed the résumé from the same data

`/curriculo` renders an A4 sheet (`CvSheet`, 794×1123 px = 210×297 mm at 96 dpi) from the same record the recruiter page uses. Print CSS (`@page A4`, `print-color-adjust: exact`) hides everything but the sheet, so **Ctrl+P produces exactly one A4 page, in color**, in both languages.

Portuguese lines are longer, so bullets per job are capped per locale (`BULLETS = { en: [3, 3, 2], pt: [2, 1, 1] }`). A test checks those caps against the real record.

## Pages

All routes use the same Portuguese slugs in both locales: `/en/sobre` and `/pt/sobre`.

| Route                     | Content                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| `/[locale]`               | Hero with availability badge and code card, 3 selected projects, bookshelf, contact band          |
| `/projetos`               | All projects with filters (All / AI / Full-stack / Studies) and a featured card                   |
| `/projetos/[slug]`        | Case study: metadata (role, period, stack, links), hero art, article, next project                |
| `/sobre`                  | Intro, photo slot with initials, long-form About text                                             |
| `/leituras/[slug]`        | Book review: cover, verdict, author, reading time, article, other reads                           |
| `/curriculo`              | Printable A4 résumé; "Download PDF" only when `resume_pdf` exists                                 |
| `/contato`                | Email, GitHub and LinkedIn cards; response time, timezone and location                            |
| `/recrutadores`           | Summary and fact grid, copy email, highlights, stack, timeline, projects, FAQ                     |

Legacy `/[locale]/resume` links redirect permanently to `/curriculo`. `sitemap.ts` lists every route, project and book with language alternates.

## Project structure

```text
josetropalde.dev/
├── .github/workflows/ci.yml        # lint, typecheck, test, build on every PR
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx              # fonts (next/font), header, footer, JSON-LD
│   │   ├── page.tsx                # Home
│   │   ├── projetos/  (page.tsx, [slug]/page.tsx)
│   │   ├── leituras/[slug]/page.tsx
│   │   ├── sobre/ · curriculo/ · contato/ · recrutadores/
│   ├── globals.css                 # base, focus, print CSS
│   ├── tokens.css                  # design tokens (@theme static)
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── books/      (BookCover, Shelf)
│   ├── cards/      (ProjectCard, InfoCards)
│   ├── client/     (ProjectsExplorer, CopyEmailButton, PrintButton)
│   ├── cv/         (CvSheet)
│   ├── layout/     (Header, Footer, NavLink)
│   ├── shapes/     (HeroComposition, Thumb)
│   ├── ui/         (Button, Tag, Icon, Logo, BackLink)
│   ├── CtaBand.tsx
│   └── ReadingArticle.tsx
├── content/                        # generated, arrives by PR — do not edit by hand
│   ├── portfolio.json
│   └── brag/entries/*.md
├── lib/
│   ├── content.ts                  # types, parser, localize, withFallbacks, selectors
│   ├── placeholders.ts             # the only file with [brackets]
│   ├── i18n.ts                     # routes + every UI string in EN and PT
│   ├── view.ts · meta.ts · family.ts
├── scripts/
│   ├── check-design.mjs            # npm run lint
│   └── design-rules.mjs
├── next.config.ts                  # redirects, turbopack root
├── vitest.config.ts                # "unit" (node) and "dom" (jsdom) projects
└── package.json
```

Tests sit next to the code they cover (`*.test.ts` / `*.test.tsx`).

## Getting started

### Prerequisites

- Node.js 22+ (CI uses 22) and npm

### Install and run

```bash
npm install
npm run dev          # http://localhost:3000/en
```

### Checks

```bash
npm run lint         # design rules: no loose hex, no shadows/gradients, no default Tailwind colors
npm run typecheck    # tsc --noEmit
npm test             # Vitest (unit + dom); also prints the placeholders still in use
npm run build        # static build of every route in both locales
```

CI runs those four commands on every push to `main` and on every pull request, including the content PRs from the private record.

### Updating content

Content changes go through the private record, never through `content/`. To fill a field that is still a placeholder, add it to the record with the same shape (English base plus `i18n.pt`), publish, and delete the matching entry from `lib/placeholders.ts`.

| Field                         | Shape                                                                                                                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `about`                       | `{ lead, body: Block[] }`                                                                                                                                                                         |
| `books[]`                     | `{ slug, title, author, status: reading\|read\|queue, color: green\|yellow\|blue\|neutral, cover_url?, page?, pages?, read_at? "YYYY-MM", verdict?: recommend\|worth\|not-for-me, note?, verdict_line?, reading_minutes?, body?: Block[] }` |
| `recruiter`                   | `{ hiring, calendar_url?, highlights[3]: {title, text}, faq[]: {q, a}, daily_stack?, also_stack? }`                                                                                               |
| `contact`                     | `{ response_time, timezone }`                                                                                                                                                                     |
| `artifacts[]` (extra fields)  | `slug?, title?, category?: ai\|fullstack\|study, featured?, color?, year?, role?, period?, body?: Block[]`                                                                                        |
| `links.phone?`, `resume_pdf?` | Optional; "Download PDF" only shows when `resume_pdf` exists                                                                                                                                      |

`Block` = `{ type: "h2" | "p" | "quote" | "figure", text }`.

## Testing

69 tests in two Vitest projects:

| Project | Environment                | Covers                                                                                                                                                                         |
| ------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `unit`  | Node                       | Brag parser, `localize`, fallbacks, selectors, EN/PT dictionary parity, view models, metadata, design-lint rules, sitemap coverage, and checks on the **real** `content/` |
| `dom`   | jsdom + Testing Library    | Project filters, copy email (success and fallback), `aria-current` and language switch, buttons, cards, reading progressbar, article blocks, résumé bullet caps on the real record |

## Design decisions and trade-offs

| Decision                                                    | Why I chose it                                                       | Trade-off                                                                          |
| ----------------------------------------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| One private record, public projection by PR                 | One source of truth; the PR and CI act as a publish gate             | Two repositories and a publish script to maintain                                  |
| Content rules as code (proof, brag refs, shipped only)      | The site cannot claim what the record cannot back up                 | Some real work stays hidden until it is documented in the record                   |
| Placeholders in a single file, reported by tests            | Pages can be built before the content exists, without fake data spread around | Placeholder text is visible on the live site until the record catches up       |
| Tokens in Tailwind `@theme`, defaults switched off          | Off-palette colors and shadows cannot be written by accident        | Every new color needs a token first                                                |
| Custom design-rule lint instead of ESLint                   | `typescript-eslint` does not support TypeScript 7 yet                | No general-purpose JS/React lint rules for now                                     |
| Same Portuguese slugs in both locales                       | Matches the design; one route tree; trivial language switch          | English URLs read in Portuguese                                                     |
| Full SSG, server components, three client islands           | Fast, cacheable pages with almost no JavaScript                      | Any content change needs a rebuild (fine for a PR-driven flow)                     |
| Fixed-size A4 sheet with per-locale bullet caps             | Print gives exactly one page, with colors, from the same data        | The sheet clips silently if the content grows; caps must be retuned                |

## Known limitations

This is a personal site, not a CMS.

- **Placeholders are still live:** About, the bookshelf, recruiter highlights/FAQ, contact details and case-study bodies come from `lib/placeholders.ts` until the record has them.
- **The résumé sheet clips:** content that does not fit the A4 sheet is hidden, not reflowed. A test guards the bullet caps, but not the rendered height.
- **No page-level rendering tests:** pages are async server components. They are covered by the build (every route is prerendered) and by tests of their components and data, not rendered in tests.
- **No ESLint:** only the design-rule check runs as lint, until `typescript-eslint` supports TypeScript 7.
- **No automated accessibility or visual audits:** Lighthouse and screenshot comparisons are manual for now.

## Possible next steps

1. Move every placeholder into the private record and delete `lib/placeholders.ts`.
2. Add a generated PDF of the résumé (`resume_pdf`) at build time.
3. Add Playwright for end-to-end checks: print to one A4 page, keyboard navigation, no horizontal scroll at 360px.
4. Run Lighthouse CI (accessibility ≥ 95) on Home, Projects and Recruiters.
5. Add ESLint back once `typescript-eslint` supports TypeScript 7.
6. Write the ADRs: (1) one JSON record as the single source of truth; (2) private record, public site, PR as the publish gate.

## What I learned

- **Treating the site as a projection of data** removes a whole class of problems: no stale pages, no claims without proof, and translations that sit next to the facts.
- **Constraints in code beat guidelines.** A palette that cannot be broken, and a lint that fails the build, keep the design consistent better than any review checklist.
- **Planning for missing data is a feature.** One placeholder file, reported by the tests, let me build every page before the content existed, without losing track of what is fake.
- **Print is a real medium.** Getting one exact A4 page in two languages took real measurement: fixed sheet size, print-only CSS and per-locale limits.

The key insight is that **when content, design and rules each have a single source, the code mostly has to stay out of the way, and the tests can check the real data, not just the functions.**

---

<div align="center">

Built with **Next.js, TypeScript and Tailwind CSS** — content generated from a private career record.

</div>
