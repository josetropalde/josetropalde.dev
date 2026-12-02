import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FactGrid, HighlightCard, Timeline } from "@/components/cards/InfoCards";
import { ProjectCompactCard } from "@/components/cards/ProjectCard";
import { CopyEmailButton } from "@/components/client/CopyEmailButton";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { StackChip, StatusBadge } from "@/components/ui/Tag";
import { formatPeriod, initials, load, localize, selectedWork, stackSplit } from "@/lib/content";
import { href, isLocale, routes, t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";
import { projectCard } from "@/lib/view";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, routes.recruiters, t(locale).recruiters.badge, t(locale).recruiters.title);
}

const h2 = "font-display text-[clamp(30px,3.4vw,42px)] font-extrabold leading-[1.1] tracking-heading";

export default async function Recruiters({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const s = t(locale).recruiters;
  const { record, brag } = load();
  const { links } = record;
  const p = localize(record.profile, locale);
  const rec = localize(record.recruiter, locale);
  const { daily, also } = stackSplit(record);
  const name = record.profile.name;
  const roles = [...record.profile.target_roles].sort((a, b) => a.priority - b.priority);
  const level = roles[0] ? (s.levels[roles[0].level] ?? roles[0].level) : undefined;
  const englishIdx = record.profile.languages?.findIndex((l) => l.name === "English") ?? -1;
  const english = englishIdx >= 0 ? p.languages?.[englishIdx]?.level : undefined;

  const facts = [
    { k: s.facts.seniority, v: level },
    { k: s.facts.model, v: p.work_preference },
    { k: s.facts.location, v: p.location },
    { k: s.facts.hiring, v: rec.hiring },
    { k: s.facts.english, v: english },
    { k: s.facts.focus, v: roles.map((r) => r.role).join(" / ") },
  ].filter((f): f is { k: string; v: string } => !!f.v);

  const faq = [
    p.availability && { q: s.whenStart, a: p.availability },
    english && { q: s.workEnglish, a: english },
    ...rec.faq,
  ].filter((x): x is { q: string; a: string } => !!x);

  const timeline = record.experience.map((raw) => {
    const job = localize(raw, locale);
    const first = brag.get(job.highlights[0] ?? "");
    return {
      title: `${job.title} · ${job.org}`,
      period: formatPeriod(job.start, job.end, locale),
      text: first ? (locale === "pt" && first.pt ? first.pt : first.title) : undefined,
    };
  });

  return (
    <div className="container-page flex flex-col gap-[72px] pb-[112px] pt-14">
      <section className="flex flex-col gap-8" aria-labelledby="rec-h">
        <div className="flex max-w-[760px] flex-col gap-3.5">
          <span className="inline-flex items-center gap-2 self-start rounded-pill bg-yellow-mid px-3.5 py-1.5 text-label font-bold leading-snug">
            <Icon name="bolt" size={16} />
            {s.badge}
          </span>
          <h1 id="rec-h" className="font-display text-[clamp(40px,5.6vw,68px)] font-extrabold leading-display tracking-display">
            {s.title}
          </h1>
        </div>

        <div className="flex flex-col gap-8 rounded-block border-2 border-ink bg-surface p-[clamp(24px,3.5vw,44px)]">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div
                role="img"
                aria-label={t(locale).about.photoOf(name)}
                className="flex size-[88px] flex-none items-center justify-center rounded-card-sm bg-green-strong font-display text-[32px] font-extrabold text-surface"
              >
                {initials(name)}
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display text-[30px] font-extrabold leading-[1.1] tracking-title">{name}</span>
                <span className="text-ink-soft">
                  {record.profile.target_role}
                  {p.years_experience && ` · ${s.yearsExp(p.years_experience)}`}
                </span>
              </div>
            </div>
            {p.availability && <StatusBadge className="font-bold">{p.availability}</StatusBadge>}
          </div>

          <FactGrid facts={facts} />

          <div className="flex flex-wrap gap-3">
            {record.resume_pdf ? (
              <ButtonLink href={record.resume_pdf} icon="download" download>
                {s.downloadResume}
              </ButtonLink>
            ) : (
              <ButtonLink href={href(locale, routes.resume)} icon="download">
                {s.seeResume}
              </ButtonLink>
            )}
            {links.email && <CopyEmailButton email={links.email} label={s.copyEmail} copiedLabel={s.copied} />}
            {rec.calendar_url && (
              <ButtonLink href={rec.calendar_url} variant="outline" icon="calendar">
                {s.schedule}
              </ButtonLink>
            )}
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-6" aria-labelledby="in30-h">
        <h2 id="in30-h" className={h2}>
          {s.in30}
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-5">
          {rec.highlights.slice(0, 3).map((hl, i) => (
            <HighlightCard key={hl.title} tone={(["green", "yellow", "blue"] as const)[i]!} title={hl.title}>
              {hl.text}
            </HighlightCard>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(360px,100%),1fr))] gap-12">
        <section className="flex flex-col gap-6" aria-labelledby="stack-h">
          <h2 id="stack-h" className={h2}>
            {s.stack}
          </h2>
          <div className="flex flex-col gap-3">
            <h3 className="eyebrow text-tag text-green-text">{s.daily}</h3>
            <ul className="flex flex-wrap gap-2">
              {daily.map((x) => (
                <li key={x}>
                  <StackChip daily>{x}</StackChip>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="eyebrow text-tag text-ink-soft">{s.also}</h3>
            <ul className="flex flex-wrap gap-2">
              {also.map((x) => (
                <li key={x}>
                  <StackChip>{x}</StackChip>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby="exp-h">
          <h2 id="exp-h" className={h2}>
            {s.experience}
          </h2>
          <Timeline items={timeline} />
        </section>
      </div>

      <section className="flex flex-col gap-6" aria-labelledby="proj-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="proj-h" className={h2}>
            {s.projects}
          </h2>
          <Link href={href(locale, routes.projects)} className="font-semibold">
            {s.allProjects}
          </Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5">
          {selectedWork(record.artifacts)
            .slice(0, 2)
            .map((a) => (
              <ProjectCompactCard key={a.name} p={projectCard(a, locale)} />
            ))}
        </div>
      </section>

      <section className="flex flex-col gap-6" aria-labelledby="faq-h">
        <h2 id="faq-h" className={h2}>
          {s.faq}
        </h2>
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-4">
          {faq.map((f) => (
            <div key={f.q} className="rounded-[20px] border-2 border-neutral bg-surface px-6 py-[22px]">
              <dt className="font-bold">{f.q}</dt>
              <dd className="mt-1 text-small text-ink-soft">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="on-dark flex flex-wrap items-center justify-between gap-7 rounded-[36px] bg-ink p-[clamp(32px,4vw,56px)] text-surface">
        <h2 className="flex-[1_1_360px] font-display text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.1] tracking-heading">
          {s.finalTitle}
        </h2>
        <div className="flex flex-wrap gap-3">
          {links.email && (
            <ButtonLink href={`mailto:${links.email}`} variant="secondary" className="max-w-full break-all font-bold">
              {links.email}
            </ButtonLink>
          )}
          <ButtonLink href={links.linkedin} variant="outline-dark">
            LinkedIn
          </ButtonLink>
          <ButtonLink href={links.github} variant="outline-dark">
            GitHub
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
