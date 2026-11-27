import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/docs/page-bits";

export const metadata: Metadata = {
  title: "Checkpoints and re-running",
  description: "How VeraTracer saves every step's result, re-runs only what changed, and re-performs everything for evidence.",
};

export default function CheckpointsGuidePage() {
  return (
    <>
      <h1>Checkpoints and re-running</h1>
      <p className="lede">
        Every step&apos;s result is saved when it runs. That saved result is a checkpoint: you can click back to it,
        and the next run uses it instead of computing it again, as long as nothing it depends on has changed.
      </p>

      <h2 id="what-is-saved">What is saved</h2>
      <p>
        Each step&apos;s table is written to the project&apos;s checkpoint folder, named after the step. With it,
        VeraTracer keeps a fingerprint of everything that made it: the step as written, the steps it reads, and — for a
        load — the file itself. You can delete the checkpoint folder at any time; the next run makes it again.
      </p>

      <h2 id="reuse">What a run re-uses</h2>
      <p>
        When you run again, a step whose fingerprint has not changed is taken from its checkpoint. A step that has
        changed runs, and so does every step after it that reads it — but nothing else. In practice:
      </p>
      <ul>
        <li>Change a threshold in the fifth step, and only the fifth step and those that read it run again.</li>
        <li>Replace the data file, and everything from its load step runs again.</li>
        <li>
          Rename a step, and nothing runs again: names are not part of the fingerprint, so a tidier name costs nothing.
        </li>
      </ul>
      <p>
        The step list shows where each result came from: <em>saved</em> when it was taken from its checkpoint,{" "}
        <em>out of date</em> when what it depends on has changed since.
      </p>

      <h2 id="part-of-a-script">Running part of a script</h2>
      <p>
        You can run a range of steps instead of the whole script. Steps outside the range keep their saved results;
        one that has none yet runs anyway, since a step after it needs it.
      </p>

      <h2 id="evidence">Running for evidence</h2>
      <p>
        <strong>Run › Run for Evidence</strong> ignores every checkpoint and runs the whole script from the source files.
        It then seals a record of the run: the script, a fingerprint of every file it read, each step&apos;s row count
        and control totals, and what it wrote. Anyone with the project can re-perform the record later and see whether
        the same script on the same files still gives the same answer.
      </p>
      <Callout>
        <p>
          Explore with ordinary runs, which are fast because they re-use checkpoints. Run for evidence once the analysis
          is final, so the record is made from the source files and nothing else.
        </p>
      </Callout>
      <p>
        <Link href="/docs/script/operations">Every operation</Link> takes part in this the same way; none needs anything
        extra written for it.
      </p>
    </>
  );
}
