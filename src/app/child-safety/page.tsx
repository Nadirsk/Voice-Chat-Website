import type { Metadata } from "next";
import Link from "next/link";
import { Mail, PageShell } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Child Safety Standards",
  description: `${site.name}'s standards against child sexual abuse and exploitation (CSAE), and how to report a concern.`,
  alternates: { canonical: "/child-safety/" },
};

export default function ChildSafetyPage() {
  return (
    <PageShell
      title="Child Safety Standards"
      intro={`${site.name} has zero tolerance for child sexual abuse and exploitation (CSAE). This page sets out our standards and how to reach us.`}
      updated={site.legalUpdated}
    >
      <article className="prose-legal">
        <h2>1. Our standard</h2>
        <p>
          {site.name} prohibits child sexual abuse and exploitation (CSAE) and child sexual abuse material (CSAM) of any kind. This includes
          content or behaviour that sexualises a minor, grooming or attempting to contact a minor for sexual purposes, sextortion, trafficking,
          and sharing, requesting or linking to CSAM. It applies to voice, text, images, room covers, profiles, moments and private messages.
        </p>

        <h2>2. Age requirement</h2>
        <p>
          {site.name} is only for adults aged {site.minAge} and over. Users confirm their date of birth when they register. Accounts we believe
          belong to a minor are closed.
        </p>

        <h2>3. How we prevent and act on CSAE</h2>
        <ul>
          <li>Users can report profiles, moments and comments from inside the app, and block anyone.</li>
          <li>Reports about child safety are treated as the highest priority by our moderation team.</li>
          <li>
            When we find CSAE or CSAM we remove it, permanently ban the accounts involved, preserve the evidence as the law requires, and report
            it to the relevant authorities.
          </li>
          <li>Room owners and admins can mute and remove people in their rooms.</li>
          <li>Staff with moderation access are trained on these standards.</li>
        </ul>

        <h2>4. Compliance with the law</h2>
        <p>
          We comply with applicable child-safety laws, including the Protection of Children from Sexual Offences (POCSO) Act, 2012 and the
          Information Technology Act, 2000 in India. We report apparent CSAM to the appropriate national and regional authorities, such as the
          National Cybercrime Reporting Portal (cybercrime.gov.in) in India and, where applicable, the National Center for Missing &amp;
          Exploited Children (NCMEC).
        </p>

        <h2>5. How to report</h2>
        <ul>
          <li>In the app: open the profile, moment or comment, tap the menu and choose Report.</li>
          <li>
            By e-mail: <Mail to={site.safetyEmail} />. Please include the user ID and what you saw. Do not send us copies of abusive images.
          </li>
          <li>If a child is in immediate danger, call your local emergency number (112 in India) first.</li>
        </ul>

        <h2>6. Child safety point of contact</h2>
        <p>
          Our designated contact for child-safety matters, including enquiries from Google Play and law enforcement:
          <br />
          <strong>{site.safetyContactName}</strong>, {site.company}
          <br />
          E-mail: <Mail to={site.safetyEmail} />
        </p>

        <p>
          See also our <Link href="/community-guidelines/">Community Guidelines</Link> and <Link href="/terms/">Terms of Service</Link>.
        </p>
      </article>
    </PageShell>
  );
}
