import Link from "next/link";
import { href, routes, t, type Locale } from "@/lib/i18n";
import { Icon } from "../ui/Icon";
import { LogoMark } from "../ui/Logo";
import { LangSwitch, NavLink } from "./NavLink";

const pill =
  "inline-flex min-h-11 items-center rounded-pill px-4 py-2.5 text-small font-medium leading-tight text-ink no-underline hover:bg-neutral-soft";

export function Header({ locale, name }: { locale: Locale; name: string }) {
  const s = t(locale);
  const other: Locale = locale === "pt" ? "en" : "pt";
  const links = [
    [routes.projects, s.nav.projects],
    [routes.about, s.nav.about],
    [routes.resume, s.nav.resume],
    [routes.contact, s.nav.contact],
  ] as const;

  return (
    <header className="site-header bg-paper text-ink">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-5">
        <Link href={href(locale)} className="flex items-center gap-3 text-ink no-underline">
          <LogoMark />
          <span className="font-display text-[22px] font-bold tracking-title">{name}</span>
        </Link>
        <nav aria-label={s.nav.label} className="flex flex-wrap items-center gap-1">
          {links.map(([path, label]) => (
            <NavLink key={path} href={href(locale, path)} className={pill} activeClassName="bg-neutral font-bold!">
              {label}
            </NavLink>
          ))}
          <NavLink
            href={href(locale, routes.recruiters)}
            className="ml-2 inline-flex min-h-11 items-center gap-2 rounded-pill bg-blue-strong px-[18px] py-2.5 text-small font-semibold leading-tight text-surface no-underline hover:bg-blue-hover"
            activeClassName="bg-blue-hover!"
          >
            <Icon name="bolt" size={16} />
            {s.nav.recruiters}
          </NavLink>
          <LangSwitch
            from={locale}
            to={other}
            label={s.switchLabel}
            short={s.switchShort}
            hrefLang={t(other).htmlLang}
            className={`${pill} font-mono text-label! font-semibold!`}
          />
        </nav>
      </div>
    </header>
  );
}
