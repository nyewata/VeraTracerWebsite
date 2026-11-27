import type { Metadata } from "next";
import Link from "next/link";
import { AppShot, Legend } from "@/components/docs/app-shot";
import { Callout } from "@/components/docs/page-bits";

export const metadata: Metadata = {
  title: "Importing data",
  description: "Bring CSV, Excel and Parquet files into a VeraTracer project, look at them, and load them into an analysis.",
};

export default function DataPage() {
  return (
    <>
      <h1>Importing data</h1>
      <p className="lede">
        Import copies a file into the project&apos;s <code>data</code> folder. Your original stays where it was, untouched,
        and every analysis reads the copy.
      </p>

      <h2 id="import">Import a file</h2>
      <ol className="docs-steps">
        <li>
          Choose <strong>File › Import Data…</strong>, or click <strong>Import data…</strong> on the project&apos;s start
          page.
        </li>
        <li>Choose one or more files: CSV or TSV, Excel, Parquet or Arrow.</li>
      </ol>
      <p>
        The files appear under <strong>Data</strong> in the project pane. A file with the same name as one already there
        gets a number added, so nothing is overwritten.
      </p>
      <p>
        A CSV or TSV file is stored as Parquet, a compact copy that loads many times faster:{" "}
        <code>invoices.csv</code> becomes <code>data/invoices.parquet</code>. VeraTracer says so in a note, and keeps the
        original&apos;s fingerprint so evidence still names the file you were given. If the conversion found something
        to check before you rely on the copy, the note says what.
      </p>

      <h2 id="look">Look at a file first</h2>
      <p>
        Click a data file in the project pane, or <strong>View</strong> beside it on the start page. The table shows its
        rows and columns, marked <strong>Data, read only</strong>, with the analyses that already load it. Nothing is
        written. When you are ready, click <strong>Analyze this data</strong> to start an analysis that loads it.
      </p>

      <h2 id="load">Load it into an analysis</h2>
      <p>
        Every analysis starts with a <strong>Load data</strong> step. <strong>Analyze</strong> on the start page adds it
        for you. To load a second file into the same analysis (a vendor master to match invoices against, say), choose{" "}
        <strong>Data › Load data…</strong>.
      </p>
      <AppShot
        id="load-csv"
        alt="The Load data form with data/ap_invoices.csv chosen, showing File, Separator, Column names are on row, and Dates like 03/04/2025."
      />
      <Legend
        items={[
          { name: "File.", text: "The file to read, from the project's Data place. Exports of other analyses are listed too, marked as such." },
          {
            name: "Separator.",
            text: "For a text file: what separates its columns. Detect automatically is right for nearly every file.",
          },
          {
            name: "Column names are on row.",
            text: "For a report exported with a title or a few header lines above the table: the row the column names are on. Rows above it are skipped.",
          },
          {
            name: "Dates like 03/04/2025.",
            text: "How to read dates written with slashes: day first or month first. Left alone, VeraTracer tells from the values.",
          },
        ]}
      />
      <p>
        Once the file is read, the form also offers <strong>Keep as text</strong>, listing its columns. Tick account
        numbers, invoice numbers, postcodes and other codes, so that <code>00412</code> stays <code>00412</code> instead
        of becoming the number 412. VeraTracer keeps a column as text by itself when its values start with a zero, and
        says so.
      </p>
      <p>
        For an Excel file the form asks for the <strong>Sheet</strong> instead of a separator. Parquet and Arrow files
        carry their own column types and need nothing else.
      </p>

      <h2 id="notes">Notes on a loaded file</h2>
      <p>
        While it reads a file, VeraTracer notes what it noticed: columns it kept as text, values it could not read as the
        column&apos;s type. When a step has a warning, the first one shows in a line above its table. Every message of
        the run is in <strong>View › Results and Console</strong> (⌘J). Read them before you go on: they are the
        questions a reviewer will ask about the data.
      </p>

      <Callout>
        <p>
          The Load form writes a <code>load</code> step; its{" "}
          <Link href="/docs/script/operations/load">Script reference page</Link> describes every reading option, with
          examples. For a CSV that will not read cleanly, see{" "}
          <Link href="/docs/script/guide/values">Values</Link>.
        </p>
      </Callout>
    </>
  );
}
