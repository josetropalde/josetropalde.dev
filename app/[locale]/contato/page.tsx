import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCard } from "@/components/cards/InfoCards";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/Tag";
import { host, load, localize } from "@/lib/content";
import { isLocale, routes, t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const s = t(locale).contact;
  return pageMetadata(locale, routes.contact, s.title, s.lead);
}

export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const s = t(locale).contact;
  const { record } = load();
  const { links } = record;
  const p = localize(record.profile, locale);
  const info = localize(record.contact, locale);

  return (
    <div className="container-page flex flex-col gap-12 pb-[112px] pt-[72px]">
      <div className="flex max-w-[720px] flex-col gap-4">
        <Eyebrow>{s.eyebrow}</Eyebrow>
        <h1 className="font-display text-[clamp(44px,6vw,72px)] font-extrabold leading-[1.02] tracking-display">{s.title}</h1>
        <p className="text-lead text-ink-soft">{s.lead}</p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
        {links.email && (
          <ContactCard
            href={`mailto:${links.email}`}
            tone="green"
            icon="mail"
            iconBox="bg-green-strong text-surface"
            name={s.email}
            address={links.email}
            action={s.write}
          />
        )}
        <ContactCard
          href={links.github}
          tone="yellow"
          icon="code"
          iconBox="bg-ink text-yellow-mid"
          name="GitHub"
          address={host(links.github)}
          action={s.seeCode}
        />
        <ContactCard
          href={links.linkedin}
          tone="blue"
          icon="briefcase"
          iconBox="bg-blue-strong text-surface"
          name="LinkedIn"
          address={host(links.linkedin).replace(/^linkedin\.com\//, "")}
          action={s.connect}
        />
      </div>

      <div className="flex flex-wrap gap-x-8 gap-y-3 text-small text-ink-soft">
        <span className="inline-flex items-center gap-2">
          <Icon name="clock" className="text-green-strong" />
          {info.response_time}
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon name="pin" className="text-green-strong" />
          {[p.location, info.timezone].filter(Boolean).join(" · ")}
        </span>
      </div>

      <CtaBand locale={locale} variant="compact" />
    </div>
  );
}
