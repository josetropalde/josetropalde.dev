import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { load, localize } from "@/lib/content";
import { isLocale, locales, t } from "@/lib/i18n";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", variable: "--font-bricolage", axes: ["opsz"] });
const body = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-dm-sans", axes: ["opsz"] });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jetbrains", weight: ["400", "600"] });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { record } = load();
  const p = localize(record.profile, locale);
  const name = record.profile.name;
  return {
    metadataBase: new URL(record.links.site),
    title: {
      default: `${name} · ${record.profile.target_roles.map((r) => r.role).join(" & ")}`,
      template: `%s · ${name}`,
    },
    description: p.headline,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", "pt-BR": "/pt" },
    },
    openGraph: {
      title: name,
      description: p.headline,
      url: `/${locale}`,
      type: "profile",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { record } = load();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: record.profile.name,
    jobTitle: record.profile.target_role,
    url: record.links.site,
    sameAs: [record.links.github, record.links.linkedin],
    knowsAbout: Object.values(record.skills)
      .flat()
      .filter((s) => s.proof.length)
      .map((s) => s.name),
  };
  return (
    <html lang={t(locale).htmlLang} className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#conteudo"
          className="no-print sr-only rounded-control bg-blue-strong px-4 py-3 font-semibold text-surface focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
        >
          {t(locale).skip}
        </a>
        <Header locale={locale} name={record.profile.name} />
        <main id="conteudo" className="print-reset">
          {children}
        </main>
        <Footer locale={locale} record={record} />
      </body>
    </html>
  );
}
