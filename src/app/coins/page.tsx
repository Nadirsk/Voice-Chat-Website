import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/ui";
import { coinPacks, firstRecharge, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Coins & Pricing",
  description: `${site.name} is free to use. Optional coin packs for gifts and items, with prices in Indian rupees.`,
  alternates: { canonical: "/coins/" },
};

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function CoinsPage() {
  return (
    <PageShell
      title="Coins & Pricing"
      intro={`${site.name} is free to download and free to use. Coins are optional: you only need them if you want to send gifts or buy items.`}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {coinPacks.map((p) => (
          <div key={p.name} className="card relative p-6">
            {"badge" in p ? (
              <span className="btn-gold absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold">{p.badge}</span>
            ) : null}
            <p className="text-sm uppercase tracking-wider text-white/60">{p.name}</p>
            <p className="mt-3 flex items-center gap-2 text-3xl font-bold text-white">
              <Image src="/brand/coin.png" alt="" width={32} height={32} />
              {p.coins.toLocaleString("en-IN")}
            </p>
            <p className="mt-1 h-5 text-sm text-gold">{p.bonus ? `+ ${p.bonus.toLocaleString("en-IN")} bonus coins` : ""}</p>
            <p className="mt-4 text-2xl font-semibold text-gold-grad">{inr(p.price)}</p>
          </div>
        ))}
      </div>
      <div className="card mt-5 flex flex-wrap items-center justify-between gap-4 border-gold/50 p-6">
        <div>
          <p className="font-semibold text-white">First recharge offer</p>
          <p className="text-sm text-white/65">
            {firstRecharge.coins} + {firstRecharge.bonus} bonus coins on your first purchase only.
          </p>
        </div>
        <p className="text-2xl font-semibold text-gold-grad">{inr(firstRecharge.price)}</p>
      </div>

      <article className="prose-legal mt-10">
        <h2>How coins work</h2>
        <ul>
          <li>Buy coins in the app from Me › Wallet › Recharge. Coins are added to your balance instantly.</li>
          <li>Spend coins on gifts in rooms and moments, store items (frames, entrance effects, profile cards) and VIP.</li>
          <li>When someone sends you a gift you receive diamonds, which you can exchange for coins in the Wallet.</li>
          <li>Coins and diamonds are virtual items with no cash value. See our <Link href="/terms/">Terms of Service</Link>.</li>
        </ul>
        <h2>Payment methods</h2>
        <p>
          Google Play billing, plus cards, UPI, net banking and wallets through our payment gateway where available. We never see or store
          your card or UPI details.
        </p>
        <h2>Prices</h2>
        <p>
          Prices are in Indian rupees and include applicable taxes. The price shown in the app at checkout is the one you pay; it may differ
          slightly in other countries or during promotions.
        </p>
        <h2>Problems with a purchase</h2>
        <p>
          If coins don&apos;t arrive or you were charged twice, see our <Link href="/refund-policy/">Refund &amp; Cancellation Policy</Link>.
        </p>
      </article>
    </PageShell>
  );
}
