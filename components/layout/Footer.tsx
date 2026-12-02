import Link from "next/link";
import type { SiteRecord } from "@/lib/content";
import { href, routes, t, type Locale } from "@/lib/i18n";
import { Eyebrow } from "../ui/Tag";

const link = "text-ink no-underline hover:underline";

export function Footer({ locale, record }: { locale: Locale; record: SiteRecord }) {
  const s = t(locale);
  const { links, profile } = record;
  return (
    <footer className="site-footer bg-paper text-small text-ink">
      <div className="container-page pb-10">
        <div className="flex flex-wrap justify-between gap-10 border-t-2 border-ink pt-10">
          <div className="flex max-w-[360px] flex-col gap-2.5">
            <span className="font-display text-[22px] font-bold tracking-title">{profile.name}</span>
            <span className="leading-normal text-ink-soft">{s.footer.tagline}</span>
          </div>
          <div className="flex flex-wrap gap-14">
            <nav aria-label={s.footer.label} className="flex flex-col gap-2">
              <Eyebrow className="text-tag text-ink-soft">{s.footer.navigate}</Eyebrow>
              <Link className={link} href={href(locale, routes.projects)}>{s.nav.projects}</Link>
              <Link className={link} href={href(locale, routes.about)}>{s.nav.about}</Link>
              <Link className={link} href={href(locale, routes.resume)}>{s.nav.resume}</Link>
              <Link className={link} href={href(locale, routes.recruiters)}>{s.nav.recruiters}</Link>
            </nav>
            <div className="flex flex-col gap-2">
              <Eyebrow className="text-tag text-ink-soft">{s.footer.contact}</Eyebrow>
              {links.email && (
                <a className={link} href={`mailto:${links.email}`}>
                  {links.email}
                </a>
              )}
              <a className={link} href={links.github}>GitHub</a>
              <a className={link} href={links.linkedin}>LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-3 text-label text-ink-soft">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>{s.footer.madeIn}</span>
        </div>
      </div>
    </footer>
  );
}
