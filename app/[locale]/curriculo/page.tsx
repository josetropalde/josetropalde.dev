import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/client/PrintButton";
import { CvSheet } from "@/components/cv/CvSheet";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Tag";
import { formatMonth, load, localize } from "@/lib/content";
import { isLocale, routes, t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { record } = load();
  return pageMetadata(locale, routes.resume, t(locale).resume.title, localize(record.profile, locale).headline);
}

export default async function Resume({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const s = t(locale).resume;
  const { record, brag, updated } = load();
  const resumePdf = localize(record.links, locale).resume_pdf;

  return (
    <div className="container-page print-reset flex flex-col gap-9 pb-[112px] pt-14">
      <div className="no-print flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h1 className="font-display text-[clamp(40px,5vw,60px)] font-extrabold leading-[1.04] tracking-display">{s.title}</h1>
          <p className="text-ink-soft">{s.updated(formatMonth(updated, locale))}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <PrintButton label={s.print} />
          {resumePdf && (
            <ButtonLink href={resumePdf} variant="secondary" icon="download" className="text-[17px]" download>
              {s.download}
            </ButtonLink>
          )}
        </div>
      </div>

      <div className="cv-viewer flex overflow-x-auto rounded-block bg-neutral p-[clamp(16px,4vw,48px)]">
        <div className="cv-sheet-frame m-auto flex-none overflow-hidden rounded-md outline-2 outline-ink print:rounded-none print:outline-0">
          <CvSheet record={record} brag={brag} locale={locale} updated={updated} />
        </div>
      </div>
    </div>
  );
}
