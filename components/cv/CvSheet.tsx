import type { ReactNode } from "react";
import {
  formatMonth,
  formatPeriod,
  host,
  localize,
  projectTitle,
  selectedWork,
  stackSplit,
  type Accomplishment,
  type SiteRecord,
} from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";

const BULLETS: Record<Locale, number[]> = { en: [3, 3, 2], pt: [2, 1, 1] };

function H2({ children, className = "text-green-text" }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-mono text-[12px] font-semibold uppercase tracking-[0.1em] ${className}`}>{children}</h2>;
}

export function CvSheet({
  record,
  brag,
  locale,
  updated,
}: {
  record: SiteRecord;
  brag: Map<string, Accomplishment>;
  locale: Locale;
  updated: string;
}) {
  const s = t(locale).resume;
  const p = localize(record.profile, locale);
  const { daily, also } = stackSplit(record);
  const contacts = [
    record.links.email,
    record.links.phone,
    [p.location, p.work_preference].filter(Boolean).join(" · "),
    `${host(record.links.site)} · ${host(record.links.github)}`,
    host(record.links.linkedin),
  ].filter(Boolean);

  return (
    <div
      className="cv-sheet relative h-[1123px] w-[794px] overflow-hidden bg-surface text-[13px] leading-normal text-ink"
      aria-label={s.sheetLabel}
      role="document"
    >
      <div className="flex h-2.5" aria-hidden="true">
        <span className="block flex-1 bg-green-strong" />
        <span className="block flex-1 bg-yellow-mid" />
        <span className="block flex-1 bg-blue-strong" />
      </div>

      <div className="flex flex-col gap-7 px-14 pb-12 pt-11">
        <header className="flex items-end justify-between gap-6 border-b-2 border-ink pb-[22px]">
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-[38px] font-extrabold leading-none tracking-heading">{record.profile.name}</h1>
            <span className="text-small font-semibold text-blue-strong">{record.profile.target_roles.map((r) => r.role).join(" · ")}</span>
          </div>
          <div className="flex flex-col gap-0.5 text-right text-[12.5px] text-ink-soft">
            {contacts.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </header>

        <div className="flex gap-9">
          <div className="flex min-w-0 flex-1 flex-col gap-[22px]">
            <section className="flex flex-col gap-2">
              <H2>{s.summary}</H2>
              <p>{p.summary}</p>
            </section>

            <section className="flex flex-col gap-3.5">
              <H2>{s.experience}</H2>
              {record.experience.map((raw, i) => {
                const job = localize(raw, locale);
                const cap = BULLETS[locale][i] ?? 1;
                return (
                  <div key={`${job.title}-${job.start}`} className="flex flex-col gap-1">
                    <div className="flex justify-between gap-3">
                      <strong className="text-[15px] leading-snug">
                        {job.title} · {job.org}
                      </strong>
                      <span className="whitespace-nowrap text-ink-soft">{formatPeriod(job.start, job.end, locale)}</span>
                    </div>
                    <ul className="mt-0.5 flex list-disc flex-col gap-0.5 pl-[18px]">
                      {job.highlights.slice(0, cap).map((ref) => {
                        const a = brag.get(ref);
                        return a ? <li key={ref}>{locale === "pt" && a.pt ? a.pt : a.title}</li> : null;
                      })}
                    </ul>
                  </div>
                );
              })}
            </section>

            <section className="flex flex-col gap-2.5">
              <H2>{s.selected}</H2>
              {selectedWork(record.artifacts)
                .slice(0, 2)
                .map((raw) => {
                  const a = localize(raw, locale);
                  return (
                    <div key={a.name}>
                      <strong>{projectTitle(a)}</strong> — {a.one_liner}
                    </div>
                  );
                })}
            </section>

            <section className="flex flex-col gap-2">
              <H2>{s.education}</H2>
              {record.education.map((raw) => {
                const e = localize(raw, locale);
                return (
                  <div key={e.school} className="flex justify-between gap-3">
                    <span>
                      <strong>{e.degree}</strong> · {e.school}
                    </span>
                    <span className="whitespace-nowrap text-ink-soft">{e.end.slice(0, 4)}</span>
                  </div>
                );
              })}
            </section>
          </div>

          <aside className="flex w-[210px] flex-none flex-col gap-[22px]">
            <section className="flex flex-col gap-2 rounded-control bg-green-pastel px-[18px] py-4">
              <H2>{s.core}</H2>
              {daily.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </section>
            <section className="flex flex-col gap-2 rounded-control bg-blue-pastel px-[18px] py-4">
              <H2 className="text-blue-text">{s.alsoUse}</H2>
              <span>{also.join(", ")}</span>
            </section>
            {p.languages && (
              <section className="flex flex-col gap-2 rounded-control bg-yellow-pastel px-[18px] py-4">
                <H2 className="text-yellow-text">{s.languages}</H2>
                {p.languages.map((l) => (
                  <span key={l.name}>
                    <strong>{l.name}</strong> — {l.level}
                  </span>
                ))}
              </section>
            )}
            <section className="flex flex-col gap-1.5 px-1">
              <H2 className="text-ink-soft">{s.certifications}</H2>
              {record.certifications.map((c) => (
                <span key={c.name} className="leading-snug">
                  {c.name} · {c.issuer}
                </span>
              ))}
            </section>
          </aside>
        </div>
      </div>

      <div className="absolute inset-x-14 bottom-9 flex justify-between text-[12px] text-ink-soft">
        <span>{host(record.links.site)}</span>
        <span>{s.updatedShort(formatMonth(updated, locale))}</span>
      </div>
    </div>
  );
}
