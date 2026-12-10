import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { JsonLd, PlayButton } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Countries the app has rooms and flag gifts for. */
const countries = ["India", "Pakistan", "Bangladesh", "Afghanistan", "Saudi Arabia", "UAE", "Qatar", "Kuwait", "Egypt", "Iraq", "Jordan", "Lebanon", "Türkiye", "Algeria"];

/** Real gift names and coin prices from the app's catalogue. */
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

const roomFacts: [string, string, string][] = [
  ["8 – 15", "mic seats", "Owners pick the layout: 8, 9, 12 or 15 seats, with VIP seats up front."],
  ["Chat", "beside the voice", "Listeners who aren't on a mic still join in through room chat."],
  ["Music", "from your list", "Add your own tracks and play them into the room for everyone."],
  ["Control", "mute · remove", "Owners and admins can mute a seat or remove someone in a tap."],
];

const faqs = [
  {
    q: "Is Mehfil free?",
    a: "Yes. Joining rooms, talking on a mic, chatting and making friends costs nothing. Coins are optional and are only for gifts and cosmetic items.",
  },
  { q: "Who can join?", a: `Adults aged ${site.minAge} and over. Accounts that belong to anyone younger are closed.` },
  { q: "How do I sign in?", a: "With your phone number (we send a one-time code) or your Google account." },
  {
    q: "What are coins and diamonds?",
    a: "Coins are bought in the app and spent on gifts. When someone gifts you, you receive diamonds, which you can exchange for coins. Both stay inside Mehfil, as our Terms explain.",
  },
  {
    q: "How do I report someone?",
    a: "Open their profile (or the moment or comment), tap the menu and choose Report. You can also block them so they can't reach you.",
  },
  {
    q: "How do I delete my account?",
    a: "Me › Setting › Account and Safety › Delete account. You can also ask from our Delete Account page without the app.",
  },
];

export default function Home() {
  return (
    <main className="flex-1 overflow-x-clip">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MobileApplication",
          name: site.name,
          description: site.description,
          operatingSystem: "ANDROID",
          applicationCategory: "SocialNetworkingApplication",
          installUrl: site.playStoreUrl,
          image: `${site.url}/opengraph-image.png`,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          publisher: { "@type": "Organization", name: site.company },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />

      {/* ───────── Hero ───────── */}
      <section className="jaali">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 pb-10 pt-10 md:grid-cols-[1.1fr_1fr] md:pb-20 md:pt-16">
          <div className="relative z-10">
            <p lang="ur" dir="rtl" className="text-left font-urdu text-6xl leading-[1.9] text-emerald sm:text-7xl" aria-hidden="true">
              محفل
            </p>
            <h1 className="-mt-2 text-[44px] font-extrabold leading-[0.98] text-cream sm:text-7xl">
              Tonight&apos;s mehfil
              <br />
              <span className="text-gold-grad">is already on.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">
              Take one of the mic seats, talk with people from India, Pakistan, Bangladesh and the Gulf, and send gifts that play for the
              whole room.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PlayButton />
              <Link href="/hosts/" className="font-medium text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
                Want to host? Earn for your mic time
              </Link>
            </div>
            <p className="mt-6 text-sm text-white/45">Free on Android · {site.minAge}+ only</p>
          </div>

          <HeroStage />
        </div>

        {/* country ticker */}
        <div className="relative border-y border-gold/15 bg-black/30 py-3" aria-label="Rooms from many countries">
          <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-lg font-semibold text-gold/80">
            {[...countries, ...countries].map((c, i) => (
              <span key={i} aria-hidden={i >= countries.length} className="flex items-center gap-10">
                {c}
                <span className="text-gold/30">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Inside a room ───────── */}
      <section id="room" className="scroll-mt-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[360px_1fr] md:gap-20 md:py-28">
          <div className="relative mx-auto w-72 md:w-full">
            <RoomWithSeats />
          </div>
          <div>
            <h2 className="text-4xl font-extrabold leading-tight text-cream sm:text-5xl">A room is a stage with seats.</h2>
            <p className="mt-4 max-w-xl text-lg text-white/65">
              Sit on a mic and you&apos;re part of the conversation. Stay in the audience and you can still chat, cheer and gift.
            </p>
            <dl className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {roomFacts.map(([big, small, body]) => (
                <div key={big} className="grid gap-1 py-5 sm:grid-cols-[180px_1fr] sm:gap-6">
                  <dt>
                    <span className="block font-display text-3xl font-bold text-gold">{big}</span>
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
              From <span className="text-gold-grad">10 coins</span>
              <br />
              to 1,888,888.
            </h2>
            <p className="mt-5 max-w-md text-lg text-white/65">
              Every gift plays in the room for everyone to see. The big ones take over the whole screen, and some only unlock at higher VIP tiers.
            </p>
            <div className="mt-10 grid grid-cols-2 items-end gap-x-4 gap-y-8 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                ["gift-angel", "Angel"],
                ["gift-love_car", "Love Car"],
                ["gift-wedding", "Wedding"],
                ["gift-spaceship", "Spaceship"],
              ].map(([img, name], i) => (
                <figure key={img} className="flex flex-col items-center">
                  <div className="relative flex h-28 w-full items-end justify-center">
                    <div className="plinth absolute inset-x-0 bottom-0 h-10" />
                    <Image
                      src={`/art/${img}.webp`}
                      alt={`${name} gift`}
                      width={160}
                      height={160}
                      className="bob relative h-24 w-24 object-contain"
                      style={{ animationDelay: `${i * -1.4}s` }}
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-white/60">{name}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* price menu */}
          <div className="self-center rounded-2xl border border-gold/25 bg-ink/60 p-7 sm:p-9">
            <p className="font-display text-xl font-bold text-cream">A few from the gift panel</p>
            <ul className="mt-6 space-y-3.5">
              {giftMenu.map(([name, coins]) => (
                <li key={name} className="flex items-end text-[17px]">
                  <span className="text-white/85">{name}</span>
                  <span className="leader" aria-hidden="true" />
                  <span className="flex items-center gap-1.5 font-display font-semibold tabular-nums text-gold">
                    <Image src="/brand/coin.png" alt="" width={18} height={18} />
                    {coins.toLocaleString("en-US")}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/45">
              Prices in coins. Coin packs start at ₹99. <Link href="/coins/" className="text-gold underline underline-offset-2">See packs</Link>
            </p>
          </div>
        </div>
      </section>

      {/* ───────── Levels & VIP ───────── */}
      <section id="levels" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-[1fr_1.3fr] md:items-end">
          <h2 className="text-4xl font-extrabold leading-[1.05] text-cream sm:text-6xl">
            Lv.1 to <span className="text-gold-grad">Lv.120</span>
          </h2>
          <p className="text-lg text-white/65 md:pb-2">
            Your Wealth level rises with every coin you send and your Charm level with every gift you receive. The badge sits next to your
            name in every room, so people know who&apos;s been around.
          </p>
        </div>
        {/* staircase on wide screens, a 2-column ladder on phones */}
        <div className="mt-12 hidden items-end justify-between gap-3 sm:flex">
          {[1, 20, 40, 60, 80, 100, 120].map((n, i) => (
            <div key={n} className="flex flex-1 flex-col items-center" style={{ marginBottom: `${i * 14}px` }}>
              <Image src={`/art/wealth-${n}.webp`} alt={`Wealth level ${n} badge`} width={220} height={66} className="h-auto w-full max-w-[150px]" />
            </div>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-3 sm:hidden">
          {[1, 20, 40, 60, 80, 120].map((n) => (
            <Image key={n} src={`/art/wealth-${n}.webp`} alt={`Wealth level ${n} badge`} width={220} height={66} className="h-auto w-full" />
          ))}
        </div>

        <div className="mt-24 grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <Image
                key={n}
                src={`/art/vip-${n}.webp`}
                alt={`VIP ${n} crest`}
                width={260}
                height={260}
                className="h-auto w-full transition duration-300 hover:-translate-y-1.5 hover:scale-105"
              />
            ))}
          </div>
          <div>
            <h3 className="text-3xl font-extrabold text-cream sm:text-4xl">Eight VIP crests.</h3>
            <p className="mt-4 text-lg text-white/65">
              Each tier brings its own avatar frame, entry banner, chat bubble and name tag, plus gifts nobody below that tier can send.
            </p>
            <Image src="/art/frame-vip8.webp" alt="VIP 8 avatar frame" width={320} height={320} className="bob mt-6 w-36" />
          </div>
        </div>
      </section>

      {/* ───────── CP ───────── */}
      <section id="cp" className="scroll-mt-16 border-y border-white/[0.06] bg-[radial-gradient(ellipse_at_80%_50%,rgb(214_51_120/0.25),transparent_60%)]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-24">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl font-extrabold leading-tight text-cream sm:text-5xl">Found your person? Make it official.</h2>
            <p className="mt-5 max-w-md text-lg text-white/65">
              Pair up as a CP and both profiles wear the couple frame. The closest pairs climb the weekly CP ranking together.
            </p>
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
            <h2 className="text-4xl font-extrabold leading-tight text-cream sm:text-5xl">Good on the mic? Get paid for it.</h2>
            <p className="mt-5 max-w-md text-lg text-white/65">
              Hosts in an agency earn daily rewards for time spent seated on a mic, plus credit for the gifts their audience sends.
            </p>
            <Link href="/hosts/" className="btn-gold mt-8 inline-block rounded-lg px-6 py-3 font-semibold">
              How hosting works
            </Link>
          </div>
          <div className="rounded-2xl border border-gold/25 bg-wine p-7 sm:p-9">
            <p className="text-sm text-white/50">Daily active-time milestones</p>
            <ol className="relative mt-8 flex justify-between">
              <span className="absolute left-4 right-4 top-6 h-1 rounded bg-gradient-to-r from-gold via-gold/60 to-gold/20" aria-hidden="true" />
              {[30, 60, 120, 180].map((m) => (
                <li key={m} className="relative flex flex-col items-center">
                  <span className="btn-gold flex h-12 w-12 items-center justify-center rounded-full font-display text-lg font-bold">{m}</span>
                  <span className="mt-2 text-sm text-white/55">min</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-white/65">
              Time counts only while you&apos;re seated on a mic. Claim each milestone the same day; the count restarts at 00:00 GMT+3.
            </p>
          </div>
        </div>
      </section>

      {/* ───────── Safety + FAQ ───────── */}
      <section id="faq" className="scroll-mt-16 border-t border-white/[0.06] bg-black/30">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-[1fr_1.6fr] md:py-24">
          <div>
            <h2 className="text-4xl font-extrabold text-cream">Good to know</h2>
            <p className="mt-4 text-white/60">
              Block or report anyone from their profile. Our moderators act on reports, and anything that puts a child at risk means a permanent
              ban and a report to the authorities.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-gold">
              <Link href="/safety/" className="hover:underline">Safety center →</Link>
              <Link href="/community-guidelines/" className="hover:underline">Community guidelines →</Link>
            </div>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-semibold text-cream [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-2xl leading-none text-gold transition group-open:rotate-45" aria-hidden="true">+</span>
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
            <p lang="ur" dir="rtl" className="text-left font-urdu text-5xl leading-[2] text-emerald" aria-hidden="true">
              آؤ، بیٹھو
            </p>
            <h2 className="text-4xl font-extrabold text-cream sm:text-5xl">Come in, take a seat.</h2>
          </div>
          <PlayButton />
        </div>
      </section>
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
    <div className="relative mx-auto h-[500px] w-full max-w-[440px] sm:h-[600px]">
      <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/20 blur-3xl" />
      {hearts.map((s, i) => (
        <Image key={i} src="/art/heart.webp" alt="" width={60} height={60} className="rise pointer-events-none absolute z-20 w-10 opacity-0" style={s} />
      ))}
      <div className="absolute left-1/2 top-0 w-[62%] -translate-x-1/2 rotate-[-4deg]">
        <Phone src="/screens/room.webp" alt="A Mehfil voice room at night" priority />
      </div>
      <Image src="/art/gift-spaceship.webp" alt="" width={180} height={180} className="bob absolute -left-2 top-16 z-10 w-28 sm:w-36" style={css({ "--r": "-8deg" })} />
      <Image src="/art/gift-love_car.webp" alt="" width={120} height={120} className="bob absolute -right-1 top-[42%] z-10 w-24 sm:w-28" style={{ animationDelay: "-2s" }} />
      <Image src="/art/vip-8.webp" alt="" width={260} height={260} className="bob absolute bottom-2 left-0 z-10 w-24 sm:w-28" style={css({ animationDelay: "-3.5s", "--r": "6deg" })} />
      <Image src="/art/wealth-120.webp" alt="" width={220} height={66} className="absolute bottom-10 right-0 z-10 w-36 rotate-[4deg] sm:w-40" />
    </div>
  );
}

/**
 * The real room screen with the app's own seat art laid over its empty sky, so the seats the
 * copy talks about are visible. Seat 1 wears the VIP 8 frame; seat 3 is "speaking".
 */
function RoomWithSeats() {
  const seats = [1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <figure className="relative" aria-label="Illustration: a Mehfil room with 8 mic seats">
      <Phone src="/screens/room.webp" alt="" />
      <div className="absolute inset-x-[14%] top-[13%] grid grid-cols-4 gap-x-[5%] gap-y-1">
        {seats.map((n) => (
          <div key={n} className="flex flex-col items-center">
            <div className="relative aspect-square w-full">
              {n === 3 ? <span className="absolute inset-0 animate-ping rounded-full bg-gold/40" /> : null}
              <div
                className={`relative flex h-full w-full items-center justify-center rounded-full border ${
                  n <= 3 ? "border-gold bg-black/30" : "border-white/40 bg-[#4d2242]/60"
                }`}
              >
                {n <= 3 ? (
                  <Image src="/art/avatar.webp" alt="" width={64} height={64} className="h-[88%] w-[88%] rounded-full" />
                ) : (
                  <Image src="/art/seat.svg" alt="" width={20} height={22} className="w-[42%] opacity-80" />
                )}
              </div>
              {n === 1 ? (
                <Image src="/art/frame-vip8.webp" alt="" width={120} height={120} className="absolute left-1/2 top-1/2 w-[165%] max-w-none -translate-x-1/2 -translate-y-1/2" />
              ) : null}
            </div>
            <span className="mt-1 hidden text-xs font-semibold text-white/80 sm:block">{n === 1 ? "VIP" : n}</span>
          </div>
        ))}
      </div>
      <Image src="/art/gift-spaceship.webp" alt="" width={180} height={180} className="bob absolute -right-8 top-[46%] w-24 md:w-28" />
      <figcaption className="mt-3 text-center text-xs text-white/40">8-seat layout shown. Rooms also come in 9, 12 and 15.</figcaption>
    </figure>
  );
}

function Phone({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="rounded-[2.2rem] border border-gold/50 bg-black p-[7px] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9),0_0_0_6px_rgb(242_195_91/0.06)]">
      <Image src={src} alt={alt} width={720} height={1514} className="h-auto w-full rounded-[1.8rem]" priority={priority} />
    </div>
  );
}
