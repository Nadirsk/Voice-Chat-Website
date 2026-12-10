import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/home";
import { isOtherLocale } from "@/i18n/dict";
import { homeMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isOtherLocale(lang) ? homeMetadata(lang) : {};
}

export default async function LangHome({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isOtherLocale(lang)) notFound();
  return <HomePage lang={lang} />;
}
