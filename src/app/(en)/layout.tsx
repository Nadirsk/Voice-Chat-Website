import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/shell";
import { rootMetadata } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = rootMetadata("en");

export const viewport: Viewport = {
  themeColor: "#12050d",
  colorScheme: "dark",
};

/** English: the home page at "/" plus every policy and info page. */
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
