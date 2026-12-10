import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { GiftStage } from "@/components/gift-stage";
import { RoomDemo } from "@/components/room-demo";
import { StickyInstall } from "@/components/sticky-install";
import { Tilt } from "@/components/tilt";
import { JsonLd, PlayButton } from "@/components/ui";
import { dicts, localeMeta, type Locale } from "@/i18n/dict";
import { proof, site } from "@/lib/site";

/** Real gift names and coin prices from the app's catalogue (names as they appear in the app). */
const giftMenu: [string, number][] = [
  ["Crystal Apple", 10],
  ["Rose Bouquet", 299],
  ["LOVE", 520],
  ["Teddy Love", 1314],
  ["Gold Lambo", 25000],
  ["Private Plane", 60000],
  ["Gold Treasure", 99999],
  ["Divine Dragon", 1888888],
];

const proofWords: Record<Locale, { reviews: string; downloads: string }> = {
  en: { reviews: "reviews", downloads: "downloads" },
  ur: { reviews: "ریویوز", downloads: "ڈاؤن لوڈز" },
  hi: { reviews: "रिव्यू", downloads: "डाउनलोड" },
  ar: { reviews: "تقييم", downloads: "تنزيل" },
};

const n = (x: number) => x.toLocaleString("en-US");

export function HomePage({ lang }: { lang: Locale }) {
  const t = dicts[lang];
  const pageUrl = `${site.url}${localeMeta[lang].path}`;

  return (
    <main className="flex-1 overflow-x-clip">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MobileApplication",
          name: site.name,
          url: pageUrl,
          description: t.meta.description,
          inLanguage: lang,
          operatingSystem: "ANDROID",
          applicationCategory: "SocialNetworkingApplication",
          installUrl: site.playStoreUrl,
          image: `${site.url}/opengraph-image.jpg`,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          publisher: { "@type": "Organization", name: site.company },
          ...(proof.rating && proof.reviews
            ? { aggregateRating: { "@type": "AggregateRating", ratingValue: proof.rating, ratingCount: proof.reviews, bestRating: 5 } }
            : {}),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: lang,
          mainEntity: t.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />

      {/* ───────── Hero ───────── */}
      <section id="hero" className="jaali">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 pb-10 pt-10 md:grid-cols-[1.1fr_1fr] md:pb-20 md:pt-16">
          <div className="relative z-10">
            <p lang="ur" dir="rtl" className="text-start font-urdu text-6xl leading-[1.9] text-emerald sm:text-7xl" aria-hidden="true">
              محفل
            </p>
            <h1 className="hero-h1 -mt-2 text-[44px] font-extrabold leading-[0.98] text-cream sm:text-7xl">
              {t.hero.h1a}
              <br />
              <span className="text-gold-grad">{t.hero.h1b}</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">{t.hero.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PlayButton lang={lang} />
              <Link href="/hosts/" className="font-medium text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
                {t.hero.hostLink}
              </Link>
            </div>
            <p className="mt-6 text-sm text-white/45">{t.hero.small}</p>
            {proof.rating || proof.downloads ? (
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/70">
                {proof.rating ? (
                  <span className="flex items-center gap-1.5">
                    <span className="text-gold" aria-hidden="true">
                      ★
                    </span>
                    <span dir="ltr" className="font-semibold text-cream">
                      {proof.rating.toFixed(1)}
                    </span>
                    {proof.reviews ? (
                      <span>
                        · <span dir="ltr">{n(proof.reviews)}</span> {proofWords[lang].reviews}
                      </span>
                    ) : null}
                  </span>
                ) : null}
                {proof.downloads ? (
                  <span>
                    <span dir="ltr" className="font-semibold text-cream">
                      {proof.downloads}
                    </span>{" "}
                    {proofWords[lang].downloads}
                  </span>
                ) : null}
              </p>
            ) : null}
          </div>

          <HeroStage />
        </div>

        {/* country ticker; always scrolls the same way, whatever the page direction */}
        <div className="relative border-y border-gold/15 bg-black/30 py-3" dir="ltr">
          <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-lg font-semibold text-gold/80" lang={lang}>
            {[...t.countries, ...t.countries].map((c, i) => (
              <span key={i} aria-hidden={i >= t.countries.length} className="flex items-center gap-10">
                {c}
                <span className="text-gold/30" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Inside a room (interactive) ───────── */}
      <section id="room" className="scroll-mt-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[360px_1fr] md:gap-20 md:py-28">
          <div className="relative mx-auto w-72 md:w-full">
            <RoomDemo t={t.room} names={t.gifts.names} />
          </div>
          <div>
            <h2 className="text-4xl font-extrabold leading-tight text-cream sm:text-5xl">{t.room.title}</h2>
            <p className="mt-4 max-w-xl text-lg text-white/65">{t.room.sub}</p>
            <dl className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {t.room.facts.map(([big, small, body]) => (
                <div key={big} className="grid gap-1 py-5 sm:grid-cols-[180px_1fr] sm:gap-6">
                  <dt>
                    <span className="block font-display text-3xl font-bold text-gold">
                      <bdi>{big}</bdi>
                    </span>
                    <span className="text-sm text-white/45">{small}</span>
                  </dt>
                  <dd className="self-center text-white/75">{body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ───────── Gifts ───────── */}
      <section id="gifts" className="relative scroll-mt-16 overflow-hidden bg-wine">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <h2 className="text-4xl font-extrabold leading-[1.05] text-cream sm:text-6xl">
              {t.gifts.pre}
              <span className="text-gold-grad">{t.gifts.gold}</span>
              {t.gifts.post}
              <br />
              {t.gifts.line2}
            </h2>
            <p className="mt-5 max-w-md text-lg text-white/65">{t.gifts.sub}</p>
            <div className="mt-10">
              <GiftStage names={t.gifts.names} />
            </div>
          </div>

          {/* price menu */}
          <div className="self-center rounded-2xl border border-gold/25 bg-ink/60 p-7 sm:p-9">
            <p className="font-display text-xl font-bold text-cream">{t.gifts.menuTitle}</p>
            <ul className="mt-6 space-y-3.5">
              {giftMenu.map(([name, coins]) => (
                <li key={name} className="flex items-end text-[17px]">
                  <span lang="en" className="text-white/85">
                    {name}
                  </span>
                  <span className="leader" aria-hidden="true" />
                  <span dir="ltr" className="flex items-center gap-1.5 font-display font-semibold tabular-nums text-gold">
                    <Image src="/brand/coin.png" alt="" width={18} height={18} />
                    {n(coins)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/45">
              {t.gifts.menuNote}{" "}
              <Link href="/coins/" className="text-gold underline underline-offset-2">
                {t.gifts.seePacks}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ───────── Levels & VIP ───────── */}
      <section id="levels" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-[1fr_1.3fr] md:items-end">
          <h2 className="text-4xl font-extrabold leading-[1.05] text-cream sm:text-6xl">
            {t.levels.pre}
            <span className="text-gold-grad" dir="ltr">
              {t.levels.gold}
            </span>
            {t.levels.post}
          </h2>
          <p className="text-lg text-white/65 md:pb-2">{t.levels.sub}</p>
        </div>
        {/* staircase on wide screens, a 2-column ladder on phones */}
        <div className="mt-12 hidden items-end justify-between gap-3 sm:flex">
          {[1, 20, 40, 60, 80, 100, 120].map((lv, i) => (
            <div key={lv} className="flex flex-1 flex-col items-center" style={{ marginBottom: `${i * 14}px` }}>
              <Image src={`/art/wealth-${lv}.webp`} alt={`Wealth level ${lv} badge`} width={220} height={66} className="h-auto w-full max-w-[150px]" />
            </div>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-3 sm:hidden">
          {[1, 20, 40, 60, 80, 120].map((lv) => (
            <Image key={lv} src={`/art/wealth-${lv}.webp`} alt={`Wealth level ${lv} badge`} width={220} height={66} className="h-auto w-full" />
          ))}
        </div>

        <div className="mt-24 grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((v) => (
              <Image
                key={v}
                src={`/art/vip-${v}.webp`}
                alt={`VIP ${v} crest`}
                width={260}
                height={260}
                className="h-auto w-full transition duration-300 hover:-translate-y-1.5 hover:scale-105"
              />
            ))}
          </div>
          <div>
            <h3 className="text-3xl font-extrabold text-cream sm:text-4xl">{t.levels.vipTitle}</h3>
            <p className="mt-4 text-lg text-white/65">{t.levels.vipSub}</p>
            <Image src="/art/frame-vip8.webp" alt="VIP 8 avatar frame" width={320} height={320} className="bob mt-6 w-36" />
          </div>
        </div>
      </section>

      {/* ───────── CP ───────── */}
      <section id="cp" className="scroll-mt-16 border-y border-white/[0.06] bg-[radial-gradient(ellipse_at_80%_50%,rgb(214_51_120/0.25),transparent_60%)]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-24">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl font-extrabold leading-tight text-cream sm:text-5xl">{t.cp.title}</h2>
            <p className="mt-5 max-w-md text-lg text-white/65">{t.cp.sub}</p>
          </div>
          <div className="order-1 flex justify-center md:order-2">
            <div className="relative">
              <Image src="/art/cp-frame.webp" alt="CP couple avatar frame" width={320} height={320} className="w-56 sm:w-72" />
              <Image src="/art/heart.webp" alt="" width={120} height={120} className="bob absolute -left-10 bottom-4 w-20" style={css({ "--r": "-12deg" })} />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Hosts ───────── */}
      <section id="hosting" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:items-center">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight text-cream sm:text-5xl">{t.hosts.title}</h2>
            <p className="mt-5 max-w-md text-lg text-white/65">{t.hosts.sub}</p>
            <Link href="/hosts/" className="btn-gold mt-8 inline-block rounded-lg px-6 py-3 font-semibold">
              {t.hosts.cta}
            </Link>
          </div>
          <div className="rounded-2xl border border-gold/25 bg-wine p-7 sm:p-9">
            <p className="text-sm text-white/50">{t.hosts.track}</p>
            <ol className="relative mt-8 flex justify-between">
              <span
                className="absolute left-4 right-4 top-6 h-1 rounded bg-gradient-to-r from-gold via-gold/60 to-gold/20 rtl:bg-gradient-to-l"
                aria-hidden="true"
              />
              {[30, 60, 120, 180].map((m) => (
                <li key={m} className="relative flex flex-col items-center">
                  <span className="btn-gold flex h-12 w-12 items-center justify-center rounded-full font-display text-lg font-bold">{m}</span>
                  <span className="mt-2 text-sm text-white/55">{t.hosts.min}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-white/65">{t.hosts.note}</p>
          </div>
        </div>
      </section>

      {/* ───────── Safety + FAQ ───────── */}
      <section id="faq" className="scroll-mt-16 border-t border-white/[0.06] bg-black/30">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-[1fr_1.6fr] md:py-24">
          <div>
            <h2 className="text-4xl font-extrabold text-cream">{t.faq.title}</h2>
            <p className="mt-4 text-white/60">{t.faq.safety}</p>
            <div className="mt-5 flex flex-col gap-2 text-gold">
              <Link href="/safety/" className="hover:underline">
                {t.faq.safetyLink} {t.arrow}
              </Link>
              <Link href="/community-guidelines/" className="hover:underline">
                {t.faq.guidelinesLink} {t.arrow}
              </Link>
            </div>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {t.faq.items.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-semibold text-cream [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-2xl leading-none text-gold transition group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-white/65">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Closing ───────── */}
      <section className="jaali">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 md:flex-row md:items-center md:justify-between">
          <div>
            <p
              lang={t.closing.kickerScript}
              dir="rtl"
              className={`text-start text-5xl leading-[2] text-emerald ${t.closing.kickerScript === "ur" ? "font-urdu" : "font-arabic"}`}
              aria-hidden="true"
            >
              {t.closing.kicker}
            </p>
            <h2 className="text-4xl font-extrabold text-cream sm:text-5xl">{t.closing.title}</h2>
          </div>
          <PlayButton lang={lang} />
        </div>
      </section>

      <StickyInstall text={t.sticky.text} button={t.sticky.button} href={site.playStoreUrl} />
    </main>
  );
}

/** Inline style that may carry CSS custom properties (--r, --dx) used by the keyframes. */
function css(o: Record<string, string | undefined>): CSSProperties {
  return o as unknown as CSSProperties;
}

function HeroStage() {
  const hearts = [
    { left: "8%", bottom: "8%", animationDelay: "0s", "--dx": "-30px" },
    { left: "22%", bottom: "2%", animationDelay: "-2.5s", "--dx": "20px" },
    { right: "10%", bottom: "6%", animationDelay: "-4.5s", "--dx": "-20px" },
    { right: "26%", bottom: "0%", animationDelay: "-1.2s", "--dx": "35px" },
  ].map((h) => css(h));
  return (
    <div className="relative mx-auto h-[500px] w-full max-w-[440px] sm:h-[600px]" dir="ltr">
      <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/20 blur-3xl" />
      {hearts.map((s, i) => (
        <Image key={i} src="/art/heart.webp" alt="" width={60} height={60} className="rise pointer-events-none absolute z-20 w-10 opacity-0" style={s} />
      ))}
      <Tilt className="absolute left-1/2 top-0 w-[62%] -translate-x-1/2">
        <Phone src="/screens/room.webp" alt="A Mehfil voice room at night" priority />
      </Tilt>
      <Image src="/art/gift-spaceship.webp" alt="" width={180} height={180} className="bob absolute -left-2 top-16 z-10 w-28 sm:w-36" style={css({ "--r": "-8deg" })} />
      <Image src="/art/gift-love_car.webp" alt="" width={120} height={120} className="bob absolute -right-1 top-[42%] z-10 w-24 sm:w-28" style={{ animationDelay: "-2s" }} />
      <Image src="/art/vip-8.webp" alt="" width={260} height={260} className="bob absolute bottom-2 left-0 z-10 w-24 sm:w-28" style={css({ animationDelay: "-3.5s", "--r": "6deg" })} />
      <Image src="/art/wealth-120.webp" alt="" width={220} height={66} className="absolute bottom-10 right-0 z-10 w-36 rotate-[4deg] sm:w-40" />
    </div>
  );
}

function Phone({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="phone-edge rounded-[2.2rem] border border-gold/50 bg-black p-[7px] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9),0_0_0_6px_rgb(242_195_91/0.06)]">
      <Image src={src} alt={alt} width={720} height={1514} className="h-auto w-full rounded-[1.8rem]" priority={priority} sizes="(min-width: 640px) 273px, 62vw" />
    </div>
  );
}
