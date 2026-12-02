import type { ReactNode } from "react";
import { family, type Family } from "@/lib/family";

export function Tag({
  tone = "neutral",
  size = "sm",
  children,
  className = "",
}: {
  tone?: Family | "highlight" | "white";
  size?: "sm" | "md";
  children: ReactNode;
  className?: string;
}) {
  const colors =
    tone === "highlight"
      ? "bg-yellow-mid text-ink font-bold"
      : tone === "white"
        ? "bg-surface text-green-text font-bold"
        : `${family[tone].bg} ${family[tone].text} font-semibold`;
  const sizing = size === "md" ? "px-3.5 py-1 text-label" : "px-3 py-1 text-tag";
  return <span className={`inline-flex items-center rounded-pill leading-normal ${sizing} ${colors} ${className}`}>{children}</span>;
}

export function StatusBadge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 self-start rounded-pill bg-green-pastel py-2 pl-3 pr-4 text-[15px] font-semibold leading-snug text-green-text ${className}`}
    >
      <span className="block size-2.5 flex-none rounded-full bg-green-strong" aria-hidden="true" />
      {children}
    </span>
  );
}

export function StackChip({ daily = false, children }: { daily?: boolean; children: ReactNode }) {
  return (
    <span
      className={`inline-flex rounded-chip px-4 py-2 font-mono text-[15px] leading-normal ${
        daily ? "bg-green-pastel" : "border-2 border-neutral bg-surface"
      }`}
    >
      {children}
    </span>
  );
}

export function Eyebrow({
  children,
  className = "text-green-text",
  as: Tag = "span",
}: {
  children: ReactNode;
  className?: string;
  as?: "span" | "p" | "h2" | "h3" | "dt";
}) {
  return <Tag className={`eyebrow block ${className}`}>{children}</Tag>;
}
