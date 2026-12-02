import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCover } from "@/components/books/BookCover";
import { VerdictTag } from "@/components/books/Shelf";
import { ReadingArticle } from "@/components/ReadingArticle";
import { BackLink } from "@/components/ui/BackLink";
import { Eyebrow } from "@/components/ui/Tag";
import { load } from "@/lib/content";
import { href, isLocale, routes, t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";
import { bookView } from "@/lib/view";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return load().record.books.map((b) => ({ slug: b.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const raw = load().record.books.find((b) => b.slug === slug);
  if (!isLocale(locale) || !raw) return {};
  const b = bookView(raw, locale);
  return pageMetadata(locale, `${routes.readings}/${slug}`, b.title, b.verdict_line);
}

export default async function Review({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const { record } = load();
  const raw = record.books.find((b) => b.slug === slug);
  if (!raw) notFound();
  const s = t(locale);
  const b = bookView(raw, locale);
  const others = record.books
    .filter((o) => o.slug !== slug && o.status === "read")
    .slice(0, 3)
    .map((o) => bookView(o, locale));

  return (
    <div className="container-page flex max-w-[1000px]! flex-col gap-12 pb-[112px] pt-12 text-[19px] leading-[1.75]">
      <BackLink href={`${href(locale)}#leituras`} label={s.book.back} />

      <div className="flex flex-wrap items-center gap-12 rounded-[36px] bg-green-pastel p-[clamp(28px,4vw,48px)]">
        <BookCover title={b.title} tone={b.color} size="lg" coverUrl={b.cover_url} label={s.book.coverOf(b.title)} />
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5">
          {b.verdict && <VerdictTag verdict={b.verdict} locale={locale} white />}
          <h1 className="font-display text-[clamp(40px,5vw,60px)] font-extrabold leading-[1.04] tracking-display">{b.title}</h1>
          <span className="text-[18px] text-green-text">
            {s.book.by} {b.author}
          </span>
          <div className="mt-1.5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink">
            {b.readAtLabel && (
              <span>
                <strong>{s.book.readIn}</strong> {b.readAtLabel}
              </span>
            )}
            {b.reading_minutes && (
              <span>
                <strong>{s.book.readingTime}</strong> {s.book.minutes(b.reading_minutes)}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[680px] flex-col gap-[22px]">
        {b.verdict_line && <p className="text-[clamp(20px,2.4vw,23px)] leading-[1.55] text-ink-soft">{b.verdict_line}</p>}
        <ReadingArticle blocks={b.body ?? []} h2Size="text-[30px]" />
      </div>

      {others.length > 0 && (
        <div className="mx-auto flex w-full max-w-[680px] flex-col gap-4 border-t-2 border-ink pt-8">
          <Eyebrow as="h2" className="text-tag text-ink-soft">
            {s.book.others}
          </Eyebrow>
          <ul className="flex flex-col gap-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={o.href} className="flex items-center gap-4 text-[17px] leading-[1.4] text-ink no-underline [&:hover_strong]:underline">
                  <BookCover title={o.title} tone={o.color} size="xs" coverUrl={o.cover_url} />
                  <span>
                    <strong>{o.title}</strong>
                    <br />
                    <span className="text-[15px] text-ink-soft">
                      {o.author}
                      {o.verdict && ` · ${s.book.verdicts[o.verdict]}`}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
