import type { ReactNode } from "react";
import { family, type Family } from "@/lib/family";
import { Icon, type IconName } from "../ui/Icon";

export function ContactCard({
  href,
  tone,
  icon,
  iconBox,
  name,
  address,
  action,
}: {
  href: string;
  tone: Family;
  icon: IconName;
  iconBox: string;
  name: string;
  address: string;
  action: string;
}) {
  return (
    <a
      href={href}
      className={`lift flex min-h-[260px] flex-col gap-[18px] rounded-block p-8 text-ink no-underline hover:text-ink ${family[tone].bg}`}
    >
      <span className={`flex size-[60px] items-center justify-center rounded-[18px] ${iconBox}`} aria-hidden="true">
        <Icon name={icon} size={28} strokeWidth={2} />
      </span>
      <span className="font-display text-[30px] font-extrabold leading-tight tracking-title">{name}</span>
      <span className={`break-words font-mono text-small ${family[tone].text}`}>
        {address.split("@").map((part, i) => (
          <span key={i}>
            {i > 0 && (
              <>
                @<wbr />
              </>
            )}
            {part}
          </span>
        ))}
      </span>
      <span className="mt-auto inline-flex items-center gap-2 font-semibold">
        {action} <Icon name="arrow" strokeWidth={2.4} />
      </span>
    </a>
  );
}

export function HighlightCard({ tone, title, children }: { tone: "green" | "yellow" | "blue"; title: string; children: ReactNode }) {
  const shape = {
    green: "size-10 rounded-chip bg-green-strong",
    yellow: "m-1 size-8 rotate-45 rounded-lg bg-yellow-mid",
    blue: "size-10 rounded-full bg-blue-strong",
  }[tone];
  return (
    <div className={`flex flex-col gap-2.5 rounded-card-sm p-7 ${family[tone].bg}`}>
      <span className={`block ${shape}`} aria-hidden="true" />
      <strong className="text-[19px] leading-snug">{title}</strong>
      <span className="text-small text-ink">{children}</span>
    </div>
  );
}

export function FactGrid({ facts }: { facts: { k: string; v: string }[] }) {
  return (
    <dl className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
      {facts.map((f) => (
        <div key={f.k} className="rounded-[18px] bg-neutral-soft px-[18px] py-4">
          <dt className="eyebrow text-[12px] text-ink-soft">{f.k}</dt>
          <dd className="mt-1 font-bold leading-snug">{f.v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Timeline({ items }: { items: { title: string; period: string; text?: string }[] }) {
  const dots = ["bg-green-strong", "bg-yellow-mid", "bg-blue-strong"];
  return (
    <ol className="flex flex-col">
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <li key={`${it.title}-${it.period}`} className={`flex gap-[18px] ${last ? "" : "pb-[22px]"}`}>
            <span className="flex flex-none flex-col items-center" aria-hidden="true">
              <span className={`mt-1.5 block size-4 rounded-full ${dots[i % dots.length]}`} />
              {!last && <span className="mt-1.5 block w-0.5 flex-1 bg-ink" />}
            </span>
            <span className="flex flex-col gap-0.5">
              <strong className="leading-snug">{it.title}</strong>
              <span className="text-[15px] text-ink-soft">{it.period}</span>
              {it.text && <span className="text-small">{it.text}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
