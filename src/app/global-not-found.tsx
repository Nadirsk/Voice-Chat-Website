import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/shell";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Page not found | Mehfil",
  description: "The page you are looking for doesn't exist.",
};

/** 404 for any URL outside the site (the site has two root layouts, so this one is global). */
export default function GlobalNotFound() {
  return (
    <SiteShell lang="en">
      <main className="bg-stage flex flex-1 flex-col items-center justify-center px-5 py-24 text-center">
        <p className="text-gold-grad text-7xl font-bold">404</p>
        <h1 className="mt-4 text-2xl font-semibold">This room is empty.</h1>
        <p className="mt-2 text-white/65">The page you are looking for doesn&apos;t exist.</p>
        <Link href="/" className="btn-gold mt-8 rounded-xl px-6 py-3 font-semibold">
          Back to home
        </Link>
      </main>
    </SiteShell>
  );
}
