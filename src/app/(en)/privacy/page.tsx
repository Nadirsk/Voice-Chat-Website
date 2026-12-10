import type { Metadata } from "next";
import Link from "next/link";
import { Mail, PageShell } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses, shares and deletes your personal data.`,
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <PageShell
      title="Privacy Policy"
      intro={`This policy explains what personal data ${site.name} collects, why, who we share it with, and the choices you have.`}
      updated={site.legalUpdated}
    >
      <article className="prose-legal">
        <p>
          {site.name} (the &quot;app&quot;) is operated by <strong>{site.company}</strong>, {site.address} (&quot;we&quot;, &quot;us&quot;). This
          policy applies to the {site.name} Android app, this website and related services. By using {site.name} you agree to this policy. If
          you do not agree, please do not use the app.
        </p>

        <h2>1. Data we collect</h2>
        <h3>Data you give us</h3>
        <ul>
          <li>
            <strong>Account details:</strong> phone number or e-mail address, or your Google account identifier if you sign in with Google;
            a password if you set one.
          </li>
          <li>
            <strong>Profile:</strong> nickname, profile photo, gender, date of birth, country/region, bio and any album photos you add.
          </li>
          <li>
            <strong>Content:</strong> text messages in rooms and private chats, moments (posts, photos, comments, likes), room names, covers
            and announcements, and feedback or reports you send us.
          </li>
          <li>
            <strong>Host and agency details:</strong> if you join the host programme, the information needed to calculate and pay rewards,
            which may include identity and payout details.
          </li>
        </ul>
        <h3>Data created when you use the app</h3>
        <ul>
          <li>Rooms you create, join or follow; seats you take; time spent on the mic.</li>
          <li>Followers, friends, CP relationships, blocks and reports.</li>
          <li>Coins, diamonds, gifts sent and received, store items, VIP status, levels and rankings.</li>
          <li>Purchase records: order ID, pack, amount, currency, date and status. Card and UPI details are handled by the payment provider and never reach us.</li>
        </ul>
        <h3>Device and technical data</h3>
        <ul>
          <li>Device model, operating system, app version, language, IP address and push-notification token.</li>
          <li>Crash and error logs, used to fix problems.</li>
        </ul>
        <h3>Voice</h3>
        <p>
          When you speak on a mic, your voice is sent live to the other people in the room. <strong>We do not record or store voice
          conversations.</strong> Others in a room may still be able to hear you and could record with another device, so please speak
          accordingly.
        </p>
        <h3>Device permissions</h3>
        <table>
          <thead>
            <tr>
              <th>Permission</th>
              <th>Why we ask</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Microphone</td>
              <td>To let you talk when you take a seat in a voice room. Only used while you are on a mic.</td>
            </tr>
            <tr>
              <td>Camera / photos</td>
              <td>To choose or take a profile picture, room cover, moment or feedback screenshot. Only the images you pick are uploaded.</td>
            </tr>
            <tr>
              <td>Notifications</td>
              <td>To tell you about messages, followers, gifts and room activity.</td>
            </tr>
            <tr>
              <td>Bluetooth / audio settings</td>
              <td>To route room audio to your headset or speaker.</td>
            </tr>
            <tr>
              <td>Foreground service</td>
              <td>To keep room audio running when you switch to another app.</td>
            </tr>
          </tbody>
        </table>
        <p>We do not collect your precise location. Your country/region is the one you choose on your profile.</p>

        <h2>2. How we use your data</h2>
        <ul>
          <li>To create and secure your account, and to verify your phone number with a one-time code.</li>
          <li>To run the service: rooms, voice, chat, gifts, rankings, levels, events and the host programme.</li>
          <li>To process purchases and keep accurate coin and diamond balances.</li>
          <li>To keep {site.name} safe: review reports, detect fraud, spam and abuse, and enforce our Terms and Community Guidelines.</li>
          <li>To send service messages and, if you allow them, notifications.</li>
          <li>To fix bugs, understand how features are used and improve the app.</li>
          <li>To meet legal obligations, such as tax records and responding to lawful requests.</li>
        </ul>
        <p>We do not sell your personal data, and we do not use it for third-party advertising.</p>

        <h2>3. What other users can see</h2>
        <p>
          Your nickname, profile photo, user ID, gender, age or birthday (if shown), country, level, VIP status, badges, bio, album, moments,
          followers count, CP, the room you are in, gifts you send and receive in public rooms, and your position in rankings are visible to
          other users. Messages you send in a room are visible to everyone in that room. Private messages are visible to you and the
          recipient.
        </p>

        <h2>4. Who we share data with</h2>
        <ul>
          <li>
            <strong>Service providers</strong> that work for us under contract: cloud hosting and databases, file storage, SMS/WhatsApp
            one-time-code delivery, push notifications and customer support tools. They may only use the data to provide their service to us.
          </li>
          <li>
            <strong>Payment providers</strong> such as Google Play and our payment gateway, which process your payment and send us the result.
          </li>
          <li>
            <strong>Sign-in providers:</strong> if you sign in with Google, Google shares your basic account identifier and e-mail with us.
          </li>
          <li>
            <strong>Authorities:</strong> when required by law, to protect users from harm, or to report child sexual abuse material to the
            appropriate authorities.
          </li>
          <li>
            <strong>Business transfers:</strong> if {site.name} is merged or sold, data may move to the new owner under this policy.
          </li>
        </ul>

        <h2>5. Retention and deletion</h2>
        <p>
          We keep your data while your account is active. When you delete your account, we deactivate it immediately and remove your
          sign-in details (phone number, e-mail, password and Google link). Some records are kept afterwards, as explained on our{" "}
          <Link href="/delete-account/">Delete Account</Link> page: transaction and gift records for accounting, tax and fraud prevention, and
          reports and moderation records for safety. Messages you sent to others remain in their conversations. Server logs are rotated
          regularly.
        </p>

        <h2>6. Security</h2>
        <p>
          Data is sent over encrypted connections (HTTPS/TLS). Passwords are stored as one-way hashes. Access to production systems is
          limited to staff who need it. No system is perfectly secure, so please use a strong password and keep your phone locked.
        </p>

        <h2>7. Your choices and rights</h2>
        <ul>
          <li>Edit your profile at any time from the Me tab.</li>
          <li>Turn notifications off in your phone settings.</li>
          <li>Block users, and hide or delete your moments.</li>
          <li>
            Ask for a copy of your data, a correction, or deletion by writing to <Mail to={site.privacyEmail} />. We may need to confirm it
            is your account first.
          </li>
          <li>
            Delete your account in the app (Me › Setting › Account and Safety › Delete account) or{" "}
            <Link href="/delete-account/">from this website</Link>.
          </li>
        </ul>
        <p>
          If you are in India, you have the rights given by the Digital Personal Data Protection Act, 2023, including the right to access,
          correct and erase your data and to nominate someone to act for you. You can also complain to our grievance officer below.
        </p>

        <h2>8. Age limit</h2>
        <p>
          {site.name} is only for people aged {site.minAge} or over. We do not knowingly collect data from anyone younger. If we learn that an
          account belongs to a minor we close it. If you think a minor is using {site.name}, tell us at <Mail to={site.safetyEmail} />.
        </p>

        <h2>9. International transfers</h2>
        <p>
          Our servers and service providers may be located outside your country. When data is transferred we use providers that protect it
          to the standard described in this policy.
        </p>

        <h2>10. Changes to this policy</h2>
        <p>
          We will post any change on this page and update the date above. If a change is significant we will also tell you in the app.
        </p>

        <h2>11. Contact and grievance officer</h2>
        <p>
          {site.company}
          <br />
          {site.address}
          <br />
          Privacy questions: <Mail to={site.privacyEmail} />
          <br />
          General support: <Mail to={site.supportEmail} />
        </p>
        <p>We aim to reply within 7 days and resolve complaints within 30 days.</p>
      </article>
    </PageShell>
  );
}
