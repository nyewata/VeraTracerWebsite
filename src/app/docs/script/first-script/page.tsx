import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "@/components/docs/example";
import { Callout } from "@/components/docs/page-bits";
import { VeraCode } from "@/components/docs/vera-code";

export const metadata: Metadata = {
  title: "Your first script",
  description: "Write and run a six-line VeraScript analysis that lists the large paid invoices, largest first.",
};

export default function FirstScriptPage() {
  return (
    <>
      <h1>Your first script</h1>
      <p className="lede">
        Six lines that answer a real question — which paid invoices were over 5,000, largest first? — explained one at a
        time. It takes about ten minutes, and you will have used most of what every script uses.
      </p>

      <h2 id="before">Before you start</h2>
      <ol>
        <li>
          Download the <Link href="/docs/script#sample-project">sample project</Link> and unzip it.
        </li>
        <li>
          In VeraTracer Desktop, choose <strong>File › Open Project…</strong> and open the unzipped folder.
        </li>
        <li>
          Choose <strong>File › New Analysis</strong>, then <strong>View › Script Mode</strong> (⌘E) to see the script
          instead of the tool forms.
        </li>
      </ol>

      <h2 id="the-script">The whole script</h2>
      <p>Type or paste it, then choose <strong>Run › Run Analysis</strong> (⌘R).</p>
      <Example id="guide-first" />
      <p>
        The table is the result of the sixth line, <code>report</code>. Click any step in the app to see its own
        result: every line is kept, so you can see exactly where each row went.
      </p>

      <h2 id="line-by-line">Line by line</h2>

      <h3 id="comment">1. A comment</h3>
      <VeraCode code="// Paid invoices over 5,000, largest first" />
      <p>
        Anything after <code>{"//"}</code> is a note for people. VeraTracer ignores it. Say what the analysis is for, so
        a reviewer knows what they are looking at.
      </p>

      <h3 id="load">2. Load the file</h3>
      <VeraCode code={'let invoices = load.csv("data/invoices.csv")'} />
      <p>
        <code>let invoices =</code> gives the step a name, so later steps can use its result. <code>load.csv</code>{" "}
        reads a CSV file; the path is relative to the project folder. When it loads, VeraTracer tells you anything
        it noticed about the file — here, that <code>vendor_id</code> was kept as text because its values start with
        a zero.
      </p>

      <h3 id="filter">3 and 4. Keep the rows you want</h3>
      <VeraCode code={'let paid = filter(invoices, status == "PAID")\nlet large = filter(paid, amount > 5000)'} />
      <p>
        <code>filter</code> keeps the rows where a condition is true. The first reads <code>invoices</code> and keeps
        the paid ones; the second reads <code>paid</code> and keeps those over 5,000. Text is in double quotes;
        numbers are not. <code>==</code> means “is equal to” — two equals signs, because one is used for{" "}
        <code>let</code>.
      </p>
      <p>
        These could be one step — <code>filter(invoices, status == &quot;PAID&quot; and amount &gt; 5000)</code> —
        but as two, you can click <code>paid</code> and see how many invoices were paid before the amount test.
      </p>

      <h3 id="sort">5. Sort</h3>
      <VeraCode code="let ranked = sort(large, by: [amount desc])" />
      <p>
        <code>by:</code> names the columns to sort by, in square brackets. <code>desc</code> puts the largest first;
        without it, the smallest comes first.
      </p>

      <h3 id="select">6. Keep the columns you want</h3>
      <VeraCode code="let report = select(ranked, [invoice_no, vendor_name, invoice_date, amount])" />
      <p>
        <code>select</code> keeps these columns, in this order. Column names are written as they are in the file,
        without quotes.
      </p>

      <h3 id="export">7. Save the result</h3>
      <VeraCode code={'export.excel(report, "outputs/large_paid_invoices.xlsx")'} />
      <p>
        <code>export.excel</code> writes the table to an Excel file in the project&apos;s <code>outputs</code>{" "}
        folder. It has no <code>let</code>: it saves a file rather than making a new table. Your source files in{" "}
        <code>data</code> are never changed.
      </p>

      <h2 id="change-it">Change it and run again</h2>
      <p>
        Change <code>5000</code> to <code>9000</code> and run again. Only the steps from the one you changed onwards
        re-run; <code>invoices</code> and <code>paid</code> come straight from what was saved.{" "}
        <Link href="/docs/script/guide/checkpoints">Checkpoints and re-running</Link> explains how.
      </p>
      <Callout>
        <p>
          Every operation has its own page with what it needs, examples and their results:{" "}
          <Link href="/docs/script/operations/filter">filter</Link>, <Link href="/docs/script/operations/sort">sort</Link>,{" "}
          <Link href="/docs/script/operations/select">select</Link>, <Link href="/docs/script/operations/export">export</Link>.
          Next, the <Link href="/docs/script/guide/steps">language guide</Link> explains the rules these six lines follow.
        </p>
      </Callout>
    </>
  );
}
