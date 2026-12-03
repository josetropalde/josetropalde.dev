import Link from "next/link";
import type { Verdict } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";
import type { BookView } from "@/lib/view";
import { Icon } from "../ui/Icon";
import { Eyebrow, Tag } from "../ui/Tag";
import { BookCover } from "./BookCover";

const verdictTone = { recommend: "green", worth: "blue", "not-for-me": "neutral" } as const;

export function VerdictTag({ verdict, locale, white = false }: { verdict: Verdict; locale: Locale; white?: boolean }) {
  const label = t(locale).book.verdicts[verdict];
  return (
    <Tag tone={white ? "white" : verdictTone[verdict]} size={white ? "md" : "sm"} className="self-start">
      {label}
    </Tag>
  );
}

export function ReadingNow({ book, next, locale }: { book: BookView; next?: BookView; locale: Locale }) {
  const s = t(locale).home;
  // page 0 or missing means "not started": no progress bar instead of 0%.
  const progress = book.page && book.pages ? { page: book.page, pages: book.pages } : null;
  return (
    <div className="flex flex-col gap-7 rounded-block bg-yellow-pastel p-[clamp(28px,3vw,40px)]">
      <span className="inline-flex items-center gap-2 self-start rounded-pill bg-surface py-1.5 pl-2.5 pr-3.5 text-label font-semibold leading-snug text-yellow-text">
        <Icon name="book" size={16} />
        {s.readingNow}
      </span>
      <div className="flex flex-wrap items-end gap-7">
        <BookCover title={book.title} tone={book.color} size="md" coverUrl={book.cover_url} />
        <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-2.5">
          <h3 className="font-display text-[28px] font-bold leading-[1.1] tracking-title">
            <Link href={book.href} className="text-ink no-underline hover:underline">
              {book.title}
            </Link>
          </h3>
          <span className="text-small text-ink-soft">{book.author}</span>
          {progress ? (
            <>
              <div
                className="mt-2.5 h-3 overflow-hidden rounded-pill bg-surface"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={progress.pages}
                aria-valuenow={progress.page}
                aria-label={s.pageOf(progress.page, progress.pages)}
              >
                <div className="h-full rounded-pill bg-green-strong" style={{ width: `${Math.round((progress.page / progress.pages) * 100)}%` }} />
              </div>
              <span className="text-label font-semibold text-ink">{s.pageOf(progress.page, progress.pages)}</span>
            </>
          ) : null}
        </div>
      </div>
      {book.note && <p className="text-small text-ink">{book.note}</p>}
      {next && (
        <div className="border-t-2 border-dashed border-yellow-line pt-[18px] text-[15px] text-yellow-text">
          <strong>{s.nextUp}</strong> {next.title} — {next.author}
        </div>
      )}
    </div>
  );
}

/** The Home shelf: one card per book being read, then the read list. Blocks with no books are left out. */
export function Bookshelf({
  reading,
  next,
  read,
  locale,
}: {
  reading: BookView[];
  next?: BookView;
  read: BookView[];
  locale: Locale;
}) {
  return (
    <>
      {reading.map((b, i) => (
        <ReadingNow key={b.slug} book={b} next={i === 0 ? next : undefined} locale={locale} />
      ))}
      {read.length > 0 && <ReadList books={read} locale={locale} />}
    </>
  );
}

export function ReadList({ books, locale }: { books: BookView[]; locale: Locale }) {
  const s = t(locale).home;
  return (
    <div className="flex flex-col gap-2 rounded-block border-2 border-ink bg-surface p-[clamp(24px,3vw,36px)]">
      <Eyebrow as="h3" className="mb-2 text-tag text-ink-soft">
        {s.alreadyRead}
      </Eyebrow>
      <ul>
        {books.map((b, i) => (
          <li key={b.slug} className={i < books.length - 1 ? "border-b-2 border-neutral" : ""}>
            <Link href={b.href} className="flex items-center gap-[18px] py-3.5 text-ink no-underline hover:text-ink [&:hover_strong]:underline">
              <BookCover title={b.title} tone={b.color} size="sm" coverUrl={b.cover_url} />
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <strong className="font-display text-[20px] font-bold leading-tight">{b.title}</strong>
                <span className="text-label text-ink-soft">
                  {b.author}
                  {b.readAtLabel && ` · ${s.readOn} ${b.readAtLabel}`}
                </span>
                {b.verdict && (
                  <span className="mt-1">
                    <VerdictTag verdict={b.verdict} locale={locale} />
                  </span>
                )}
              </span>
              <Icon name="arrow" size={20} strokeWidth={2.4} className="text-blue-strong" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
