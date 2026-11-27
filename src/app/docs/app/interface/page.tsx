import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Callout } from "@/components/docs/page-bits";

export const metadata: Metadata = { title: "Interface tour" };

const shortcuts = [
  { keys: "⌘R", label: "Run analysis" },
  { keys: "⌘.", label: "Stop a run in progress" },
  { keys: "⌘⇧V", label: "Validate without running" },
  { keys: "⌘P", label: "Go to file" },
  { keys: "⌘⇧P", label: "Command palette" },
  { keys: "⌘B", label: "Toggle the sidebar" },
  { keys: "⌘⌥B", label: "Toggle the Step Result pane" },
  { keys: "⌘J", label: "Toggle the bottom panel" },
  { keys: "⌘N", label: "New file" },
  { keys: "⌘⇧N", label: "New project" },
  { keys: "⌘O", label: "Open file" },
  { keys: "⌘⇧O", label: "Open project" },
  { keys: "⌘S", label: "Save" },
  { keys: "⌘⇧S", label: "Save as" },
  { keys: "⌘W", label: "Close editor" },
  { keys: "⌘,", label: "Settings" },
];

const regions = [
  {
    n: 1,
    title: "Activity bar",
    where: "Far left",
    body: "Five views: Explorer, Search, Connections, Checkpoint History and Modules, with Settings pinned at the bottom. Clicking an icon swaps what the sidebar shows; it does not change the editor.",
  },
  {
    n: 2,
    title: "Sidebar",
    where: "Left of the editor",
    body: "Whatever the activity bar selected. In Explorer this is your project tree, with buttons for new file and new folder, and a context menu for rename, duplicate, move and delete.",
  },
  {
    n: 3,
    title: "Editor tabs",
    where: "Across the top",
    body: "One tab per open file. A dot instead of a close button means unsaved changes — closing that tab will ask before discarding them.",
  },
  {
    n: 4,
    title: "Editor and checkpoint gutter",
    where: "Centre",
    body: "Your VeraScript, with the checkpoint range drawn as a blue track down the gutter beside the line numbers. This is the part you will interact with most.",
  },
  {
    n: 5,
    title: "Checkpoint metadata",
    where: "Right",
    body: "The inspector for whichever checkpoint is selected — row and column counts, duration, the change against the previous checkpoint, the schema, and a per-step breakdown of the run.",
  },
  {
    n: 6,
    title: "Bottom panel",
    where: "Below the editor",
    body: "Results table, Profile tables, Console and Problems. Collapse it with the chevron when you want the editor full height.",
  },
  {
    n: 7,
    title: "Status bar",
    where: "Very bottom",
    body: "Project name, where the run will execute (locally or on a server), the language and the file encoding.",
  },
];

export default function InterfacePage() {
  return (
    <>
      <h1>Interface tour</h1>
      <p className="lede">
        VeraTracer Desktop puts the editor, the checkpoint history and the
        results of a run in one window. This page walks through each region,
        what it controls, and the shortcuts worth learning first.
      </p>
      <Callout>
        <p>
          This tour is being rewritten for the current window, with new screenshots. Some names have changed since it
          was written: the inspector is now the <strong>Step Result</strong> pane, and there are{" "}
          <strong>Steps</strong> and <strong>Proof</strong> panes beside it. The{" "}
          <Link href="/docs/app/shortcuts">shortcuts</Link> are current.
        </p>
      </Callout>

      <div className="not-prose mb-10 overflow-hidden rounded-xl border border-brand-line">
        <Image
          src="/app-screenshot.png"
          alt="VeraTracer Desktop with the activity bar and explorer on the left, the VeraScript editor and its checkpoint gutter in the centre, the checkpoint metadata inspector on the right, and the results panel below."
          width={2560}
          height={1600}
          className="w-full"
          sizes="(max-width: 768px) 100vw, 720px"
        />
      </div>

      <h2>The regions</h2>
      <div className="not-prose mb-10 flex flex-col gap-4">
        {regions.map((r) => (
          <div
            key={r.n}
            className="flex gap-4 rounded-xl border border-brand-line bg-white p-5"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-blue font-mono text-[12px] font-semibold text-white">
              {r.n}
            </span>
            <div className="min-w-0">
              <div className="mb-1 flex flex-wrap items-baseline gap-2.5">
                <h3 className="!mt-0 !mb-0 font-heading text-[15.5px] font-semibold">
                  {r.title}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-brand-muted-2">
                  {r.where}
                </span>
              </div>
              <p className="text-[14.5px] leading-relaxed text-brand-muted">
                {r.body}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h2>Starting a session</h2>
      <p>
        The app opens on a welcome screen rather than a preloaded workspace.
        Choose <strong>New</strong> to create an empty project,{" "}
        <strong>Open</strong> to point at a folder on disk,{" "}
        <strong>Sample</strong> for the bundled example, or pick something from{" "}
        <strong>Recents</strong>. Whatever you had open last is restored on the
        next launch, unless you explicitly closed it.
      </p>

      <h2>Working in the editor</h2>
      <h3>The toolbar</h3>
      <p>Three controls sit above the editor:</p>
      <ul>
        <li>
          <strong>Commands</strong> — the command builder. Inserts a ready-made
          template for any supported statement so you do not have to remember
          argument order.
        </li>
        <li>
          <strong>Validate</strong> — parses the script and reports problems
          without executing it. Useful before a run that reads a large source.
        </li>
        <li>
          <strong>Table Mode</strong> — promotes the results table to the main
          workspace and moves the code into a smaller panel below. Worth
          switching to when you are reading output rather than writing steps.
        </li>
      </ul>

      <h3>The checkpoint gutter</h3>
      <p>
        The blue track beside the line numbers is the range that will run. It
        has a handle at each end, and it stays in sync with the Checkpoint
        History pane — moving one moves the other. Each file remembers its own
        range.
      </p>
      <ul>
        <li>
          <strong>Drag a handle</strong> to grow or shrink the range from either
          end.
        </li>
        <li>
          <strong>Single click</strong> a checkpoint to move the nearest handle
          to it.
        </li>
        <li>
          <strong>Double click</strong> a checkpoint to collapse the range down
          to that one step.
        </li>
      </ul>
      <p>
        Steps outside the range keep their computed state instead of running
        again — see <Link href="/docs/script/guide/checkpoints">Checkpoints</Link> for what
        that means in practice.
      </p>

      <h3>Running</h3>
      <p>
        Press <code>⌘R</code> or use the Run button in the corner of the editor.
        While a run is in progress the button becomes Stop, and{" "}
        <code>⌘.</code> cancels. Result panels stay empty until a real run
        finishes, so anything you see in them came from your data.
      </p>

      <h2>Reading the inspector</h2>
      <p>
        Selecting a checkpoint updates the right-hand panel. The most useful
        habit is watching the comparison against the previous checkpoint — a
        filter that removed far more rows than you expected shows up there
        before it shows up in your results.
      </p>
      <p>
        Underneath, <strong>Rows across run</strong> plots the row count at each
        step, <strong>Schema</strong> lists the fields present at this point,
        and <strong>Checkpoint run</strong> breaks the run down step by step
        with the source line and timing for each.
      </p>

      <h2>The bottom panel</h2>
      <table>
        <thead>
          <tr>
            <th>Tab</th>
            <th>Shows</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Results table</td>
            <td>
              Rows produced by the selected checkpoint. Can be exported to CSV.
            </td>
          </tr>
          <tr>
            <td>Profile tables</td>
            <td>Summary statistics for the columns in that result.</td>
          </tr>
          <tr>
            <td>Console</td>
            <td>Output from the run as it happens.</td>
          </tr>
          <tr>
            <td>Problems</td>
            <td>
              Diagnostics from Validate, and any error that stopped a run.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Rearranging the window</h2>
      <p>
        The sidebar, inspector and bottom panel can each be dragged to a new
        width or height, or collapsed entirely with <code>⌘B</code>,{" "}
        <code>⌘⌥B</code> and <code>⌘J</code>. Sizes persist, so a layout you
        set up stays put between sessions.
      </p>

      <h2>Keyboard shortcuts</h2>
      <p>
        These come from the native menu, so they behave the way they do in any
        other application on your system. On Windows and Linux, use{" "}
        <code>Ctrl</code> wherever <code>⌘</code> is shown.
      </p>
      <div className="not-prose mb-6 grid gap-x-8 gap-y-1 sm:grid-cols-2">
        {shortcuts.map((s) => (
          <div
            key={s.keys}
            className="flex items-baseline justify-between gap-3 border-b border-brand-line py-2"
          >
            <span className="text-[14.5px] text-brand-muted">{s.label}</span>
            <kbd className="shrink-0 rounded-md border border-brand-line bg-brand-surface-2 px-2 py-0.5 font-mono text-[12px] text-foreground">
              {s.keys}
            </kbd>
          </div>
        ))}
      </div>
      <p>
        <code>⌘⇧P</code> is the one worth learning first — every action above is
        in the command palette, so you do not have to memorise the rest.
      </p>
      <p>
        This is the short list. The{" "}
        <Link href="/docs/app/shortcuts">keyboard shortcuts reference</Link> has
        every binding grouped by task, with a switcher for macOS, Windows and
        Linux.
      </p>

      <hr />
      <p>
        Next, see how the checkpoint model works underneath the interface in{" "}
        <Link href="/docs/script/guide/checkpoints">Checkpoints</Link>, or start writing
        steps with the{" "}
        <Link href="/docs/script">VeraScript reference</Link>.
      </p>
    </>
  );
}
