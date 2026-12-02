import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

export type ButtonVariant = "primary" | "secondary" | "outline" | "outline-dark";

const base =
  "inline-flex items-center justify-center gap-2.5 min-h-[52px] rounded-control font-semibold leading-tight no-underline cursor-pointer transition-colors";

const variants: Record<ButtonVariant, string> = {
  primary: "px-[26px] py-4 bg-blue-strong text-surface hover:bg-blue-hover",
  secondary: "px-[26px] py-4 bg-yellow-mid text-ink hover:bg-yellow-hover",
  outline: "px-6 py-3.5 border-2 border-ink text-ink",
  "outline-dark": "px-6 py-3.5 border-2 border-surface text-surface",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = ""): string {
  return `${base} ${variants[variant]} ${extra}`;
}

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href) || href.endsWith(".pdf");

export function ButtonLink({
  href,
  variant = "primary",
  icon,
  arrow = false,
  children,
  className = "",
  download,
}: {
  href: string;
  variant?: ButtonVariant;
  icon?: IconName;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
  download?: boolean;
}) {
  const content = (
    <>
      {icon && <Icon name={icon} />}
      {children}
      {arrow && <Icon name="arrow" strokeWidth={2.4} />}
    </>
  );
  const cls = buttonClass(variant, className);
  if (isExternal(href)) {
    return (
      <a href={href} className={cls} download={download || undefined}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
