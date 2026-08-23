import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Conventions" };

export default function ConventionsPage() {
  return (
    <>
      <h1>Conventions</h1>
      <p className="lede">
        VeraScript has few rules, and most of them exist so the editor can line
        your script up against its checkpoint track.
      </p>

      <h2>Quoting</h2>
      <ul>
        <li>
          <strong>Strings are double-quoted.</strong> File paths and match
          values both take quotes, as in <code>&quot;data/customers.csv&quot;</code>{" "}
          and <code>&quot;active&quot;</code>.
        </li>
        <li>
          <strong>Field names are bare.</strong> Columns are written without
          quotes — <code>status</code>, or <code>[id, name, region]</code> in a
          select.
        </li>
      </ul>
      <p>
        The distinction is deliberate: quotes mean a literal value, bare words
        mean a column in the data.
      </p>

      <h2>Comments</h2>
      <p>
        Comments start with <code>{"//"}</code> and run to the end of the line.
        They are ignored by the runtime.
      </p>
      <pre>
        <code>{`// Branch: 90-day cohort window.
// Result was +12% retention vs the baseline.
let windowed = filter(report, cohort, "q3_signups")`}</code>
      </pre>
      <p>
        A comment above a branching step is the cheapest documentation you will
        ever write — it tells the next reader why the branch exists, which the
        checkpoint graph alone cannot.
      </p>

      <h2>One step per line</h2>
      <p>
        Keep each statement on its own line. The gutter checkpoint track maps
        line numbers to checkpoints, so a statement split across lines makes the
        range harder to read and select.
      </p>

      <h2>Naming values</h2>
      <p>
        Value names become checkpoint names, so they show up in the checkpoint
        history, the inspector and the branch graph. Prefer names that describe
        the state of the data rather than the operation that produced it:
      </p>
      <table>
        <thead>
          <tr>
            <th>Prefer</th>
            <th>Over</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>active</td>
            <td>filtered</td>
          </tr>
          <tr>
            <td>report</td>
            <td>selected</td>
          </tr>
          <tr>
            <td>cleaned_v2</td>
            <td>step3</td>
          </tr>
        </tbody>
      </table>

      <h2>Validating a script</h2>
      <p>
        <strong>Validate</strong> parses a script and reports problems without
        executing it, which is useful on a workflow that reads a large source.
        Anything it finds appears in the <strong>Problems</strong> panel
        alongside the console.
      </p>
      <p>
        Validation checks the shape of your script. It cannot tell you that a
        field name is missing from the data — for that, run the step and read
        the row and column counts in the{" "}
        <Link href="/docs/checkpoints">checkpoint inspector</Link>.
      </p>
    </>
  );
}
