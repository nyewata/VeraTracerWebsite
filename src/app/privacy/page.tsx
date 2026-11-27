import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { CONTACT_EMAIL, COMPANY_NAME } from "@/lib/site";
import { PRIVACY_UPDATED } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy policy — VeraTracer",
  description:
    "What VeraTracer collects, which is very little: the desktop app runs locally with no telemetry, and the website serves no third-party trackers.",
};

export default function PrivacyPage() {
  return (
    <PageShell
      title="Privacy policy"
      lede={`How ${COMPANY_NAME} handles personal data across VeraTracer Desktop and this website. Last updated ${PRIVACY_UPDATED}.`}
    >
      <h2>The short version</h2>
      <p>
        VeraTracer Desktop runs on your machine, contains no telemetry, and is
        built so that it cannot make outbound network requests. It does not
        collect your data because it has no way to send it anywhere. This
        website counts page views with cookie-free analytics and sets no
        tracking cookies. If you ask to be told about the launch, we keep your
        email address for that. If you email us, we keep the email.
      </p>
      <p>
        The rest of this page says the same thing in more detail. See{" "}
        <Link href="/security">Security</Link> for how the technical guarantees
        are enforced.
      </p>

      <h2>VeraTracer Desktop</h2>
      <h3>What it processes</h3>
      <p>
        Whatever files you point it at. Those are read from, and written back
        to, your own disk. They are not transmitted to {COMPANY_NAME} or to any
        third party.
      </p>
      <h3>What it sends</h3>
      <p>
        Nothing. There is no analytics SDK, no crash reporting and no update
        ping. The application&apos;s content security policy permits connections
        only to a local inter-process bridge, so an outbound request to a remote
        host is not possible.
      </p>
      <h3>What it stores</h3>
      <p>
        A settings file and a list of recently opened projects, in your
        operating system&apos;s standard application configuration directory, on
        your machine. Deleting the application&apos;s configuration directory
        removes them.
      </p>

      <h2>This website</h2>
      <h3>Analytics</h3>
      <p>
        We count visits with Vercel Web Analytics, which our host provides. It
        records the page you viewed, the site that referred you, your browser,
        operating system and device type, and your country. It sets no cookies
        and does not follow you across other websites. There is no tag manager,
        no advertising pixel and no other third-party script that observes your
        visit.
      </p>
      <h3>Cookies</h3>
      <p>
        The site sets no cookies of its own and does not require a consent
        banner, because there is nothing to consent to.
      </p>
      <h3>Server logs</h3>
      <p>
        Our hosting provider records standard request logs, which may include
        IP address, timestamp, requested path and user agent. These exist for
        availability and abuse prevention. We do not use them to build a profile
        of you.
      </p>
      <h3>Forms</h3>
      <p>
        The launch-notification form stores the email address you enter, with
        the time you entered it, in our database, so that we can tell you when
        VeraTracer Desktop is released. We use it for nothing else and delete
        it if you ask. The contact form sends nothing itself: it opens your own
        email app with your message written out. The sign-in and sign-up forms
        are interface only; anything typed into them is discarded in your
        browser. When they are connected, this page will be updated to describe
        what is collected and why, before the change ships.
      </p>

      <h2>If you email us</h2>
      <p>
        We receive your address, your message and anything you attach. We keep
        it for as long as it takes to deal with your question and to maintain a
        record of support and security correspondence. We do not add you to a
        mailing list from a support email.
      </p>

      <h2>Sharing</h2>
      <p>
        We do not sell personal data and we do not share it for advertising. The
        only third parties involved are the infrastructure providers who host
        this website, its analytics and database, and carry our email. They process data on our instructions.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live you may have the right to access, correct,
        export or delete personal data we hold about you, and to object to some
        processing. Because we hold so little, these requests are usually short
        conversations. Email{" "}
        <a href={`mailto:${CONTACT_EMAIL.general}`}>{CONTACT_EMAIL.general}</a>{" "}
        and we will respond.
      </p>

      <h2>Children</h2>
      <p>
        VeraTracer is a professional tool and is not directed at children. We do
        not knowingly collect personal data from anyone under 16.
      </p>

      <h2>Changes</h2>
      <p>
        When this policy changes materially — in particular when hosted runs
        introduce processing that does not exist today — we will update the date
        at the top and describe what changed rather than replacing the text
        silently.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy:{" "}
        <a href={`mailto:${CONTACT_EMAIL.general}`}>{CONTACT_EMAIL.general}</a>.
        Security reports:{" "}
        <a href={`mailto:${CONTACT_EMAIL.security}`}>{CONTACT_EMAIL.security}</a>.
      </p>
    </PageShell>
  );
}
