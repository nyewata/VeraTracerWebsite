import type { Metadata } from "next";
import Link from "next/link";
import { AppShot, Legend } from "@/components/docs/app-shot";

export const metadata: Metadata = {
  title: "Script mode",
  description: "See and edit a VeraTracer analysis as VeraScript text, run part of it, and read each step's result.",
};

export default function ScriptModePage() {
  return (
    <>
      <h1>Script mode</h1>
      <p className="lede">
        The same analysis, written out. Each step you applied is one line of VeraScript; change a line and the step
        changes. Use it to read an analysis top to bottom, or to make an edit faster than a form allows.
      </p>

      <h2 id="switch">Switch views</h2>
      <p>
        Click <strong>Script</strong> at the top right of an analysis, or choose <strong>View › Script Mode</strong> (⌘E;
        Ctrl+E on Windows and Linux). <strong>Steps</strong>, or ⌘E again, switches back. Both views show the same step
        chosen, and both save to the same file.
      </p>
      <AppShot
        id="script-mode"
        alt="Script mode: the duplicate payments analysis as four lines of VeraScript with numbered checkpoints in the margin, the Step Result pane on the right, and the result table below."
      />
      <Legend
        items={[
          {
            name: "The margin.",
            text: "Line numbers, with a circle on each line that is a step. The bracket marks the steps Run will run; the blue fill is the step whose result is shown.",
          },
          {
            name: "The script.",
            text: (
              <>
                One step per line. Type to change it; the colours show names, text and numbers. The{" "}
                <Link href="/docs/script">Script documentation</Link> explains every word.
              </>
            ),
          },
          {
            name: "Commands and Run.",
            text: "Commands builds a step from a short form and writes it into the script where the cursor is; Run runs the bracketed steps (⌘R).",
          },
          {
            name: "Step Result.",
            text: "The chosen step's rows, columns and change from the step before, a chart of the row count across the run, and the result's columns (View › Step Result, ⌥⌘B).",
          },
          {
            name: "Results and Console.",
            text: "The result table, profiles of each column, everything the run printed, and any problems in the script (View › Results and Console, ⌘J).",
          },
        ]}
      />

      <h2 id="run-part">Run part of an analysis</h2>
      <p>
        By default <strong>Run</strong> runs every step; the status bar says <strong>Run all steps</strong>. To run less:
      </p>
      <ul>
        <li>Click a step&apos;s line number to run only that step.</li>
        <li>Shift-click another line number to run the steps between.</li>
        <li>Drag the bracket&apos;s ends to change the range; double-click a line number to choose every step again.</li>
      </ul>
      <p>
        Steps outside the range keep their saved results, and a step in the range uses them for its input. That is what
        makes a change to the last step of a long analysis quick to try. If a saved result is out of date, VeraTracer says
        so. <Link href="/docs/script/guide/checkpoints">Checkpoints and re-running</Link> explains how this works.
      </p>

      <h2 id="problems">Mistakes in the script</h2>
      <p>
        <strong>Run › Validate</strong> (⇧⌘V) checks the script without running it. A mistake is marked on its line and
        listed under <strong>Problems</strong>, in plain words, with what was expected. <Link href="/docs/script/guide/errors">Reading errors</Link> goes through the common ones.
      </p>

      <h2 id="when">When to use which view</h2>
      <p>
        The Steps view is for working: each tool&apos;s form only offers what fits, and each result is a click away. Script
        mode is for reading a whole analysis at once, copying steps between analyses, and changes like renaming a step
        everywhere it is used. Nothing is lost going back and forth: a step you write by hand shows in Steps like any
        other, and a step the forms can express opens with <strong>Edit step</strong>.
      </p>
    </>
  );
}
