import type { Metadata } from "next";
import Link from "next/link";
import { AppShot, Legend } from "@/components/docs/app-shot";

export const metadata: Metadata = {
  title: "Tour of the window",
  description: "The parts of the VeraTracer Desktop window: menus, project, steps, the result table and the Proof pane.",
};

export default function InterfacePage() {
  return (
    <>
      <h1>Tour of the window</h1>
      <p className="lede">
        One analysis fills the window: its steps down the left, the result of the step you chose in the middle. Everything
        else is a menu or a pane you open when you need it.
      </p>

      <AppShot
        id="window"
        priority
        alt="The VeraTracer Desktop window with eight parts numbered: menu bar, project pane, Steps pane, step heading, Next bar, result table, view switch and the row count below the table."
      />
      <Legend
        items={[
          {
            name: "Menu bar.",
            text: (
              <>
                <strong>Data</strong>, <strong>Prepare</strong> and <strong>Analyze</strong> hold the tools;{" "}
                <strong>Run</strong> holds running and evidence. On macOS it is the system menu bar at the top of the
                screen.
              </>
            ),
          },
          {
            name: "Project.",
            text: (
              <>
                The project&apos;s four places: Data, Analyses, Outputs and Evidence. Click an analysis to open it. See{" "}
                <Link href="/docs/app/projects">Projects</Link>.
              </>
            ),
          },
          {
            name: "Steps.",
            text: (
              <>
                The open analysis, one step per tool applied, with how many rows each result has. Click a step to see its
                result. See <Link href="/docs/app/steps">Steps</Link>.
              </>
            ),
          },
          {
            name: "Step heading.",
            text: (
              <>
                The analysis and the step on screen, with <strong>Edit step</strong> to change it, the{" "}
                <strong>Proof</strong> status, and the view switch.
              </>
            ),
          },
          {
            name: "Next.",
            text: (
              <>
                The tools you most often want after this step, and <strong>Remove step</strong> (or{" "}
                <strong>Undo</strong> after a change). See <Link href="/docs/app/tools">Applying a tool</Link>.
              </>
            ),
          },
          {
            name: "Result table.",
            text: (
              <>
                The chosen step&apos;s full result. Click a column heading for its totals; right-click a value to filter by
                it. See <Link href="/docs/app/results">The result table</Link>.
              </>
            ),
          },
          {
            name: "Steps or Script.",
            text: (
              <>
                The same analysis as steps or as VeraScript text (⌘E). See{" "}
                <Link href="/docs/app/script-mode">Script mode</Link>.
              </>
            ),
          },
          {
            name: "Row count and totals.",
            text: (
              <>
                How many rows the result has, out of how many the step read. With a column chosen, its count, total,
                smallest, largest and number of different values.
              </>
            ),
          },
        ]}
      />

      <h2 id="project">The project pane</h2>
      <AppShot
        id="tour-project"
        alt="The project pane: Data with four CSV files, Analyses with five tests, and the empty Outputs and Evidence places."
      />
      <p>
        Each place counts its files. <strong>Data</strong> holds what you imported; it is never changed.{" "}
        <strong>Analyses</strong> holds your analyses (the <strong>+</strong> beside it makes a new one).{" "}
        <strong>Outputs</strong> holds your exports: click one to open the analysis that made it.{" "}
        <strong>Evidence</strong> holds sealed runs, by analysis and date. Hide the pane with{" "}
        <strong>View › Project</strong> (⌘B).
      </p>

      <h2 id="steps">The Steps pane</h2>
      <AppShot id="tour-steps" alt="The Steps pane listing three steps with their row counts: 1,243, 6 and 6." />
      <p>
        One line per step, numbered in order, with its row count and a mark for its state: <strong>●</strong> done,{" "}
        <strong>◇</strong> needs re-running, <strong>○</strong> not run, <strong>✕</strong> an error. Hover over the mark
        for its meaning in words. Use ↑ and ↓ to move between steps. Hide the pane with <strong>View › Steps</strong>{" "}
        (⇧⌘B).
      </p>

      <h2 id="footer">Below the table</h2>
      <AppShot
        id="tour-foot"
        alt="The totals of the invoice_id column: Count 6, Sum 5,310, Min 102, Max 1243, Distinct 6."
      />
      <p>
        On the left, the line says how many rows the result has and how many the step read:{" "}
        <strong>6 rows of 1,243 (0.48%)</strong>. Click a column heading and its totals appear on the right, like a
        spreadsheet&apos;s status bar. They are worked out over
        the whole result, not just the rows on screen: use them to check a total against a ledger before you go on.
      </p>

      <h2 id="panes">Moving and hiding panes</h2>
      <p>
        Every pane has a <strong>⋯</strong> button at its top right: move the pane to the other side or to the bottom, or
        hide it. The <strong>View</strong> menu shows and hides each one: Project, Steps, Step Result, Results and Console,
        and Proof. <strong>View › Reset Layout</strong> puts everything back.
      </p>

      <h2 id="status-bar">The status bar</h2>
      <p>
        The bar along the bottom names the open project, its folder&apos;s name (the pictures show the sample,{" "}
        <strong>Sample workspace</strong>). <strong>Running locally</strong> says your analyses run on this
        computer, with your data never leaving it. Running on a server is being developed: see{" "}
        <Link href="/docs/app/hosted-runs">Hosted runs</Link>.
      </p>
    </>
  );
}
