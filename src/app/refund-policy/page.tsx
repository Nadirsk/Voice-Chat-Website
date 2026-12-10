import type { Metadata } from "next";
import Link from "next/link";
import { Mail, PageShell } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: `When ${site.name} coin purchases can be refunded or cancelled, and how to ask.`,
  alternates: { canonical: "/refund-policy/" },
};

export default function RefundPage() {
  return (
    <PageShell
      title="Refund & Cancellation Policy"
      intro="Coins are digital goods that are delivered instantly. This page explains when a purchase can be refunded and how to ask."
      updated={site.legalUpdated}
    >
      <article className="prose-legal">
        <h2>1. What you are buying</h2>
        <p>
          {site.name} sells coin packs, a virtual currency used inside the app. Coins are credited to your account as soon as the payment is
          confirmed, usually within seconds. There is no physical delivery and no shipping. See <Link href="/coins/">Coins &amp; Pricing</Link>{" "}
          for current packs.
        </p>

        <h2>2. Cancellation</h2>
        <p>
          Because coins are delivered immediately, an order cannot be cancelled once the coins have been credited. If a payment is still
          pending you can abandon it; no coins are credited and no money is taken, or any amount held is released by your bank or payment
          provider automatically.
        </p>

        <h2>3. When we refund</h2>
        <p>We will refund or credit the correct coins if:</p>
        <ul>
          <li>you were charged but the coins never arrived;</li>
          <li>you were charged more than once for the same order;</li>
          <li>you were charged the wrong amount because of a technical error on our side; or</li>
          <li>the law where you live requires a refund.</li>
        </ul>
        <p>
          Purchases are otherwise non-refundable, including coins you have already spent, coins you no longer want, and coins or items lost
          because an account was banned for breaking our <Link href="/terms/">Terms</Link>.
        </p>

        <h2>4. Coins did not arrive?</h2>
        <ol>
          <li>Wait 3 minutes and reopen the Wallet. Most delays clear on their own.</li>
          <li>
            Still missing? In the Wallet tap the link under the packs to verify the order, or contact us with your {site.name} user ID, the
            order or transaction ID, the amount and the date and time of payment.
          </li>
          <li>We check the order with the payment provider and either credit the coins or refund the payment.</li>
        </ol>

        <h2>5. How refunds are paid</h2>
        <ul>
          <li>
            <strong>Bought through Google Play:</strong> Google processes payments made with Google Play billing. You can ask Google for a
            refund from your Google Play order history; Google&apos;s refund policy applies. You can also contact us and we will help.
          </li>
          <li>
            <strong>Bought through our payment gateway (card, UPI, net banking or wallet):</strong> approved refunds go back to the original
            payment method within 5–7 working days of approval. Your bank may take longer to show it.
          </li>
        </ul>
        <p>Any coins credited for a refunded order are removed from your balance.</p>

        <h2>6. Chargebacks</h2>
        <p>
          Please contact us before raising a chargeback; we can usually fix the problem faster. Accounts with a chargeback may be suspended
          while it is investigated, and coins from the disputed order are removed.
        </p>

        <h2>7. Contact</h2>
        <p>
          E-mail <Mail to={site.supportEmail} /> or use Me › Feedback in the app. We reply to payment queries within 2 working days.
          <br />
          {site.company}, {site.address}
        </p>
      </article>
    </PageShell>
  );
}
