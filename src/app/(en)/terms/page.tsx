import type { Metadata } from "next";
import Link from "next/link";
import { Mail, PageShell } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The rules for using ${site.name}, including accounts, virtual items, content and termination.`,
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <PageShell title="Terms of Service" intro={`Please read these terms before using ${site.name}.`} updated={site.legalUpdated}>
      <article className="prose-legal">
        <p>
          These Terms of Service (&quot;Terms&quot;) are an agreement between you and <strong>{site.company}</strong> (&quot;we&quot;,
          &quot;us&quot;) for the {site.name} app, website and services. By creating an account or using {site.name} you accept these Terms,
          our <Link href="/privacy/">Privacy Policy</Link>, our <Link href="/community-guidelines/">Community Guidelines</Link> and our{" "}
          <Link href="/refund-policy/">Refund &amp; Cancellation Policy</Link>.
        </p>

        <h2>1. Who can use {site.name}</h2>
        <p>
          You must be at least {site.minAge} years old and able to enter a binding contract. You may not use {site.name} if we have previously
          banned you or if the law where you live forbids it.
        </p>

        <h2>2. Your account</h2>
        <ul>
          <li>Give accurate information and keep it up to date.</li>
          <li>Keep your login secure. You are responsible for everything done through your account.</li>
          <li>One person, one account. Do not sell, rent or share accounts.</li>
          <li>Tell us straight away at <Mail to={site.supportEmail} /> if you think your account has been misused.</li>
        </ul>

        <h2>3. Acceptable use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Harass, threaten, bully, impersonate or discriminate against anyone.</li>
          <li>
            Post or share sexual content involving minors, or any content that sexualises, grooms or endangers children. We report this to
            the authorities. See our <Link href="/child-safety/">Child Safety Standards</Link>.
          </li>
          <li>Share nudity, sexual services, graphic violence, hate speech, or content promoting terrorism, self-harm or illegal drugs.</li>
          <li>Spam, scam, phish, or ask users for money or personal details.</li>
          <li>Run gambling, betting or any money game using coins, diamonds or gifts.</li>
          <li>Buy, sell or trade accounts, coins or diamonds outside the official channels in the app.</li>
          <li>Cheat: use bots, scripts, multiple accounts, emulators or exploits to gain coins, diamonds, rankings or rewards.</li>
          <li>Reverse engineer, disrupt or overload the app, or access other users&apos; accounts.</li>
          <li>Record or broadcast other people in a room without their consent.</li>
          <li>Break any law or anyone else&apos;s rights, including copyright.</li>
        </ul>

        <h2>4. Coins, diamonds and virtual items</h2>
        <ul>
          <li>
            <strong>Coins</strong> are a virtual currency you buy in the app. You can spend them on gifts, store items, VIP and other
            features in {site.name}.
          </li>
          <li>
            <strong>Diamonds</strong> are earned when other users send you gifts. Diamonds can be exchanged for coins in the app and, for
            eligible hosts under the host programme rules, may count towards rewards.
          </li>
          <li>
            Coins, diamonds, gifts, VIP and store items are a limited, non-transferable licence to use digital content inside {site.name}. They
            are not money, have no cash value, are not property and do not earn interest. They cannot be cashed out, transferred or exchanged
            except where the app or host programme expressly allows it.
          </li>
          <li>Prices are shown in the app before you pay and include applicable taxes unless stated otherwise.</li>
          <li>
            Purchases are final once the coins are credited, except as set out in our{" "}
            <Link href="/refund-policy/">Refund &amp; Cancellation Policy</Link> or required by law.
          </li>
          <li>
            We may change prices, features, the value of virtual items or the exchange rules. Items obtained by fraud, chargeback, a bug or a
            breach of these Terms may be removed.
          </li>
          <li>When an account is deleted or banned, its unused coins, diamonds and items are lost.</li>
        </ul>

        <h2>5. Hosts and agencies</h2>
        <p>
          Hosts and agencies take part under the separate host programme rules shown in the app, which form part of these Terms. Rewards are
          only paid for genuine activity. We may withhold or reverse rewards linked to fraud, self-gifting, fake activity or rule breaches.
        </p>

        <h2>6. Your content</h2>
        <p>
          You own what you post. You give us a worldwide, non-exclusive, royalty-free licence to host, display and distribute it within{" "}
          {site.name} so the service can work, and to promote {site.name} where the content is public. This licence ends when you delete the
          content, except for copies others have already shared or that we must keep by law. You are responsible for what you post and must
          have the rights to it.
        </p>

        <h2>7. Moderation and enforcement</h2>
        <p>
          We may review, remove or restrict content and may warn, mute, suspend or permanently ban accounts that break these Terms or our
          Community Guidelines, with or without notice where needed to protect users. If you think we made a mistake, write to{" "}
          <Mail to={site.supportEmail} />.
        </p>

        <h2>8. Ending your account</h2>
        <p>
          You can delete your account at any time (Me › Setting › Account and Safety › Delete account, or see{" "}
          <Link href="/delete-account/">Delete Account</Link>). We may end or suspend the service, or your access, as described above.
        </p>

        <h2>9. Our service</h2>
        <p>
          We work to keep {site.name} available but provide it &quot;as is&quot; and &quot;as available&quot;. Features may change, and the
          service may be interrupted for maintenance or reasons beyond our control. Conversations happen between users; we are not
          responsible for what other users say or do, though we act on reports.
        </p>

        <h2>10. Limitation of liability</h2>
        <p>
          To the extent the law allows, we are not liable for indirect or consequential losses, lost profits or lost data. Our total
          liability to you for any claim is limited to the amount you paid us in the 3 months before the claim. Nothing in these Terms limits
          liability that cannot be limited by law.
        </p>

        <h2>11. Changes</h2>
        <p>
          We may update these Terms. We will post the new version here and, for significant changes, tell you in the app. Continuing to use{" "}
          {site.name} after a change means you accept it.
        </p>

        <h2>12. Law and disputes</h2>
        <p>
          These Terms are governed by the laws of {site.jurisdiction}. Disputes will be handled by the courts there, unless the law where you
          live gives you the right to bring a claim locally.
        </p>

        <h2>13. Contact</h2>
        <p>
          {site.company}, {site.address}. E-mail: <Mail to={site.supportEmail} />
        </p>
      </article>
    </PageShell>
  );
}
