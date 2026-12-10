import type { Metadata } from "next";
import Link from "next/link";
import { Mail, PageShell } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Safety Center",
  description: `Tools and tips to stay safe on ${site.name}: report, block, room controls and how to reach our team.`,
  alternates: { canonical: "/safety/" },
};

const tools = [
  ["Report", "Report a profile, moment or comment from its menu. Reports go to our moderators."],
  ["Block", "Block someone from their profile. They can no longer message you, and you can manage the list in Setting › Blacklist."],
  ["Room controls", "Room owners and admins can mute a mic, mute someone in chat or remove them from the room."],
  ["Private profile info", "Only share what you want on your profile. Your phone number and e-mail are never shown to other users."],
];

const tips = [
  "Never share your password, one-time codes, bank details or home address.",
  `${site.name} staff will never ask for your password or code.`,
  "Be careful with anyone who asks for money, coins or gifts in return for a favour, or pushes you to move to another app.",
  "Only buy coins inside the app. Coins bought from strangers may be stolen and can be removed.",
  "If something feels wrong, leave the room, block and report.",
];

export default function SafetyPage() {
  return (
    <PageShell
      title="Safety Center"
      intro={`We want everyone to feel comfortable in a ${site.name} room. Here is how to protect yourself and get help.`}
    >
      <dl className="divide-y divide-white/10 border-y border-white/10">
        {tools.map(([t, b]) => (
          <div key={t} className="grid gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
            <dt className="font-display text-xl font-bold text-gold">{t}</dt>
            <dd className="text-white/75">{b}</dd>
          </div>
        ))}
      </dl>
      <article className="prose-legal mt-10">
        <h2>Stay safe</h2>
        <ul>
          {tips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <h2>Our policies</h2>
        <ul>
          <li><Link href="/community-guidelines/">Community Guidelines</Link></li>
          <li><Link href="/child-safety/">Child Safety Standards</Link></li>
          <li><Link href="/privacy/">Privacy Policy</Link></li>
          <li><Link href="/terms/">Terms of Service</Link></li>
        </ul>
        <h2>Need help?</h2>
        <p>
          Use Me › Feedback in the app or e-mail <Mail to={site.supportEmail} />. For anything involving a child, e-mail{" "}
          <Mail to={site.safetyEmail} />. In an emergency, call your local emergency number (112 in India).
        </p>
      </article>
    </PageShell>
  );
}
