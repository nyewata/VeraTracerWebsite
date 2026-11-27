import type { Metadata } from "next";
import Link from "next/link";
import { AppShot, Label } from "@/components/docs/app-shot";
import { Callout } from "@/components/docs/page-bits";
import { VeraCode } from "@/components/docs/vera-code";

export const metadata: Metadata = {
  title: "Your first analysis",
  description: "Run a duplicate-payments test on VeraTracer's sample project, change one step, and export the result.",
};

export default function FirstAnalysisPage() {
  return (
    <>
      <h1>Your first analysis</h1>
      <p className="lede">
        Find invoices that were paid twice. The sample project has three planted, so you will know whether the test found
        them all. Then change the test and export what it finds. It takes about ten minutes.
      </p>

      <h2 id="sample-project">1. Create the sample project</h2>
      <ol className="docs-steps">
        <li>
          In VeraTracer Desktop, choose <strong>File › New Sample Project…</strong>.
        </li>
        <li>
          Choose where to save it and give it a name. VeraTracer creates the folder with four data files and five audit
          tests, then opens it.
        </li>
      </ol>
      <AppShot id="file-menu" alt="The File menu open, with New Sample Project among its items." />
      <p>
        The sample data is an accounts-payable and receivables set made from a fixed seed, so your copy is the same as
        everyone&apos;s, down to the row. Its problems were put there on purpose.
      </p>

      <h2 id="run-the-test">2. Run the duplicate payments test</h2>
      <p>The project opens on its start page. The first section lists the guided audit tests.</p>
      <AppShot
        id="sample-project-home"
        alt="The project's start page, with five guided audit tests: Duplicate payments, Missing check numbers, Benford on invoice amounts, Aged receivables and Top vendors."
      />
      <ol className="docs-steps">
        <li>
          Click <strong>Duplicate payments</strong>. The analysis opens and runs.
        </li>
      </ol>
      <AppShot
        id="window"
        only={[3, 4, 6, 8]}
        alt="The Duplicate payments analysis: the Steps pane lists three steps, and the table shows six invoices in three groups."
      />
      <p>Here is what you are looking at. The numbers match the labels on the picture.</p>
      <ul>
        <li>
          <Label n={3} /> <strong>Steps</strong> lists the analysis: load the invoices (1,243 rows), find the duplicates (6
          rows), export them (6 rows). The number beside each is how many rows its result has.
        </li>
        <li>
          <Label n={4} /> The heading names the step on screen, <strong>Duplicates of vendor_id, invoice_no, amount</strong>
          , and the line under the bar says what to look for: each group is one invoice entered more than once.
        </li>
        <li>
          <Label n={6} /> The table holds the result. <code>duplicate_group</code> numbers each set of matching rows, and{" "}
          <code>group_size</code> says how many rows are in it.
        </li>
        <li>
          <Label n={8} /> Below the table: <strong>6 rows of 1,243</strong>. Three invoices, each entered twice.
        </li>
      </ul>
      <p>
        That is the whole test. All three planted duplicates are there: invoices INV-50518, INV-50102 and INV-50964.
      </p>

      <h2 id="look-back">3. Look at an earlier step</h2>
      <ol className="docs-steps">
        <li>
          In <strong>Steps</strong>, click <strong>Load ap_invoices.csv</strong>. The table shows all 1,243 invoices as
          they were loaded.
        </li>
        <li>
          Click <strong>Duplicates of vendor_id, invoice_no, amount</strong> to come back.
        </li>
      </ol>
      <p>
        Every step keeps its result, so you can check any of them at any time. Nothing is recalculated when you click
        around.
      </p>

      <h2 id="change-it">4. Change the test</h2>
      <p>
        The test matches on vendor, invoice number and amount. A stricter reviewer might ask: are there invoices with the
        same number and amount from <em>different</em> vendors? Change the step to find those.
      </p>
      <ol className="docs-steps">
        <li>
          With the duplicates step chosen, click <strong>Edit step</strong> in the heading. Its form opens on the right,
          filled in with what the step uses now.
        </li>
        <li>
          Under <strong>Columns</strong>, untick <strong>vendor_id</strong>.
        </li>
        <li>
          Under <strong>Must differ in</strong>, tick <strong>vendor_id</strong>.
        </li>
        <li>
          Click <strong>Update step</strong>. The step runs again, and so does the export after it.
        </li>
      </ol>
      <AppShot
        id="edit-step"
        alt="The Edit: Find duplicates form, with vendor_id, invoice_no and amount ticked under Columns and an Update step button."
        caption="The form as it opens. The note under the title says which later steps use this one."
      />
      <p>
        The table is now empty, and the step reads <strong>0</strong> in Steps: no invoice number and amount appears
        under two different vendors. That is an answer too, and the one you want. The sample&apos;s planted duplicates are
        all same-vendor ones.
      </p>
      <p>
        To put the step back, choose <strong>Edit › Undo Step Change</strong> (⌥⌘Z, or Ctrl+Alt+Z on Windows and
        Linux). The three duplicate invoices return.
      </p>

      <h2 id="export">5. Export the result</h2>
      <p>
        The test already ends with an export step, so its result is written to <code>outputs/duplicate-payments.xlsx</code>{" "}
        each time it runs. You will find it under <strong>Outputs</strong> in the project pane. To export any other step:
      </p>
      <ol className="docs-steps">
        <li>Click the step in Steps.</li>
        <li>
          Click <strong>Export</strong> in the bar above the table, or choose <strong>Data › Export…</strong>.
        </li>
        <li>
          Name the file, choose <strong>Excel</strong>, <strong>CSV</strong> or <strong>Parquet</strong>, and click{" "}
          <strong>Export</strong>.
        </li>
      </ol>
      <AppShot
        id="tool-export"
        labels={false}
        alt="The Export form: rows from, a file name, the Excel, CSV and Parquet formats, and where the file will be saved."
      />

      <h2 id="the-script">What you made</h2>
      <p>
        Every click above wrote or changed one line of the analysis. Click <strong>Script</strong> at the top right (or
        press ⌘E) to see them:
      </p>
      <VeraCode
        code={[
          "// Guided test: was any invoice paid twice?",
          'let invoices = load.csv("data/ap_invoices.csv", text: [vendor_id, invoice_no])',
          "let paid_twice = duplicates(invoices, by: [vendor_id, invoice_no, amount])",
          'export.excel(paid_twice, "outputs/duplicate-payments.xlsx")',
        ].join("\n")}
        label="analyses/duplicate-payments.verascript"
      />
      <p>
        You do not need to read it. It is what lets VeraTracer run the same test on next quarter&apos;s data, and prove to a
        reviewer that the result came from the data it claims to.
      </p>

      <Callout>
        <p>
          Next: the <Link href="/docs/app/interface">tour of the window</Link> names every part of the screen, and{" "}
          <Link href="/docs/app/evidence">Evidence and Verify</Link> shows how to seal this run for your workpapers.
        </p>
      </Callout>
    </>
  );
}
