import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/shell";
import { isOtherLocale, otherLocales } from "@/i18n/dict";
import { rootMetadata } from "@/lib/seo";
import "../globals.css";

/** Only the translated home pages live here: /ur/, /hi/, /ar/. */
export const dynamicParams = false;
export function generateStaticParams() {
  return otherLocales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#12050d",
  colorScheme: "dark",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isOtherLocale(lang) ? rootMetadata(lang) : {};
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isOtherLocale(lang)) notFound();
  return <SiteShell lang={lang}>{children}</SiteShell>;
}
