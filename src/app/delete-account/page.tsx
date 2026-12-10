import type { Metadata } from "next";
import Link from "next/link";
import { Mail, PageShell } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete your account",
  description: `How to delete your ${site.name} account and data, in the app or without the app, and what is deleted or kept.`,
  alternates: { canonical: "/delete-account/" },
};

const subject = encodeURIComponent(`Delete my ${site.name} account`);
const body = encodeURIComponent(
  `Please delete my ${site.name} account.\n\nUser ID (shown on the Me tab):\nPhone number or e-mail used to sign in:\n\nI understand that my coins, diamonds and items will be lost.`,
);

export default function DeleteAccountPage() {
  return (
    <PageShell
      title={`Delete your ${site.name} account`}
      intro={`This page explains how to delete the account you use in the ${site.name} app (by ${site.company}), and what happens to your data.`}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <section className="card p-6">
          <h2 className="text-xl font-semibold text-gold">Option 1: in the app</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-white/80">
            <li>Open {site.name} and sign in.</li>
            <li>Go to the <strong>Me</strong> tab.</li>
            <li>Tap <strong>Setting</strong> › <strong>Account and Safety</strong>.</li>
            <li>Tap <strong>Delete account</strong>.</li>
            <li>Read the notice, tap <strong>Next</strong>, then <strong>Confirm</strong> (enter your password if you have set one).</li>
          </ol>
          <p className="mt-4 text-sm text-white/60">Your account is closed straight away.</p>
        </section>
        <section className="card p-6">
          <h2 className="text-xl font-semibold text-gold">Option 2: without the app</h2>
          <p className="mt-4 text-white/80">
            Can&apos;t open the app? E-mail us from the address on your account, or give us the phone number you sign in with, and include your
            user ID if you know it.
          </p>
          <a
            href={`mailto:${site.privacyEmail}?subject=${subject}&body=${body}`}
            className="btn-gold mt-5 inline-block rounded-xl px-5 py-3 font-semibold"
          >
            E-mail a deletion request
          </a>
          <p className="mt-4 text-sm text-white/60">
            We may ask you to confirm that the account is yours (for example with a one-time code). We complete requests within 30 days and
            reply to confirm.
          </p>
        </section>
      </div>

      <article className="prose-legal mt-10">
        <h2>What is deleted</h2>
        <ul>
          <li>Your sign-in details: phone number, e-mail address, password and Google sign-in link.</li>
          <li>All active login sessions on every device.</li>
          <li>Your profile is removed from search, rankings and friend lists.</li>
          <li>Your unused coins, diamonds, VIP status and store items. These cannot be restored or refunded.</li>
        </ul>

        <h2>What is kept, and for how long</h2>
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Why</th>
              <th>Kept for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Purchase, coin, diamond and gift transaction records</td>
              <td>Accounting, tax and fraud prevention</td>
              <td>Up to 8 years, as required by tax law</td>
            </tr>
            <tr>
              <td>Host and agency reward and payout records</td>
              <td>Accounting and tax</td>
              <td>Up to 8 years</td>
            </tr>
            <tr>
              <td>Reports, bans and moderation records</td>
              <td>Keeping users safe and stopping banned users returning</td>
              <td>Up to 3 years</td>
            </tr>
            <tr>
              <td>Messages you sent to other people</td>
              <td>They remain part of the other person&apos;s conversation</td>
              <td>Until they delete them</td>
            </tr>
            <tr>
              <td>Server logs and backups</td>
              <td>Security and recovery</td>
              <td>Overwritten within 90 days</td>
            </tr>
          </tbody>
        </table>
        <p>We may also keep data for longer where the law requires it, for example to respond to a valid request from the police.</p>

        <h2>Delete some data without closing your account</h2>
        <ul>
          <li>Delete moments and comments from the moment&apos;s menu.</li>
          <li>Change or remove your profile photo, album photos and bio from the Me tab.</li>
          <li>
            To ask us to delete other specific data, e-mail <Mail to={site.privacyEmail} />.
          </li>
        </ul>
        <p>
          More detail is in our <Link href="/privacy/">Privacy Policy</Link>.
        </p>
      </article>
    </PageShell>
  );
}
