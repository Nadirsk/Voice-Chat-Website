import type { Metadata } from "next";
import Image from "next/image";
import { Mail, PageShell, PlayButton } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: `${site.name} is a live voice chat app for making friends and hanging out in voice rooms. Learn who we are.`,
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <PageShell title={`About ${site.name}`} intro="A mehfil is a gathering of friends: music, poetry and conversation late into the night. We built one for your phone.">
      <div className="flex justify-center">
        <Image src="/brand/logo.png" alt={`${site.name} logo`} width={180} height={180} />
      </div>
      <article className="prose-legal mt-8">
        <h2>What we do</h2>
        <p>
          {site.name} is a live voice chat app. People open voice rooms, take a seat on the mic and talk, sing, debate or just hang out
          together. Friends cheer each other on with animated gifts, climb levels and rankings, and pair up as CPs. Hosts who keep rooms
          lively can join an agency and earn rewards.
        </p>
        <h2>What we care about</h2>
        <ul>
          <li><strong>Real conversation.</strong> Voice first, so you hear the person, not just read them.</li>
          <li><strong>Your language, your people.</strong> Rooms for every country and community.</li>
          <li><strong>Safety.</strong> Clear rules, simple reporting and moderators who act on them.</li>
          <li><strong>Free to join.</strong> Everything social is free; coins are optional.</li>
        </ul>
        <h2>Company</h2>
        <p>
          {site.name} is developed and operated by <strong>{site.company}</strong>.
          <br />
          {site.address}
          <br />
          E-mail: <Mail to={site.supportEmail} />
        </p>
      </article>
      <div className="mt-8">
        <PlayButton />
      </div>
    </PageShell>
  );
}
