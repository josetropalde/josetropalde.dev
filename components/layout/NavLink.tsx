"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function NavLink({
  href,
  className,
  activeClassName,
  children,
}: {
  href: string;
  className: string;
  activeClassName: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={`${className} ${active ? activeClassName : ""}`}>
      {children}
    </Link>
  );
}

export function LangSwitch({
  from,
  to,
  label,
  short,
  hrefLang,
  className,
}: {
  from: string;
  to: string;
  label: string;
  short: string;
  hrefLang: string;
  className: string;
}) {
  const pathname = usePathname();
  const target = pathname.replace(new RegExp(`^/${from}(?=/|$)`), `/${to}`);
  return (
    <Link href={target} hrefLang={hrefLang} lang={hrefLang} aria-label={label} title={label} className={className}>
      {short}
    </Link>
  );
}
