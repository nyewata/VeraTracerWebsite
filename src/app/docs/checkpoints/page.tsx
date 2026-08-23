import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Checkpoints" };

export default function CheckpointsPage() {
  return (
    <>
      <h1>Checkpoints</h1>
      <p className="lede">
        A checkpoint is the state of your workflow at one step. VeraTracer
        records them as your script runs, which is what makes it possible to
        branch, compare and rewind without recomputing everything.
      </p>

      <h2>Where checkpoints come from</h2>
      <p>
        You do not create checkpoints by hand. VeraTracer reads your script and
        discovers them from the statements themselves — each step that produces
        a named value is a point it can return to. In this script there are
        four:
      </p>
      <pre>
        <code>{`let raw = load.csv("data/customers.csv")   // L4 — checkpoint
let active = filter(raw, status, "active") // L5 — checkpoint
let report = select(active, [id, name, region]) // L6 — checkpoint
export.csv(report, "data/active-customers.csv") // L7 — checkpoint`}</code>
      </pre>
      <p>
        Because they are derived from the code, checkpoints stay in sync with
        it. Rename a value or reorder two steps and the checkpoint list follows.
      </p>

      <h2>The checkpoint range</h2>
      <p>
        Runs are scoped to a range with a start and an end, shown as the blue
        track in the editor gutter and mirrored in the Checkpoint History pane.
        The two views always agree, and each file remembers its own range.
      </p>
      <ul>
        <li>
          <strong>Drag an endpoint</strong> to grow or shrink the range from
          either side.
        </li>
        <li>
          <strong>Single click</strong> a checkpoint to move the nearest
          endpoint to it.
        </li>
        <li>
          <strong>Double click</strong> a checkpoint to collapse the range down
          to just that one step.
        </li>
      </ul>
      <p>
        Steps outside the range are not re-executed. This is the difference
        between changing your last line and waiting for a full pipeline again.
      </p>

      <h2>Reading a checkpoint</h2>
      <p>
        Selecting a checkpoint updates the inspector on the right. It reports:
      </p>
      <table>
        <thead>
          <tr>
            <th>Field</th>
            <th>What it tells you</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>rows</td>
            <td>How many rows this step produced.</td>
          </tr>
          <tr>
            <td>columns</td>
            <td>How wide the result is at this point.</td>
          </tr>
          <tr>
            <td>duration</td>
            <td>How long this step took on the last run.</td>
          </tr>
          <tr>
            <td>vs. previous</td>
            <td>
              The change against the checkpoint before it — the quickest way to
              spot a filter that removed far more than you expected.
            </td>
          </tr>
          <tr>
            <td>schema</td>
            <td>The fields present in the result at this step.</td>
          </tr>
        </tbody>
      </table>

      <h2>Branching</h2>
      <p>
        Branching lets you try a second approach from a checkpoint without
        disturbing the first. Both branches keep their own results, so you can
        compare them side by side before deciding which one to keep.
      </p>
      <p>
        A branch that does not work out costs you nothing: discard it and the
        checkpoint it came from is still intact, still computed, still ready to
        branch from again.
      </p>

      <h2>Rewinding</h2>
      <p>
        Rewinding returns the workspace to an earlier checkpoint. The engine
        restores that recorded state rather than replaying the pipeline from the
        top, which is why it is effectively instant regardless of how expensive
        the earlier steps were.
      </p>

      <hr />
      <p>
        Next, see the statements you can build workflows from in the{" "}
        <Link href="/docs/verascript">VeraScript reference</Link>.
      </p>
    </>
  );
}
