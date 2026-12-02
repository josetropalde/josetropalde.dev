import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { ReadingNow, ReadList } from "@/components/books/Shelf";
import { CtaBand } from "@/components/CtaBand";
import { HeroComposition } from "@/components/shapes/HeroComposition";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, StatusBadge } from "@/components/ui/Tag";
import { load, localize, selectedWork } from "@/lib/content";
import { href, isLocale, routes, t } from "@/lib/i18n";
import { bookView, projectCard, readBooks } from "@/lib/view";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const s = t(locale);
  const { record } = load();
  const p = localize(record.profile, locale);
  const projects = selectedWork(record.artifacts).slice(0, 3);
  const reading = record.books.find((b) => b.status === "reading");
  const next = record.books.find((b) => b.status === "queue");
  const read = readBooks(record.books).slice(0, 3);

  return (
    <>
      <section className="container-page flex flex-wrap items-center gap-14 pb-24 pt-12">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-7">
          {p.availability && <StatusBadge>{p.availability}</StatusBadge>}
          <h1 className="font-display text-hero font-extrabold leading-[1.02] tracking-display">
            {s.home.title}{" "}
            <span className="inline-block rounded-[14px] bg-yellow-mid px-3">{s.home.titleHighlight}</span>.
          </h1>
          <p className="max-w-[520px] text-lead text-ink-soft">{p.headline}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={href(locale, routes.projects)} arrow>
              {s.home.seeProjects}
            </ButtonLink>
            <ButtonLink href={href(locale, routes.resume)} variant="secondary">
              {s.home.downloadResume}
            </ButtonLink>
          </div>
        </div>
        <HeroComposition name={record.profile.name} focus={s.home.codeFocus} mood={s.home.codeMood} />
      </section>

      <section id="projetos" aria-labelledby="projetos-h" className="container-page flex flex-col gap-12 pb-[112px] pt-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <Eyebrow>{s.home.projectsEyebrow}</Eyebrow>
            <h2 id="projetos-h" className="font-display text-h2 font-extrabold leading-heading tracking-heading">
              {s.home.projectsTitle}
            </h2>
          </div>
          <Link
            href={href(locale, routes.projects)}
            className="font-semibold underline decoration-2 underline-offset-4"
          >
            {s.home.allProjects}
          </Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
          {projects.map((a) => (
            <ProjectCard key={a.name} p={projectCard(a, locale, { mainTech: true })} cta={s.project.caseStudy} />
          ))}
        </div>
      </section>

      <section id="leituras" aria-labelledby="leituras-h" className="container-page flex flex-col gap-12 pb-[112px]">
        <div className="flex max-w-[640px] flex-col gap-3">
          <Eyebrow className="text-yellow-text">{s.home.shelfEyebrow}</Eyebrow>
          <h2 id="leituras-h" className="font-display text-h2 font-extrabold leading-heading tracking-heading">
            {s.home.shelfTitle}
          </h2>
          <p className="text-ink-soft">{s.home.shelfIntro}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] items-start gap-6">
          {reading && (
            <ReadingNow
              book={bookView(reading, locale)}
              next={next ? bookView(next, locale) : undefined}
              locale={locale}
            />
          )}
          {read.length > 0 && <ReadList books={read.map((b) => bookView(b, locale))} locale={locale} />}
        </div>
      </section>

      <div className="container-page pb-[112px]">
        <CtaBand locale={locale} />
      </div>
    </>
  );
}
