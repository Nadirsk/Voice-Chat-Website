import type { Metadata } from "next";
import Link from "next/link";
import { Mail, PageShell } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Community Guidelines",
  description: `How to behave in ${site.name} rooms, chats and moments, and what happens when someone breaks the rules.`,
  alternates: { canonical: "/community-guidelines/" },
};

const rules: [string, string[]][] = [
  [
    "Respect everyone",
    [
      "No harassment, bullying, threats, stalking or unwanted sexual comments.",
      "No hate speech or insults based on religion, caste, ethnicity, nationality, gender, sexuality or disability.",
      "Don't pressure anyone to send gifts, coins or personal information.",
    ],
  ],
  [
    "Keep it clean",
    [
      "No nudity, sexual acts or sexual services, in voice, text, photos, room covers or profile pictures.",
      "No graphic violence, gore or animal cruelty.",
      "No promotion of terrorism, extremist groups, self-harm, suicide or illegal drugs.",
    ],
  ],
  [
    "Protect children",
    [
      `${site.name} is ${site.minAge}+ only.`,
      "Zero tolerance for any content or behaviour that sexualises, grooms or exploits minors. Accounts are banned permanently and reported to the authorities.",
    ],
  ],
  [
    "Be real and honest",
    [
      "Don't impersonate other people, staff, hosts or brands.",
      "No scams, phishing, fake giveaways or requests for money or bank details.",
      "No spam, advertising or links to other apps without permission.",
    ],
  ],
  [
    "Play fair",
    [
      "No bots, scripts, multiple accounts or exploits to farm coins, diamonds, levels or rankings.",
      "No buying or selling of accounts, coins or diamonds outside the official channels.",
      "No gambling or betting with coins, diamonds or gifts.",
    ],
  ],
  [
    "Respect privacy",
    [
      "Don't share anyone's phone number, address, photos or other personal details without consent.",
      "Don't record or broadcast people in a room without their permission.",
    ],
  ],
];

export default function GuidelinesPage() {
  return (
    <PageShell
      title="Community Guidelines"
      intro={`${site.name} is a place to talk, laugh and make friends. These rules keep it that way for everyone.`}
      updated={site.legalUpdated}
    >
      <div className="divide-y divide-white/10 border-y border-white/10">
        {rules.map(([title, items], i) => (
          <section key={title} className="grid gap-2 py-7 sm:grid-cols-[56px_1fr]">
            <span className="font-display text-3xl font-bold text-gold/60">{String(i + 1).padStart(2, "0")}</span>
            <div>
            <h2 className="text-2xl font-bold text-cream">{title}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-white/75 marker:text-gold">
              {items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            </div>
          </section>
        ))}
      </div>
      <article className="prose-legal mt-10">
        <h2>Room owners and admins</h2>
        <p>
          If you own or manage a room, you are responsible for keeping it within these guidelines. Use mute and remove to deal with problems,
          and report serious cases to us.
        </p>
        <h2>What happens if you break the rules</h2>
        <p>
          Depending on how serious it is, we may remove content, warn you, mute you, restrict features, remove rewards, or suspend or
          permanently ban your account. Serious harm and anything involving children is reported to the authorities.
        </p>
        <h2>Report it</h2>
        <p>
          Use Report on a profile, moment or comment in the app, or block the person. You can also e-mail <Mail to={site.supportEmail} />.
          For child-safety concerns write to <Mail to={site.safetyEmail} />. These guidelines are part of our <Link href="/terms/">Terms of Service</Link>.
        </p>
      </article>
    </PageShell>
  );
}
