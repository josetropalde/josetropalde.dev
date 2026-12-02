import type { Metadata } from "next";
import type { Locale } from "./i18n";

export function pageMetadata(locale: Locale, path: string, title: string, description?: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { en: `/en${path}`, "pt-BR": `/pt${path}` },
    },
    openGraph: { title, description, url: `/${locale}${path}` },
  };
}
