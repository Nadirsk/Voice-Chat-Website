import type { ReactNode } from "react";
import { Footer, Header, JsonLd } from "@/components/ui";
import { dicts, localeMeta, type Locale } from "@/i18n/dict";
import { fontVars } from "@/lib/fonts";
import { site } from "@/lib/site";

const skip: Record<Locale, string> = { en: "Skip to content", ur: "مواد پر جائیں", hi: "सामग्री पर जाएँ", ar: "انتقل إلى المحتوى" };

/** <html> and <body> for every root layout: language, direction, fonts, header and footer. */
export function SiteShell({ lang, children }: { lang: Locale; children: ReactNode }) {
  return (
    <html lang={lang} dir={localeMeta[lang].dir} className={`${fontVars} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${site.url}/#org`,
              name: site.company,
              url: site.url,
              logo: `${site.url}/brand/logo.png`,
              email: site.supportEmail,
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${site.url}/#website`,
              name: site.name,
              url: `${site.url}${localeMeta[lang].path}`,
              inLanguage: lang,
              description: dicts[lang].meta.description,
              publisher: { "@id": `${site.url}/#org` },
            },
          ]}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
        >
          {skip[lang]}
        </a>
        <Header lang={lang} />
        <div id="main" className="flex flex-1 flex-col">
          {children}
        </div>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
