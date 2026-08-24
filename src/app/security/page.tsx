import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security & privacy — VeraTracer",
  description:
    "VeraTracer Desktop runs entirely on your machine and cannot make outbound network requests. What that means in practice, and how it changes for hosted runs.",
};

export default function SecurityPage() {
  return (
    <PageShell
      eyebrow="Security"
      title="Your data does not leave your machine"
      lede="VeraTracer Desktop reads and writes files on your own disk and has no route to send them anywhere. That is a property of how the app is built, not a policy we promise to keep."
    >
      <h2>What runs where</h2>
      <p>
        VeraTracer Desktop is a native application: a Rust core with a
        web-technology interface, shipped through Tauri. It is not a web app in
        a wrapper, and it does not have a server component. When you run a
        workflow, the execution happens in the process on your machine.
      </p>
      <p>Concretely, today:</p>
      <ul>
        <li>Source files are read from paths you chose, on your disk.</li>
        <li>Exports are written back to your disk.</li>
        <li>Checkpoints are held in the running process, not uploaded.</li>
        <li>No account exists, so there is nothing your data is attached to.</li>
      </ul>

      <h2>The app cannot phone home</h2>
      <p>
        This is enforced rather than intended. The application ships with a
        content security policy whose <code>connect-src</code> permits only the
        local IPC bridge:
      </p>
      <pre>
        <code>{`default-src  'self'
connect-src  ipc: http://ipc.localhost
img-src      'self' asset: http://asset.localhost blob: data:
font-src     'self' data:
style-src    'self' 'unsafe-inline'`}</code>
      </pre>
      <p>
        There is no remote origin in that list. The interface cannot open an
        HTTP connection to an external host, cannot load a remote script, and
        cannot fetch a remote image or font — the browser engine refuses the
        request before it is made.
      </p>

      <h2>No telemetry</h2>
      <p>
        There is no analytics SDK, no crash reporter and no usage tracking in
        the application. Nothing counts how often you run a workflow, and
        nothing reports which files you opened. This follows from the policy
        above as much as from choice: an outbound request had nowhere to go.
      </p>

      <h2>What the app is allowed to do</h2>
      <p>
        Tauri applications declare their capabilities explicitly. VeraTracer
        Desktop requests a deliberately small set:
      </p>
      <table>
        <thead>
          <tr>
            <th>Permission</th>
            <th>Why</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>core:default</td>
            <td>Baseline window and event handling.</td>
          </tr>
          <tr>
            <td>dialog:default</td>
            <td>
              The native open and save pickers — how you choose what the app may
              read.
            </td>
          </tr>
          <tr>
            <td>window:start-dragging</td>
            <td>Dragging the window by its title bar.</td>
          </tr>
          <tr>
            <td>window:destroy</td>
            <td>Closing the window.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Filesystem access is not granted through a broad plugin scope. It goes
        through specific commands in the app&apos;s own Rust layer, reached from
        paths you selected through a native dialog.
      </p>

      <h2>How this changes with hosted runs</h2>
      <p>
        Being straight about this, because it is the part that actually
        involves risk. A hosted run executes on our infrastructure, so it reads
        from sources the server can reach rather than your local disk. The
        guarantees above are properties of running locally and do not
        automatically carry over.
      </p>
      <p>
        These questions are open, and we would rather list them than imply they
        are settled:
      </p>
      <ul>
        <li>Which regions runs execute in, and what that means for residency.</li>
        <li>
          How connectors authenticate to your warehouse without credentials
          resting somewhere they should not.
        </li>
        <li>Retention — how long a hosted checkpoint lives.</li>
        <li>Isolation between tenants.</li>
      </ul>
      <p>
        Until those have answers, hosted runs are not available. See{" "}
        <Link href="/docs/hosted-runs">hosted runs</Link> for the current state.
      </p>

      <h2>This website</h2>
      <p>
        Separate from the app. The site is statically generated and serves no
        third-party scripts, trackers or advertising. The sign-in and sign-up
        forms are interface only — there is no accounts backend behind them
        yet, and nothing submitted through them is stored or transmitted.
      </p>

      <h2>Reporting a vulnerability</h2>
      <p>
        Email{" "}
        <a href={`mailto:${CONTACT_EMAIL.security}`}>{CONTACT_EMAIL.security}</a>
        . Please include enough detail to reproduce the issue, and give us a
        chance to fix it before disclosing publicly.
      </p>
      <p>
        We will confirm receipt, tell you whether we consider it in scope, and
        keep you updated until it is resolved. We do not currently run a paid
        bounty programme.
      </p>

      <h2>Status of this page</h2>
      <p>
        VeraTracer Desktop is pre-release. The properties described here are
        true of the current build and verifiable in the application bundle, but
        the product has not yet been through an external security audit. When it
        has, this page will say so and give the date.
      </p>
    </PageShell>
  );
}
