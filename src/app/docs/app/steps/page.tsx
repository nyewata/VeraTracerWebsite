import type { Metadata } from "next";
import Link from "next/link";
import { AppShot } from "@/components/docs/app-shot";

export const metadata: Metadata = {
  title: "Steps",
  description: "Choose, change, remove and re-run the steps of a VeraTracer analysis, and undo a change.",
};

const STATES = [
  { glyph: "●", word: "Done", means: "The step ran and its result is saved." },
  { glyph: "◇", word: "Needs re-run", means: "The step, or a step it reads, was changed since it ran. Its result may be out of date." },
  { glyph: "○", word: "Not run", means: "The step has not run yet." },
  { glyph: "◐", word: "Running", means: "The step is running now." },
  { glyph: "✕", word: "Error", means: "The step stopped with an error. Click it to see the message above its table." },
];

export default function StepsPage() {
  return (
    <>
      <h1>Steps</h1>
      <p className="lede">
        An analysis is a list of steps, each reading the result of an earlier one. You can look at any step&apos;s
        result, change any step, and VeraTracer re-runs only what the change affects.
      </p>

      <h2 id="the-pane">The Steps pane</h2>
      <AppShot
        id="tour-steps"
        alt="The Steps pane: 1 Load ap_invoices.csv, 1,243 rows; 2 Duplicates of vendor_id, invoice_no, amount, 6 rows, chosen; 3 Export to duplicate-payments.xlsx, 6 rows."
      />
      <p>
        Each line shows the step&apos;s number, what it does in words, how many rows its result has, and its state. A
        step with <strong>0</strong> rows found nothing, which for an audit test is often the answer you hoped for.
      </p>
      <table>
        <thead>
          <tr>
            <th>Mark</th>
            <th>State</th>
            <th>What it means</th>
          </tr>
        </thead>
        <tbody>
          {STATES.map((state) => (
            <tr key={state.word}>
              <td>
                <span aria-hidden>{state.glyph}</span>
              </td>
              <td>{state.word}</td>
              <td>{state.means}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 id="choose">Look at a step</h2>
      <p>
        Click a step, or use ↑ and ↓ in the pane. The table shows that step&apos;s result, and the heading names it.
        Results are saved, so moving between steps is instant and runs nothing.
      </p>

      <h2 id="edit">Change a step</h2>
      <ol className="docs-steps">
        <li>Choose the step.</li>
        <li>
          Click <strong>Edit step</strong> in the heading. The tool&apos;s form opens, titled <strong>Edit:</strong> and
          the tool&apos;s name, filled in with what the step uses now.
        </li>
        <li>
          Change what you need. The note under the title names the later steps that read this one: they will run again
          too.
        </li>
        <li>
          Click <strong>Update step</strong>. The step runs, then every step after it.
        </li>
      </ol>
      <AppShot
        id="edit-step"
        labels={false}
        alt="The Edit: Find duplicates form, filled in with the step's columns, and an Update step button."
      />

      <h2 id="undo">Undo a change</h2>
      <p>
        Choose <strong>Edit › Undo Step Change</strong> (⌥⌘Z; Ctrl+Alt+Z on Windows and Linux), or click{" "}
        <strong>Undo</strong> in the Next bar, which replaces <strong>Remove step</strong> right after a change. It
        undoes the last step you applied, edited or removed. <strong>Edit › Redo Step Change</strong> (⌥⇧⌘Z) puts it
        back. Each analysis keeps its own history of the last 100 changes. Making a new change after an undo clears what
        Redo could have put back, as in any editor.
      </p>

      <h2 id="remove">Remove a step</h2>
      <p>
        On the analysis&apos;s last step, <strong>Remove step</strong> in the Next bar takes it back out. To remove a step
        in the middle, which later steps may read, do it in <Link href="/docs/app/script-mode">Script mode</Link>, where
        you can see what uses it.
      </p>

      <h2 id="rerun">Re-run out-of-date steps</h2>
      <p>
        When steps need a re-run, the top of the Steps pane says how many, with a <strong>Run</strong> button. It runs
        from the first out-of-date step to the end, and reuses the saved results of the steps before it. To run
        everything again from the files, choose <strong>Run › Run Analysis</strong> (⌘R).
      </p>
      <p>
        A step that has no result yet shows <strong>has no result yet</strong> in place of its table, with a button to
        run it.
      </p>
    </>
  );
}
