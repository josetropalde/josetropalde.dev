import { href, routes, t, type Locale } from "@/lib/i18n";
import { ButtonLink } from "./ui/Button";
import { Eyebrow } from "./ui/Tag";

export function CtaBand({ locale, variant = "full" }: { locale: Locale; variant?: "full" | "compact" }) {
  const s = t(locale).cta;
  const buttons = (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href={href(locale, routes.recruiters)} variant="secondary" icon="bolt" className="font-bold">
        {s.fastLane}
      </ButtonLink>
      <ButtonLink href={href(locale, routes.resume)} variant="outline-dark">
        {s.seeResume}
      </ButtonLink>
    </div>
  );

  if (variant === "compact") {
    return (
      <section className="on-dark flex flex-wrap items-center justify-between gap-7 rounded-[36px] bg-ink p-[clamp(32px,4vw,56px)] text-surface">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2.5">
          <Eyebrow className="text-yellow-mid">{s.compactEyebrow}</Eyebrow>
          <h2 className="font-display text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.1] tracking-heading">
            {s.compactTitle}
          </h2>
        </div>
        {buttons}
      </section>
    );
  }

  return (
    <section className="on-dark flex flex-wrap items-center justify-between gap-10 rounded-band bg-ink p-[clamp(36px,5vw,72px)] text-surface">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
        <Eyebrow className="text-yellow-mid">{s.eyebrow}</Eyebrow>
        <h2 className="font-display text-h2 font-extrabold leading-heading tracking-heading">{s.title}</h2>
        <p className="max-w-[540px] text-on-dark-soft">{s.text}</p>
        <div className="mt-2">{buttons}</div>
      </div>
      <div className="relative h-[220px] flex-[0_0_260px] max-sm:hidden" aria-hidden="true">
        <div className="absolute left-0 top-[30px] h-[150px] w-[170px] rounded-card bg-green-strong" />
        <div className="absolute left-20 top-3 size-[120px] rotate-45 rounded-[18px] bg-yellow-mid" />
        <div className="absolute bottom-0 right-0 size-[110px] rounded-full bg-blue-mid" />
      </div>
    </section>
  );
}
