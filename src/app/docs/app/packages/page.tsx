import type { Metadata } from "next";
import Link from "next/link";
import { AppShot } from "@/components/docs/app-shot";

export const metadata: Metadata = {
  title: "Packages and new data",
  description: "Send a VeraTracer analysis as one .vera file, with or without its data, and run it again on another period's data.",
};

export default function PackagesPage() {
  return (
    <>
      <h1>Packages and new data</h1>
      <p className="lede">
        A test you built once can be sent to a colleague, filed with the engagement, or run again next quarter. A package
        carries the analysis in one file; Run with New Data points its steps at other files.
      </p>

      <h2 id="save-package">Save an analysis as a package</h2>
      <ol className="docs-steps">
        <li>Open the analysis.</li>
        <li>
          Choose <strong>File › Save as Package…</strong>, or click it in the Proof pane.
        </li>
        <li>Choose a template or an archive, then where to save the file.</li>
      </ol>
      <AppShot
        id="package-panel"
        alt="The Save as package panel offering Template, without data, and Archive, with data, which adds data/ap_invoices.csv."
      />
      <p>Both carry the analysis with its evidence records and outputs. They differ in the data files:</p>
      <dl className="docs-params">
        <div>
          <dt>
            <strong className="docs-field-name">Template, without data</strong>
          </dt>
          <dd>
            No data files: small, and the client&apos;s data stays in the project. Whoever opens it is asked for data files,
            and the analysis runs on those. Use it to share a test.
          </dd>
        </div>
        <div>
          <dt>
            <strong className="docs-field-name">Archive, with data</strong>
          </dt>
          <dd>
            Adds the data files the analysis loads, so everything needed to re-perform and verify it is in one file. The
            panel lists which files it adds. Use it for the workpaper file.
          </dd>
        </div>
      </dl>
      <p>
        Either way the result is one <code>.vera</code> file. Double-clicking it opens it in VeraTracer.
      </p>

      <h2 id="open-package">Open a package</h2>
      <ol className="docs-steps">
        <li>
          Choose <strong>File › Open Package…</strong>, or double-click the <code>.vera</code> file.
        </li>
        <li>Name a new project folder for it. VeraTracer checks the package, unpacks it there, and opens the analysis.</li>
      </ol>
      <p>
        An archive opens ready to run and to <Link href="/docs/app/evidence#verify">verify</Link>. A template opens with{" "}
        <strong>Run with new data</strong>, asking for a file for each step that loads one.
      </p>

      <h2 id="new-data">Run with new data</h2>
      <p>
        Next quarter&apos;s invoices arrive. Import them into the project (<Link href="/docs/app/data">Importing data</Link>
        ), then:
      </p>
      <ol className="docs-steps">
        <li>Open the analysis.</li>
        <li>
          Choose <strong>Run › Run with New Data…</strong>.
        </li>
        <li>For each data file the analysis loads, choose the file to use instead.</li>
        <li>Name the new analysis, and click <strong>Run for evidence</strong>.</li>
      </ol>
      <AppShot
        id="new-data-panel"
        alt="The Run with new data panel: the invoices step reads data/ap_invoices.csv (current), and the analysis will be saved as analyses/duplicate-payments-new.verascript."
      />
      <p>
        Before anything runs, VeraTracer checks each new file has the columns the steps use, and says what is missing,
        with a likely match if a column was renamed (<em>did you mean</em> <strong>vendor_number</strong>?). The analysis is
        saved under the new name and run for evidence, so the original and its records stay exactly as they were.
      </p>
    </>
  );
}
