import type { Metadata } from "next";
import Image from "next/image";
import { Mail, PageShell, PlayButton } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hosts & Agencies",
  description: `Become a ${site.name} host or start an agency. Keep rooms lively and earn rewards for time on the mic and gifts received.`,
  alternates: { canonical: "/hosts/" },
};

const perks = [
  ["Active-time rewards", "Earn daily milestone rewards for time spent on a mic seat in a room."],
  ["Gift income", "Gifts your audience sends become diamonds, which count towards your host targets."],
  ["Recognition", "Host badges, rankings and the chance to be featured on Home and in events."],
  ["Agency support", "Your agency helps you grow, plans your schedule and handles your payouts."],
];

export default function HostsPage() {
  return (
    <PageShell
      title="Hosts & Agencies"
      intro={`Hosts are the heart of ${site.name}. If you love keeping a conversation going, you can earn rewards for it.`}
    >
      <div className="grid items-center gap-10 md:grid-cols-[1fr_220px]">
        <dl className="divide-y divide-white/10 border-y border-white/10">
          {perks.map(([t, b]) => (
            <div key={t} className="py-5">
              <dt className="font-display text-xl font-bold text-gold">{t}</dt>
              <dd className="mt-1 text-white/70">{b}</dd>
            </div>
          ))}
        </dl>
        <div className="mx-auto w-52 rounded-[2.2rem] border border-gold/50 bg-black p-[7px]">
          <Image src="/screens/host-reward.webp" alt="Host Reward screen in the app" width={720} height={1514} className="h-auto w-full rounded-[1.6rem]" />
        </div>
      </div>

      <article className="prose-legal mt-12">
        <h2>How to become a host</h2>
        <ol>
          <li>Download {site.name} and complete your profile with a clear photo.</li>
          <li>Join an agency using the invite or code your agency gives you, from Me in the app.</li>
          <li>Go live: take a seat in a room, chat with people and keep the room friendly.</li>
          <li>Track your active time and targets on the Host Reward page, and claim rewards each day.</li>
        </ol>
        <h2>Start an agency</h2>
        <p>
          Agencies recruit and support hosts and earn a share of their team&apos;s results. To apply, e-mail <Mail to={site.supportEmail} /> with
          your name, country, how many hosts you work with and how to reach you.
        </p>
        <h2>Rules</h2>
        <ul>
          <li>Rewards are only for genuine activity. Self-gifting, fake accounts or idle seats lead to rewards being removed and accounts banned.</li>
          <li>Hosts must follow the Community Guidelines at all times, including no sexual content and no requests for money.</li>
          <li>Reward rates, targets and payout schedules are shown in the app and may change.</li>
          <li>Hosts must be {site.minAge} or over.</li>
        </ul>
      </article>
      <div className="mt-10">
        <PlayButton />
      </div>
    </PageShell>
  );
}
