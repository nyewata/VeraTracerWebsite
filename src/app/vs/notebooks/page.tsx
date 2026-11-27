import type { Metadata } from "next";
import { catalog } from "@/content/script/language";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";

export const metadata: Metadata = {
  title: "VeraTracer vs notebooks",
  description:
    "Notebooks are excellent for narrative and plots. They are poor at history. An honest comparison with VeraTracer's checkpoint model.",
};

const rows: { q: string; nb: string; vt: string }[] = [
  {
    q: "Re-running one step",
    nb: "Re-run the cell — but every downstream cell now holds stale values until you remember to re-run those too.",
    vt: "Pick a checkpoint range. Steps outside it keep their computed state; nothing goes stale.",
  },
  {
    q: "Trying a second approach",
    nb: "Duplicate the notebook, or comment out the old cell and hope you can reconstruct it.",
    vt: "Branch from a checkpoint. Both versions keep their own results, side by side.",
  },
  {
    q: "Going back",
    nb: "Restart the kernel and re-run from the top.",
    vt: "Rewind. Recorded state is restored, so it costs the same whether the step took 20ms or 20 minutes.",
  },
  {
    q: "What ran, in what order",
    nb: "Execution counts, if nobody has cleared them. Cell order on screen need not match order of execution.",
    vt: "The file is the order. Checkpoints are derived from it, so they cannot disagree.",
  },
  {
    q: "Reviewing a change",
    nb: "A JSON diff containing outputs, metadata and base64 images.",
    vt: "A text diff of a .verascript file.",
  },
  {
    q: "Handing it to someone else",
    nb: "Works if they have the same environment, the same data paths and run the cells in the right order.",
    vt: "A script plus a project folder.",
  },
];

export default function NotebooksPage() {
  return (
    <PageShell
      title="VeraTracer vs notebooks"
      lede="Notebooks are the default tool for exploratory analysis, and deservedly so. This page is about the one thing they are genuinely bad at — and it happens to be the thing VeraTracer is built around."
    >
      <h2>What notebooks are better at</h2>
      <p>
        Worth saying first, because it is true and because a comparison that
        pretends otherwise is not worth reading:
      </p>
      <ul>
        <li>
          <strong>Narrative.</strong> Prose, maths and code interleaved is a
          genuinely good way to explain a result to a person. VeraTracer has no
          answer to that.
        </li>
        <li>
          <strong>Plots inline.</strong> Seeing a chart next to the code that
          produced it is hard to beat for exploration.
        </li>
        <li>
          <strong>The ecosystem.</strong> Any Python library, immediately.
          VeraScript has {catalog.length} operations, built for audit tests, and nothing outside them.
        </li>
        <li>
          <strong>Teaching and reporting.</strong> A notebook is a document. A
          VeraScript file is a pipeline.
        </li>
      </ul>
      <p>
        If your work is mostly <em>explaining</em>, a notebook is the right
        tool and this page is not an argument against it.
      </p>

      <h2>The problem: hidden state</h2>
      <p>
        A notebook has two orders — the order cells appear on screen, and the
        order you actually ran them. Nothing keeps those in sync. The variables
        in memory are the product of whatever sequence of executions happened
        to occur, including cells you have since edited or deleted.
      </p>
      <p>This produces a specific, familiar failure:</p>
      <ol>
        <li>You run cells 1 through 8 and get a number you like.</li>
        <li>You go back and fix a filter in cell 3.</li>
        <li>
          Cells 4 to 8 still hold values computed from the <em>old</em> filter.
        </li>
        <li>
          You either re-run everything from the top — paying full cost for a
          one-line change — or you re-run selectively and quietly carry a
          mixture of old and new state.
        </li>
      </ol>
      <p>
        The second option is the dangerous one, because nothing about the
        notebook looks wrong afterwards.
      </p>

      <h2>What VeraTracer does instead</h2>
      <p>
        The script is the single order of execution. Steps become{" "}
        <Link href="/docs/script/guide/checkpoints">checkpoints</Link> derived from the file
        itself, so there is no second source of truth to fall out of sync. Re-running
        means selecting a range, and everything outside that range keeps state
        it already computed.
      </p>
      <p>
        The trade is real and worth stating plainly: you give up a general
        purpose language and inline plots, and you get history that cannot lie
        to you.
      </p>

      <h2>Side by side</h2>
      <div className="not-prose mb-10 overflow-x-auto rounded-2xl border border-brand-line bg-white">
        <table className="w-full min-w-[620px] border-collapse text-[14px]">
          <thead>
            <tr className="border-b border-brand-line">
              <th className="w-[22%] px-5 py-3 text-left font-mono text-[11.5px] uppercase tracking-[0.07em] text-brand-muted-2">
                Task
              </th>
              <th className="px-5 py-3 text-left font-mono text-[11.5px] uppercase tracking-[0.07em] text-brand-muted-2">
                Notebook
              </th>
              <th className="px-5 py-3 text-left font-mono text-[11.5px] uppercase tracking-[0.07em] text-[#1D5FE0]">
                VeraTracer
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.q} className={i > 0 ? "border-t border-brand-line" : ""}>
                <td className="px-5 py-3.5 align-top font-medium text-foreground">
                  {r.q}
                </td>
                <td className="px-5 py-3.5 align-top leading-relaxed text-brand-muted">
                  {r.nb}
                </td>
                <td className="px-5 py-3.5 align-top leading-relaxed text-brand-muted">
                  {r.vt}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>When to stay where you are</h2>
      <p>Do not switch if:</p>
      <ul>
        <li>
          You need libraries. VeraScript does not have <code>scikit-learn</code>,
          and pretending otherwise would waste your afternoon.
        </li>
        <li>
          Your output is a document for humans rather than a dataset.
        </li>
        <li>Charts are the point of the work.</li>
      </ul>
      <p>Consider it if:</p>
      <ul>
        <li>
          You have re-run an expensive pipeline because you changed its last
          step.
        </li>
        <li>
          You keep several near-identical copies of the same analysis to
          compare approaches.
        </li>
        <li>
          You have ever shipped a number and been unable to reconstruct exactly
          how it was produced.
        </li>
      </ul>

      <hr />
      <p>
        The clearest way to see the difference is the{" "}
        <Link href="/docs/script/recipes">worked example</Link>, where the first
        hypothesis turns out to be wrong and the branch is what saves the
        afternoon.
      </p>
    </PageShell>
  );
}
