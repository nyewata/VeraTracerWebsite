import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { CONTACT_EMAIL, COMPANY_NAME, JURISDICTION } from "@/lib/site";
import { POLICY_UPDATED } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms of use — VeraTracer",
  description:
    "The terms covering VeraTracer Desktop and this website, while the product is free and pre-release.",
};

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Terms of use"
      lede={`The agreement between you and ${COMPANY_NAME} covering VeraTracer Desktop and this website. Last updated ${POLICY_UPDATED}.`}
    >
      <h2>1. Who these terms are with</h2>
      <p>
        &ldquo;We&rdquo; and &ldquo;us&rdquo; mean {COMPANY_NAME}, the provider
        of VeraTracer. &ldquo;You&rdquo; means the person or organisation using
        VeraTracer Desktop or this website. Using either means you accept these
        terms; if you do not, please do not use them.
      </p>

      <h2>2. What we currently provide</h2>
      <p>
        VeraTracer Desktop is a desktop application that runs on your own
        machine. It is provided free of charge and does not require an account.
        Hosted runs, connectors and any other server-side capability are not yet
        available, and nothing on this website should be read as a commitment to
        deliver them on a particular date or on particular terms.
      </p>
      <p>
        The software is pre-release. It may contain defects, and behaviour may
        change between versions.
      </p>

      <h2>3. Your licence to use the software</h2>
      <p>
        We grant you a non-exclusive, non-transferable, revocable licence to
        install and use VeraTracer Desktop for your own purposes, including
        commercial ones, subject to these terms.
      </p>
      <p>You may not:</p>
      <ul>
        <li>
          redistribute, sell or sublicense the software as your own product;
        </li>
        <li>
          reverse engineer it except where that right cannot lawfully be
          restricted;
        </li>
        <li>remove or obscure any notice of ownership; or</li>
        <li>use it to break the law or to infringe someone else&apos;s rights.</li>
      </ul>

      <h2>4. Your data and your content</h2>
      <p>
        The files you open, the workflows you write and the results you produce
        are yours. We claim no ownership of them and no licence over them.
      </p>
      <p>
        Because the desktop application runs locally and cannot transmit data to
        us, we do not hold your content and cannot recover it for you. Backups
        are your responsibility. See the{" "}
        <Link href="/privacy">privacy policy</Link> and{" "}
        <Link href="/security">security page</Link> for how this works.
      </p>

      <h2>5. Our intellectual property</h2>
      <p>
        We retain all rights in VeraTracer, including the software, the
        VeraScript language, the documentation, the branding and this website,
        other than the rights expressly granted to you above.
      </p>

      <h2>6. Availability and changes</h2>
      <p>
        We may change, suspend or discontinue any part of VeraTracer, including
        making a currently free capability paid. Where a change materially
        affects you we will give reasonable notice through this website rather
        than making it silently. Continuing to use the product after a change
        takes effect means you accept it.
      </p>

      <h2>7. No warranty</h2>
      <p>
        The software is provided &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo;, without warranties of any kind, whether express or
        implied, including any implied warranty of merchantability, fitness for
        a particular purpose or non-infringement. We do not warrant that it will
        be uninterrupted, error free, or that results it produces will be
        accurate or suitable for a given decision.
      </p>
      <p>
        You are responsible for checking outputs before relying on them,
        particularly where a result informs a financial, legal, clinical or
        similarly consequential decision.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, we are not liable for any
        indirect, incidental, special or consequential loss, nor for loss of
        profits, revenue, data, goodwill or anticipated savings, arising from
        your use of or inability to use VeraTracer.
      </p>
      <p>
        Where liability cannot lawfully be excluded, our total aggregate
        liability is limited to the greater of the amount you paid us for the
        product in the twelve months before the claim, or USD 100.
      </p>
      <p>
        Nothing in these terms excludes liability for death or personal injury
        caused by negligence, for fraud, or for anything else that cannot
        lawfully be limited.
      </p>

      <h2>9. Ending the agreement</h2>
      <p>
        You may stop using VeraTracer at any time by uninstalling it. We may
        end your licence if you breach these terms. Sections 4, 5, 7, 8 and 10
        survive termination.
      </p>

      <h2>10. Governing law</h2>
      <p>
        These terms are governed by the laws of the United Republic of{" "}
        {JURISDICTION}, where {COMPANY_NAME} is registered, and the courts of{" "}
        {JURISDICTION} have exclusive jurisdiction — except where mandatory
        consumer protection law in your country of residence gives you the
        right to bring proceedings locally.
      </p>

      <h2>11. Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href={`mailto:${CONTACT_EMAIL.general}`}>{CONTACT_EMAIL.general}</a>.
      </p>
    </PageShell>
  );
}
