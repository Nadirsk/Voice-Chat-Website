import type { Metadata } from "next";
import { dicts, localeMeta, locales, type Locale } from "@/i18n/dict";
import { site } from "@/lib/site";

/** hreflang map for the home page: every language lists all of them plus x-default (English). */
export const homeLanguages: Record<string, string> = {
  ...Object.fromEntries(locales.map((l) => [l, localeMeta[l].path])),
  "x-default": "/",
};

/** Site-wide metadata for a language's root layout. */
export function rootMetadata(lang: Locale): Metadata {
  const t = dicts[lang].meta;
  return {
    metadataBase: new URL(site.url),
    title: { default: t.title, template: `%s | ${site.name}` },
    description: t.description,
    applicationName: site.name,
    keywords: ["voice chat app", "live voice rooms", "voice party", "group voice chat", "make friends online", "audio chat rooms", "Mehfil"],
    openGraph: {
      type: "website",
      siteName: site.name,
      title: t.title,
      description: t.description,
      url: localeMeta[lang].path,
      locale: localeMeta[lang].og,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeMeta[l].og),
    },
    twitter: { card: "summary_large_image" },
  };
}

/** Home page metadata: canonical to itself, alternates to every language. */
export function homeMetadata(lang: Locale): Metadata {
  return {
    title: { absolute: dicts[lang].meta.title },
    alternates: { canonical: localeMeta[lang].path, languages: homeLanguages },
  };
}
