import type { Metadata } from "next";
import Link from "next/link";
import { LAUNCH_DATE_LONG } from "@/lib/launch";

export const metadata: Metadata = { title: "Getting started" };

export default function GettingStartedPage() {
  return (
    <>
      <h1>Getting started</h1>
      <p className="lede">
        Install VeraTracer Desktop, open a project, and run a workflow from
        start to finish. This takes a couple of minutes and needs no account.
      </p>

      <h2>1. Install the app</h2>
      <p>
        VeraTracer Desktop launches for macOS on {LAUNCH_DATE_LONG}, with Windows
        and Linux to follow; get it from the{" "}
        <Link href="/desktop">Desktop page</Link>. It runs entirely on your
        machine — nothing is uploaded when you run a workflow locally.
      </p>

      <h2>2. Open a project</h2>
      <p>
        The app opens on a welcome screen rather than a preloaded workspace.
        From there you can:
      </p>
      <ul>
        <li>
          <strong>New</strong> — create an empty project folder.
        </li>
        <li>
          <strong>Open</strong> — point at an existing folder on disk.
        </li>
        <li>
          <strong>Sample</strong> — open the bundled example, which already
          contains <code>data/customers.csv</code> and a runnable script.
        </li>
        <li>
          <strong>Recents</strong> — reopen something you were working on.
        </li>
      </ul>
      <p>
        The last project you had open is restored on the next launch. If you
        explicitly close a project, you land back on the welcome screen.
      </p>

      <h2>3. Write a workflow</h2>
      <p>
        Workflows live in <code>.verascript</code> files. Start the sample and
        you will find this in <code>analysis.verascript</code>:
      </p>
      <pre>
        <code>{`let raw = load.csv("data/customers.csv")
let active = filter(raw, status, "active")
let report = select(active, [id, name, region])
export.csv(report, "data/active-customers.csv")`}</code>
      </pre>
      <p>
        Each line loads, narrows, shapes or writes data. If you would rather
        not type them, the <strong>Commands</strong> button inserts a template
        for any supported statement.
      </p>

      <h2>4. Run it</h2>
      <p>
        Press <code>Cmd/Ctrl+R</code>, or use the <strong>Run</strong> button in
        the editor. As the workflow executes:
      </p>
      <ul>
        <li>
          The <strong>Results table</strong> fills with the rows produced by the
          selected checkpoint.
        </li>
        <li>
          The <strong>Checkpoint metadata</strong> inspector shows row count,
          column count and duration, plus the change against the previous
          checkpoint.
        </li>
        <li>
          The <strong>Checkpoint run</strong> list breaks the run down by step,
          with the source line and timing for each.
        </li>
      </ul>
      <p>
        Result panels stay empty until a real run — the numbers you see are
        always from your data.
      </p>

      <h2>5. Re-run only part of it</h2>
      <p>
        The blue track in the editor gutter is the checkpoint range. Drag its
        endpoints, or use the Checkpoint History pane, to choose which portion
        of the script executes. Everything outside the range keeps the state it
        already computed.
      </p>
      <p>
        See <Link href="/docs/checkpoints">Checkpoints</Link> for how ranges and
        branching work in more depth.
      </p>

      <h2>Validating without running</h2>
      <p>
        <strong>Validate</strong> checks a script for problems without executing
        it. Anything it finds is reported in the <strong>Problems</strong>{" "}
        panel alongside the console.
      </p>
    </>
  );
}
