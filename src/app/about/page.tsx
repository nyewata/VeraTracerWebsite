import type { Metadata } from "next";
import { catalog } from "@/content/script/language";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { LAUNCH_DATE_LONG } from "@/lib/launch";

export const metadata: Metadata = {
  title: "About — VeraTracer",
  description:
    "Why VeraTracer treats every step of an analysis as a checkpoint you can return to, and what the platform is today.",
};

export default function AboutPage() {
  return (
    <PageShell
      title="Analysis should be reversible"
      lede="Most data tooling is built around getting to an answer. VeraTracer is built around the part that actually takes the time — getting there wrong first, and needing to go back."
    >
      <h2>The problem we started with</h2>
      <p>
        Real analysis is not a pipeline you write once. It is a sequence of
        attempts: load something, narrow it, look at it, realise the filter was
        wrong, change it, run the whole thing again. The expensive part is
        rarely the thinking — it is waiting for work you have already done to
        be recomputed because there was nowhere to go back to.
      </p>
      <p>
        Version control solved this for code by making history cheap and
        branching normal. Data work never got the same treatment. You either
        keep a graveyard of <code>final_v3_actual.csv</code> files, or you
        re-run everything and hope.
      </p>

      <h2>What VeraTracer does differently</h2>
      <p>
        VeraTracer records the state of your workflow at every step, not just
        the end. Those checkpoints are derived from the script itself, so there
        is no bookkeeping to maintain — name a value and you have a point you
        can return to.
      </p>
      <p>That gives you three things that are otherwise expensive:</p>
      <ul>
        <li>
          <strong>Re-run a range, not the file.</strong> Change your last step
          and only that step recomputes.
        </li>
        <li>
          <strong>Branch without copying.</strong> Try a second approach from
          any checkpoint and compare both results side by side.
        </li>
        <li>
          <strong>Rewind instead of replaying.</strong> Returning to an earlier
          checkpoint restores recorded state, so it costs the same whether the
          step took 20 milliseconds or 20 minutes.
        </li>
      </ul>
      <p>
        Read <Link href="/docs/script/guide/checkpoints">Checkpoints</Link> for how this
        works in practice.
      </p>

      <h2>Where the platform is today</h2>
      <p>Being specific about this matters more than sounding finished:</p>
      <table>
        <thead>
          <tr>
            <th>Piece</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>VeraTracer Desktop</td>
            <td>
              Launching {LAUNCH_DATE_LONG} on macOS. Windows and Linux follow.
            </td>
          </tr>
          <tr>
            <td>VeraScript</td>
            <td>
              Working today: {catalog.length} operations, from loading and filtering to duplicates, gaps, aging and
              sampling — <Link href="/docs/script/operations">see the reference</Link>.
            </td>
          </tr>
          <tr>
            <td>Cloud runs</td>
            <td>In development. Not yet available.</td>
          </tr>
          <tr>
            <td>Connectors</td>
            <td>In development. Local CSV works today.</td>
          </tr>
        </tbody>
      </table>

      <h2>How it is built</h2>
      <p>
        VeraTracer Desktop is a native application — a Rust core with a
        web-technology interface, shipped through Tauri rather than a browser
        tab pretending to be an app. It opens real folders on your disk, reads
        and writes real files, and runs workflows entirely on your own machine.
        Nothing is uploaded when you run locally.
      </p>
      <p>
        We publish what changes in the{" "}
        <Link href="/changelog">changelog</Link>, including the things we
        deliberately have not built yet.
      </p>

      <h2>Get in touch</h2>
      <p>
        Questions, or something that should work and does not? The{" "}
        <Link href="/contact">contact page</Link> has the ways to reach us.
      </p>
    </PageShell>
  );
}
