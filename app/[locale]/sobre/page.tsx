import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReadingArticle } from "@/components/ReadingArticle";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Tag";
import { firstName, initials, load, localize } from "@/lib/content";
import { href, isLocale, routes, t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { record } = load();
  return pageMetadata(locale, routes.about, t(locale).about.eyebrow, localize(record.about, locale).lead);
}

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const s = t(locale);
  const { record } = load();
  const p = localize(record.profile, locale);
  const about = localize(record.about, locale);
  const name = record.profile.name;
  const place = [p.location, p.years_experience && s.about.yearsCoding(p.years_experience)].filter(Boolean).join(" · ");

  return (
    <div className="container-page flex max-w-[760px]! flex-col gap-10 pb-[112px] pt-[72px] text-[19px] leading-[1.7]">
      <div className="flex flex-col gap-5">
        <Eyebrow>{s.about.eyebrow}</Eyebrow>
        <h1 className="font-display text-h1 font-extrabold leading-display tracking-display">{s.about.hello(firstName(name))}</h1>
        <p className="text-[clamp(20px,2.4vw,23px)] leading-[1.55] text-ink-soft">{about.lead}</p>
      </div>

      <div className="flex items-center gap-5 rounded-card bg-green-pastel p-5">
        <div
          role="img"
          aria-label={s.about.photoOf(name)}
          className="flex size-[112px] flex-none items-center justify-center rounded-card-sm bg-green-strong font-display text-[40px] font-extrabold text-surface max-sm:size-20 max-sm:text-[28px]"
        >
          {initials(name)}
        </div>
        <div className="flex flex-col gap-0.5 text-small leading-normal">
          <strong className="text-[18px]">{record.profile.target_role}</strong>
          {place && <span className="text-green-text">{place}</span>}
        </div>
      </div>

      <ReadingArticle blocks={about.body} h2Size="text-[32px]" className="gap-6" />

      <div className="flex flex-wrap gap-3 border-t-2 border-ink pt-8">
        <ButtonLink href={href(locale, routes.resume)}>{s.about.seeResume}</ButtonLink>
        <ButtonLink href={href(locale, routes.contact)} variant="outline">
          {s.about.talk}
        </ButtonLink>
      </div>
    </div>
  );
}
