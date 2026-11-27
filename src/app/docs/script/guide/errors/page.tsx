import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "@/components/docs/example";

export const metadata: Metadata = {
  title: "Reading errors",
  description: "What VeraScript's error messages mean and how to fix the most common ones.",
};

export default function ErrorsPage() {
  return (
    <>
      <h1>Reading errors</h1>
      <p className="lede">
        When a step cannot run, VeraScript stops at that line and says why, in words, usually with the fix. Nothing
        after it runs, and nothing before it is lost. These are the messages you will see most.
      </p>

      <h2 id="where">Where the message appears</h2>
      <p>
        In the app, the line with the problem is marked in the editor and the message shows beside it and in the
        console. Most mistakes — a misspelt operation, a missing value, a name used too early — are found as you type,
        before anything runs. Mistakes that depend on the data, such as a column that does not exist, are found when the
        step runs.
      </p>

      <h2 id="misspelt-column">A column that is not there</h2>
      <Example id="guide-misspelt" />
      <p>
        Check the spelling against the table: click the step it reads to see its columns. Capital letters matter.
      </p>

      <h2 id="misspelt-operation">An operation that is not there</h2>
      <Example id="error-unknown-operation" />

      <h2 id="missing-value">Something an operation needs</h2>
      <Example id="error-missing-argument" />
      <p>
        Each operation&apos;s page lists what it needs and what is optional, under <em>Parameters</em>.
      </p>

      <h2 id="wrong-kind">The wrong kind of value</h2>
      <Example id="error-sum-text" />
      <p>
        A column holds one <Link href="/docs/script/guide/values">kind of value</Link>. When numbers arrive as text — with
        thousands separators, or a stray word in one cell — the load step says so; convert them with{" "}
        <Link href="/docs/script/functions/number">number</Link>.
      </p>

      <h2 id="name-too-early">A name used before its step</h2>
      <Example id="guide-name-before" />
      <p>
        Steps run top to bottom, so a step can only read tables made above it. Move the line down, or the one it reads up.
      </p>

      <h2 id="step-in-step">An operation inside an operation</h2>
      <Example id="top-five" />

      <h2 id="file">A file that cannot be read</h2>
      <Example id="load-fails-missing" />
      <p>
        Paths are relative to the project folder (or the data folder, if you chose one in Settings). Check the folder
        and the spelling, including the extension.
      </p>
    </>
  );
}
