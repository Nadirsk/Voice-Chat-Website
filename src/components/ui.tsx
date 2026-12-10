import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { dicts, home, localeMeta, locales, type Locale } from "@/i18n/dict";
import { legalLinks, site } from "@/lib/site";

export function Logo({ size = 40, href = "/" }: { size?: number; href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5" aria-label={`${site.name} home`} dir="ltr">
      <Image src="/brand/logo.png" alt="" width={size} height={size} priority />
      <span className="font-display text-2xl font-bold leading-none text-cream">{site.name}</span>
    </Link>
  );
}

function PlayMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 shrink-0">
      <path fill="#00a0ff" d="M3.6 1.8 13.3 12l-9.7 10.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Z" />
      <path fill="#00f076" d="M3.6 1.8c.3-.2.8-.1 1.3.2l11.5 6.9-3.1 3.1-9.7-10.2Z" />
      <path fill="#ff3a44" d="M3.6 22.2 13.3 12l3.1 3.1-11.5 6.9c-.5.3-1 .4-1.3.2Z" />
      <path fill="#ffd500" d="m16.4 8.9 3.8 2.2c.9.5.9 1.3 0 1.8l-3.8 2.2-3.1-3.1 3.1-3.1Z" />
    </svg>
  );
}

/** Store badge in Google's black style. Swap for the official badge artwork from Google's badge page before launch. */
export function PlayButton({ className = "", lang = "en" }: { className?: string; lang?: Locale }) {
  return (
    <a
      href={site.playStoreUrl}
      rel="noopener"
      dir="ltr"
      className={`inline-flex items-center gap-3 rounded-xl border border-white/30 bg-black px-5 py-2.5 text-white transition hover:border-white/60 ${className}`}
    >
      <PlayMark />
      <span className="flex flex-col leading-none">
        <span lang={lang} className="text-[11px] uppercase tracking-[0.08em] text-white/80">
          {dicts[lang].play.small}
        </span>
        <span lang="en" className="mt-1 font-sans text-[22px] font-medium tracking-tight">
          Google Play
        </span>
      </span>
    </a>
  );
}

function navFor(lang: Locale) {
  const t = dicts[lang].nav;
  return [
    { href: home(lang, "#room"), label: t.rooms },
    { href: "/hosts/", label: t.hosts },
    { href: "/coins/", label: t.coins },
    { href: "/safety/", label: t.safety },
    { href: "/contact/", label: t.contact },
  ];
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M3 12h18M12 3c2.6 2.7 3.8 5.7 3.8 9s-1.2 6.3-3.8 9c-2.6-2.7-3.8-5.7-3.8-9S9.4 5.7 12 3Z" />
    </svg>
  );
}

/** Links to the home page in every language. Each name is written in its own script. */
function LangLinks({ lang, className }: { lang: Locale; className: string }) {
  return (
    <>
      {locales.map((l) => (
        <Link
          key={l}
          href={localeMeta[l].path}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          className={`${className} ${l === lang ? "text-gold" : ""}`}
        >
          {localeMeta[l].name}
        </Link>
      ))}
    </>
  );
}

export function Header({ lang = "en" }: { lang?: Locale }) {
  const t = dicts[lang].nav;
  const nav = navFor(lang);
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Logo href={home(lang)} />
        <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] text-white/75 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="transition hover:text-gold">
              {n.label}
            </Link>
          ))}
          <details className="relative">
            <summary
              className="flex cursor-pointer list-none items-center gap-1.5 rounded-lg px-2 py-1.5 transition hover:text-gold [&::-webkit-details-marker]:hidden"
              aria-label={t.language}
            >
              <GlobeIcon />
              <span lang={lang}>{localeMeta[lang].name}</span>
            </summary>
            <div className="absolute end-0 mt-2 flex w-40 flex-col rounded-xl border border-white/10 bg-wine p-1.5 shadow-2xl">
              <LangLinks lang={lang} className="rounded-lg px-3 py-2 hover:bg-white/5" />
            </div>
          </details>
          <a href={site.playStoreUrl} rel="noopener" className="btn-gold rounded-lg px-4 py-2 font-semibold">
            {t.getApp}
          </a>
        </nav>
        <details className="relative md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-white/15 [&::-webkit-details-marker]:hidden" aria-label={t.menu}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M4 7h16M4 12h10M4 17h16" />
            </svg>
          </summary>
          <nav aria-label="Mobile" className="absolute end-0 mt-2 flex w-64 flex-col rounded-xl border border-white/10 bg-wine p-2 shadow-2xl">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-lg px-4 py-3 text-white/90 hover:bg-white/5">
                {n.label}
              </Link>
            ))}
            <p className="mt-2 flex items-center gap-1.5 border-t border-white/10 px-4 pb-1 pt-3 text-xs text-white/45">
              <GlobeIcon /> {t.language}
            </p>
            <div className="grid grid-cols-2 px-2">
              <LangLinks lang={lang} className="rounded-lg px-2 py-2 text-white/85 hover:bg-white/5" />
            </div>
            <a href={site.playStoreUrl} rel="noopener" className="btn-gold mt-2 rounded-lg px-4 py-3 text-center font-semibold">
              {t.getApp}
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function Footer({ lang = "en" }: { lang?: Locale }) {
  const year = new Date().getFullYear();
  const t = dicts[lang].footer;
  return (
    <footer className="mt-auto border-t border-white/[0.06] bg-black/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo href={home(lang)} />
          <p className="mt-4 max-w-xs text-white/60">{t.tagline}</p>
          <p lang="ur" dir="rtl" className="mt-2 text-start font-urdu text-3xl leading-[2] text-emerald" aria-hidden="true">
            محفل
          </p>
        </div>
        <FooterCol title={t.app}>
          <Link href={home(lang, "#room")}>{t.room}</Link>
          <Link href={home(lang, "#gifts")}>{t.gifts}</Link>
          <Link href="/hosts/">{t.hosts}</Link>
          <Link href="/coins/">{t.coins}</Link>
        </FooterCol>
        <FooterCol title={t.company}>
          <Link href="/about/">{t.about}</Link>
          <Link href="/contact/">{t.contact}</Link>
          <Link href="/safety/">{t.safety}</Link>
          <Link href={home(lang, "#faq")}>{t.faq}</Link>
        </FooterCol>
        <FooterCol title={t.legal}>
          {legalLinks.map((l, i) => (
            <Link key={l.href} href={l.href}>
              {t.legalLinks[i]}
            </Link>
          ))}
          {t.legalNote ? <p className="text-xs text-white/35">{t.legalNote}</p> : null}
        </FooterCol>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-white/40 sm:flex-row sm:justify-between" lang="en" dir="ltr">
          <p>
            © {year} {site.company}
          </p>
          <p>Animations: LottieFiles community (Lottie Simple License).</p>
          <p>Google Play and the Google Play logo are trademarks of Google LLC.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-display text-lg font-semibold text-cream">{title}</h2>
      <div className="flex flex-col gap-2.5 text-white/60 [&_a:hover]:text-gold">{children}</div>
    </div>
  );
}

/** Text pages: lattice header + readable column. */
export function PageShell({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro?: ReactNode;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <main className="flex-1">
      <section className="jaali border-b border-white/[0.06]">
        <div className="mx-auto max-w-3xl px-5 pb-12 pt-14 sm:pb-16 sm:pt-20">
          <h1 className="text-4xl font-bold leading-[1.05] text-cream sm:text-6xl">{title}</h1>
          {intro ? <div className="mt-5 max-w-2xl text-lg text-white/70">{intro}</div> : null}
          {updated ? <p className="mt-5 text-sm text-white/40">Last updated {updated}</p> : null}
        </div>
      </section>
      <div className="mx-auto max-w-3xl px-5 py-12">{children}</div>
    </main>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD from our own constants; `<` escaped so text can never close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Mail({ to }: { to: string }) {
  return <a href={`mailto:${to}`}>{to}</a>;
}
