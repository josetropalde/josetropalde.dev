import Link from "next/link";
import { family, type Family } from "@/lib/family";
import { Icon } from "../ui/Icon";
import { Tag } from "../ui/Tag";
import { MiniThumb, Thumb } from "../shapes/Thumb";

export type ProjectCardData = {
  href: string;
  title: string;
  summary: string;
  tone: Family;
  category: string;
  tags: string[];
  role?: string;
  stack?: string;
};

export function ProjectCard({
  p,
  cta,
  thumbHeight = "h-[220px]",
}: {
  p: ProjectCardData;
  cta: string;
  thumbHeight?: string;
}) {
  return (
    <Link
      href={p.href}
      className="lift flex flex-col overflow-hidden rounded-card border-2 border-ink bg-surface text-ink no-underline hover:text-ink"
    >
      <Thumb tone={p.tone} className={thumbHeight} />
      <div className="flex flex-1 flex-col gap-3 px-[26px] pb-7 pt-6">
        <div className="flex flex-wrap gap-2">
          <Tag tone={p.tone}>{p.category}</Tag>
          {p.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <h3 className="font-display text-h3 font-bold leading-tight tracking-title">{p.title}</h3>
        <p className="text-small text-ink-soft">{p.summary}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-2 font-semibold text-blue-strong">
          {cta} <Icon name="arrow" size={16} strokeWidth={2.4} />
        </span>
      </div>
    </Link>
  );
}

export function ProjectFeatureCard({
  p,
  labels,
}: {
  p: ProjectCardData;
  labels: { featured: string; role: string; stack: string; cta: string };
}) {
  return (
    <Link
      href={p.href}
      className="lift flex flex-wrap overflow-hidden rounded-block border-2 border-ink bg-surface text-ink no-underline hover:text-ink"
    >
      <div className={`relative min-h-[340px] flex-[1_1_420px] overflow-hidden ${family[p.tone].bg}`} aria-hidden="true">
        <div className="absolute left-[10%] top-[14%] h-[64%] w-[62%] rounded-[20px] bg-surface" />
        <div className={`absolute left-[15%] top-[22%] h-3.5 w-[26%] rounded-[7px] ${family[p.tone].mid}`} />
        <div className={`absolute left-[15%] top-[32%] h-3.5 w-[40%] rounded-[7px] ${family[p.tone].bg}`} />
        <div className="absolute left-[15%] top-[46%] h-[70px] w-[18%] rounded-[14px] bg-yellow-mid" />
        <div className={`absolute -bottom-[50px] -right-10 size-[220px] rounded-full ${family[p.tone].strong}`} />
      </div>
      <div className="flex min-w-0 flex-[1_1_380px] flex-col justify-center gap-4 p-[clamp(28px,4vw,48px)]">
        <div className="flex flex-wrap gap-2">
          <Tag tone="highlight">{labels.featured}</Tag>
          <Tag tone={p.tone}>{p.category}</Tag>
          {p.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <h2 className="font-display text-[40px] font-extrabold leading-[1.08] tracking-heading max-sm:text-[32px]">{p.title}</h2>
        <p className="text-ink-soft">{p.summary}</p>
        {(p.role || p.stack) && (
          <span className="text-[15px] text-ink-soft">
            {p.role && (
              <>
                <strong className="text-ink">{labels.role}:</strong> {p.role}
              </>
            )}
            {p.role && p.stack && " · "}
            {p.stack && (
              <>
                <strong className="text-ink">{labels.stack}:</strong> {p.stack}
              </>
            )}
          </span>
        )}
        <span className="mt-2 inline-flex items-center gap-2 font-semibold text-blue-strong">
          {labels.cta} <Icon name="arrow" strokeWidth={2.4} />
        </span>
      </div>
    </Link>
  );
}

export function ProjectCompactCard({ p }: { p: ProjectCardData }) {
  return (
    <Link
      href={p.href}
      className="lift flex items-center gap-5 rounded-card-sm border-2 border-ink bg-surface p-5 text-ink no-underline hover:text-ink"
    >
      <MiniThumb tone={p.tone} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <strong className="font-display text-[21px] leading-tight">{p.title}</strong>
        <span className="text-[15px] leading-normal text-ink-soft">{p.summary}</span>
      </span>
      <Icon name="arrow" size={20} strokeWidth={2.4} className="text-blue-strong" />
    </Link>
  );
}
