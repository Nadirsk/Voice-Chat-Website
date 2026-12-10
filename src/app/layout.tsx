import type { Metadata, Viewport } from "next";
import { Baloo_2, Gulzar, Mukta } from "next/font/google";
import { Footer, Header, JsonLd } from "@/components/ui";
import { site } from "@/lib/site";
import "./globals.css";

const baloo = Baloo_2({ variable: "--font-baloo", subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });
const mukta = Mukta({ variable: "--font-mukta", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
// Only the word محفل uses it, so it is not preloaded.
const gulzar = Gulzar({ variable: "--font-gulzar", subsets: ["arabic"], weight: "400", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: Live Voice Chat Rooms, Gifts & Friends`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "voice chat app",
    "live voice rooms",
    "voice party",
    "group voice chat",
    "make friends online",
    "audio chat rooms",
    "Mehfil",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}: Live Voice Chat Rooms`,
    description: site.description,
    url: "/",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#12050d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${baloo.variable} ${mukta.variable} ${gulzar.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.company,
            url: site.url,
            logo: `${site.url}/brand/logo.png`,
            email: site.supportEmail,
          }}
        />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <Header />
        <div id="main" className="flex flex-1 flex-col">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
