import type { Metadata } from "next";
import Link from "next/link";
import { AppShot } from "@/components/docs/app-shot";
import { Callout } from "@/components/docs/page-bits";

export const metadata: Metadata = {
  title: "Evidence and Verify",
  description: "Seal a VeraTracer run as evidence, re-perform it, verify a record from anyone, and save a workpaper report.",
};

const STATES = [
  { glyph: "○", label: "No evidence yet", means: "The analysis has never been run for evidence." },
  { glyph: "●", label: "Evidence recorded", means: "Sealed, and the script and data are unchanged since." },
  { glyph: "✓", label: "Verified", means: "Re-performed from the latest record, and every fingerprint matched." },
  {
    glyph: "◇",
    label: "Changed since evidence",
    means: "The script was edited, or a data file changed or went missing, after the record was made. It names what changed.",
  },
  {
    glyph: "◇",
    label: "Evidence not signed",
    means: "An older record with a checksum but no signature. Run for Evidence again to make a signed one.",
  },
  { glyph: "✕", label: "Verify failed", means: "Re-performing gave a different result. The differences are listed under Problems." },
  { glyph: "✕", label: "Evidence record altered", means: "The record file was edited after it was sealed, so it proves nothing." },
];

export default function EvidencePage() {
  return (
    <>
      <h1>Evidence and Verify</h1>
      <p className="lede">
        An evidence run seals exactly which data went in, which steps ran, and what came out. Anyone with the record can
        re-perform the analysis and check they get the same answer: a reviewer, a regulator, you next year.
      </p>

      <h2 id="proof-pane">The Proof pane</h2>
      <p>
        The heading of every analysis shows its proof status. Click it, or choose <strong>View › Proof</strong> (⇧⌘E),
        to open the Proof pane.
      </p>
      <AppShot
        id="proof-pane"
        alt="The Proof pane before any evidence run: No evidence yet, then Run for Evidence, Run Again and Compare, Save Workpaper Report, Verify a record file, Run with New Data and Save as Package."
      />
      <p>
        Below the actions, the pane lists what the latest record holds: <strong>Data used</strong>, each file with its
        fingerprint; <strong>Steps</strong>, each with its row count; <strong>Outputs</strong>, each file written;{" "}
        <strong>Seal</strong>, who ran it and who signed it; and <strong>Evidence history</strong>, every evidence run of
        this analysis, newest first.
      </p>

      <h2 id="run-for-evidence">Run for evidence</h2>
      <ol className="docs-steps">
        <li>Open the analysis.</li>
        <li>
          Choose <strong>Run › Run for Evidence</strong> (⇧⌘R), or click it in the Proof pane.
        </li>
      </ol>
      <p>
        VeraTracer saves the analysis, then runs every step again from the data files, ignoring saved results. It records:
      </p>
      <ul>
        <li>
          the whole script, so the record alone is enough to run it again, with its SHA-256 fingerprint;
        </li>
        <li>
          a fingerprint of every data file read, and for a file you imported as CSV, of the original you were given;
        </li>
        <li>
          each step&apos;s row count and control totals: for every column, how many values it holds and, for numbers,
          their sum;
        </li>
        <li>the same totals, and a fingerprint, for every file exported;</li>
        <li>who ran it, on which computer, with which version of VeraTracer, and when.</li>
      </ul>
      <p>
        The record is sealed and signed with this installation&apos;s key, then saved in the project&apos;s{" "}
        <code>evidence</code> folder as <code>evidence/&lt;analysis&gt;-&lt;time&gt;.json</code>. It appears under{" "}
        <strong>Evidence</strong> in the project pane. The seal means any later edit to the file shows; the signature
        means nobody else can make a record that passes as yours.
      </p>

      <h2 id="status">What the status says</h2>
      <table>
        <thead>
          <tr>
            <th>Mark</th>
            <th>Status</th>
            <th>What it means</th>
          </tr>
        </thead>
        <tbody>
          {STATES.map((state) => (
            <tr key={state.label}>
              <td>
                <span aria-hidden>{state.glyph}</span>
              </td>
              <td>{state.label}</td>
              <td>{state.means}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 id="run-again">Re-perform it</h2>
      <p>
        <strong>Run › Run Again and Compare</strong> runs the analysis from the latest record&apos;s sources and compares
        every fingerprint and total with what was sealed. If everything matches, the status becomes{" "}
        <strong>Verified</strong>. If not, the differences are listed under <strong>Problems</strong>: which file
        changed, which step&apos;s row count or total moved.
      </p>

      <h2 id="verify">Verify a record from someone else</h2>
      <ol className="docs-steps">
        <li>
          Choose <strong>Run › Verify Evidence Record…</strong>, or <strong>Verify a record file…</strong> in the Proof
          pane.
        </li>
        <li>
          Choose the record: an <code>evidence/….json</code> file, or a run log from <code>runs/</code>, whose latest
          entry is checked.
        </li>
      </ol>
      <p>
        VeraTracer checks the seal, re-runs the record&apos;s script from its data, compares everything, and shows a
        summary. A record inside the open project is re-run where the project is now, so a project that was moved, copied
        or unpacked from a <Link href="/docs/app/packages">package</Link> still verifies.
      </p>
      <p>
        The summary says who signed the record. If it was another installation, it shows that installation&apos;s key:
        confirm it with whoever made the record. Your own key is in the Proof pane under <strong>Seal</strong>; give it to
        reviewers who need to confirm records you make.
      </p>

      <h2 id="workpaper">Save a workpaper report</h2>
      <p>
        <strong>Run › Save Workpaper Report</strong> re-performs the latest evidence record and writes the result as a page
        to read, print and file: the data and its fingerprints, each step with its row count, the outputs, the seal, and
        whether re-performing matched. It is saved beside the record in <code>evidence</code> and opens when it is ready.
      </p>

      <h2 id="history">Every run is logged</h2>
      <p>
        Apart from evidence runs, every run of an analysis is appended to its log in <code>runs/</code>, each entry sealed
        and chained to the one before. Removing or editing an entry breaks every seal after it, so the history of a test
        cannot be quietly rewritten.
      </p>

      <Callout>
        <p>
          Evidence needs a project: the records live in its <code>evidence</code> folder. Keep the project folder with the
          engagement file, or save the analysis as an archive <Link href="/docs/app/packages">package</Link> with its
          data.
        </p>
      </Callout>
    </>
  );
}
