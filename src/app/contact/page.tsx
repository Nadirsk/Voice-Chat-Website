import type { Metadata } from "next";
import Link from "next/link";
import { Mail, PageShell } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Contact the ${site.name} team for support, payments, privacy, safety or business enquiries.`,
  alternates: { canonical: "/contact/" },
};

const channels = [
  { title: "Help & payments", body: "Account problems, missing coins, bugs.", email: site.supportEmail },
  { title: "Privacy & data", body: "Access, correct or delete your data.", email: site.privacyEmail },
  { title: "Child safety", body: "Report a child-safety concern.", email: site.safetyEmail },
  { title: "Hosts & business", body: "Agencies, partnerships, press.", email: site.supportEmail },
];

export default function ContactPage() {
  return (
    <PageShell title="Contact us" intro="We read every message. Include your user ID (on the Me tab) so we can help faster.">
      <dl className="divide-y divide-white/10 border-y border-white/10">
        {channels.map((c) => (
          <div key={c.title} className="grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6">
            <dt>
              <span className="block font-display text-xl font-bold text-cream">{c.title}</span>
              <span className="text-white/55">{c.body}</span>
            </dt>
            <dd className="break-all text-gold underline underline-offset-4">
              <Mail to={c.email} />
            </dd>
          </div>
        ))}
      </dl>
      <article className="prose-legal mt-10">
        <h2>In the app</h2>
        <p>Go to Me › Feedback to send us a message with screenshots. This is the fastest way to reach support.</p>
        <h2>Postal address</h2>
        <p>
          {site.company}
          <br />
          {site.address}
          {site.phone ? (
            <>
              <br />
              Phone: <a href={`tel:${site.phone}`}>{site.phone}</a>
            </>
          ) : null}
        </p>
        <h2>Response times</h2>
        <p>We usually reply within 1–2 working days. Payment issues are handled first.</p>
        <p>
          Want to delete your account? See <Link href="/delete-account/">Delete Account</Link>.
        </p>
      </article>
    </PageShell>
  );
}
