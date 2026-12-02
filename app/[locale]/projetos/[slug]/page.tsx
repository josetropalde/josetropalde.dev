import type { Metadata } from "next";
import Link from "next/link";
import { BackLink } from "@/components/ui/BackLink";
import { notFound } from "next/navigation";
import { ReadingArticle } from "@/components/ReadingArticle";
import { HeroArt } from "@/components/shapes/Thumb";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import {
  listedProjects,
  load,
  localize,
  projectCategory,
  projectFamily,
  projectSlug,
  projectTitle,
  type Artifact,
} from "@/lib/content";
import { href, isLocale, routes, t, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return listedProjects(load().record.artifacts).map((a) => ({ slug: projectSlug(a) }));
}
export const dynamicParams = false;

function find(slug: string) {
  const list = listedProjects(load().record.artifacts);
  const i = list.findIndex((a) => projectSlug(a) === slug);
  return i < 0 ? null : { raw: list[i]!, next: list.length > 1 ? list[(i + 1) % list.length]! : null };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = find(slug);
  if (!isLocale(locale) || !found) return {};
  const a = localize(found.raw, locale);
  return pageMetadata(locale, `${routes.projects}/${slug}`, projectTitle(a), a.one_liner);
}

const dt = "eyebrow text-tag text-ink-soft";
const dd = "mt-1 text-[17px] font-semibold leading-snug";

export default async function Project({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const found = find(slug);
  if (!found) notFound();
  const s = t(locale);
  const a = localize(found.raw, locale);
  const title = projectTitle(a);
  const tone = projectFamily(found.raw);
  const links = [
    a.url && { href: a.url, label: s.project.site },
    a.repo && { href: a.repo, label: s.project.code },
  ].filter((x): x is { href: string; label: string } => !!x);
  const meta = [
    { k: s.project.role, v: a.role },
    { k: s.project.period, v: a.period },
    { k: s.project.stack, v: a.skills.join(", ") },
  ].filter((m) => m.v);

  return (
    <div className="container-page flex flex-col gap-12 pb-[112px] pt-12">
      <BackLink href={href(locale, routes.projects)} label={s.project.back} />

      <div className="flex max-w-[820px] flex-col gap-5">
        <div className="flex flex-wrap gap-2">
          <Tag tone={tone} size="md">
            {s.categories[projectCategory(found.raw)]}
          </Tag>
          {a.year && <Tag size="md">{a.year}</Tag>}
        </div>
        <h1 className="font-display text-[clamp(44px,6vw,72px)] font-extrabold leading-[1.02] tracking-display">{title}</h1>
        <p className="text-[clamp(20px,2.2vw,23px)] leading-normal text-ink-soft">{a.one_liner}</p>
      </div>

      <dl className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] overflow-hidden rounded-card-sm border-2 border-ink bg-surface">
        {meta.map((m) => (
          <div key={m.k} className="border-r-2 border-neutral px-6 py-5 last:border-r-0">
            <dt className={dt}>{m.k}</dt>
            <dd className={dd}>{m.v}</dd>
          </div>
        ))}
        {links.length > 0 && (
          <div className="px-6 py-5">
            <dt className={dt}>{s.project.links}</dt>
            <dd className={`${dd} flex gap-4`}>
              {links.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </dd>
          </div>
        )}
      </dl>

      <HeroArt tone={tone} label={s.project.imageAlt(title)} />

      <ReadingArticle blocks={a.body ?? []} h2Size="text-[34px]" className="max-w-[720px]" />

      {found.next && <NextProject locale={locale} raw={found.next} />}
    </div>
  );
}

function NextProject({ locale, raw }: { locale: Locale; raw: Artifact }) {
  const s = t(locale);
  const title = projectTitle(localize(raw, locale));
  return (
    <Link
      href={href(locale, `${routes.projects}/${projectSlug(raw)}`)}
      className="lift flex flex-wrap items-center justify-between gap-6 rounded-block bg-yellow-pastel px-[clamp(24px,4vw,48px)] py-8 text-ink no-underline hover:text-ink"
    >
      <span className="flex flex-col gap-1">
        <span className="eyebrow text-tag text-yellow-text">{s.project.next}</span>
        <span className="font-display text-[32px] font-extrabold leading-tight tracking-title">{title}</span>
      </span>
      <span className="flex size-16 items-center justify-center rounded-full bg-ink text-surface" aria-hidden="true">
        <Icon name="arrow" size={26} strokeWidth={2.4} />
      </span>
    </Link>
  );
}

