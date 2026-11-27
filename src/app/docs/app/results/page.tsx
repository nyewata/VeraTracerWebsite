import type { Metadata } from "next";
import Link from "next/link";
import { AppShot } from "@/components/docs/app-shot";
import { Callout } from "@/components/docs/page-bits";

export const metadata: Metadata = {
  title: "The result table",
  description: "Read a step's result in VeraTracer: column totals, find, go to row, copy, filter by a value, and grouped results.",
};

export default function ResultsPage() {
  return (
    <>
      <h1>The result table</h1>
      <p className="lede">
        The table shows the full result of the step you chose: every row, however many millions, paged in as you scroll.
        Check it as you would a schedule in a workpaper: totals, a few rows, the exceptions.
      </p>

      <h2 id="columns">Columns and types</h2>
      <p>
        Each heading shows the column&apos;s name and its type: <code>abc</code> text, <code>123</code> whole numbers,{" "}
        <code>1.5</code> numbers with decimals, <code>date</code> dates. Numbers line up on the right. Hover over a heading
        for its full name and type.
      </p>

      <h2 id="totals">Totals of a column</h2>
      <p>Click a column heading. Its totals appear below the table:</p>
      <AppShot
        id="tour-foot"
        alt="The totals of the invoice_id column below the table: Count 6, Sum 5,310, Min 102, Max 1243, Distinct 6."
      />
      <p>
        <strong>Count</strong> is the number of values (blanks are left out), <strong>Sum</strong> the total for a number
        column, <strong>Min</strong> and <strong>Max</strong> the smallest and largest, <strong>Distinct</strong> how many
        different values there are. They cover the whole result, not just the rows on screen, so you can agree a total to
        the ledger before going on.
      </p>

      <h2 id="find">Find a value, go to a row</h2>
      <ul>
        <li>
          <strong>Edit › Find in Table…</strong> (⌘F, with the table active) searches every column, or one column you
          choose. Press Return for the next match.
        </li>
        <li>
          <strong>Edit › Go to Row…</strong> (⌘G) jumps to a row number.
        </li>
      </ul>
      <AppShot
        id="find-in-table"
        alt="The find bar over the table, searching V039 in all columns, with the first matching row highlighted."
      />
      <p>
        Click a cell, then move with the arrow keys; ⌘↑ and ⌘↓ go to the first and last row.
      </p>

      <h2 id="copy">Copy</h2>
      <p>
        Right-click a value for <strong>Copy value</strong> (the value as stored, not as formatted on screen) and{" "}
        <strong>Copy row</strong>. <strong>Edit › Copy Row</strong> copies the chosen row. Both paste into Excel as
        separate cells. To take the whole result elsewhere, export it: <Link href="/docs/app/tools/export">Export</Link>.
      </p>

      <h2 id="filter">Filter by a value</h2>
      <p>
        Right-click a value and choose <strong>Keep rows where…</strong> or <strong>Remove rows where…</strong>. Each adds
        a filter step, so the narrowing is recorded like any other. See{" "}
        <Link href="/docs/app/tools#from-a-value">Applying a tool</Link>.
      </p>

      <h2 id="grouped">Grouped results</h2>
      <p>
        A step that groups rows (Summarize, Stratify, Age, Benford) shows a bar chart above its table, of the largest
        groups. <strong>Hide chart</strong> puts it away.
      </p>
      <AppShot
        id="grouped-result"
        alt="The Top vendors analysis at its Summarize by vendor_id step: a bar chart of sum_amount for the largest 12 vendors of 40, above the table of vendor_id, count and sum_amount."
      />
      <p>Right-click a group to see what made it up:</p>
      <AppShot
        id="group-menu"
        alt="The menu of a group's row: Show the 148 rows behind this group, Keep rows where vendor_id is V007, Remove rows where vendor_id is V007, Filter vendor_id, Copy value and Copy row."
      />
      <p>
        <strong>Show the 148 rows behind this group…</strong> opens a filter on the step the summary read, set to this
        group&apos;s values. Apply it to see, and keep in the analysis, the invoices behind the total.
      </p>

      <Callout>
        <p>
          A result with no rows shows an empty table and <strong>0 rows</strong>. For an exception test, that is a finding
          too: record it.
        </p>
      </Callout>
    </>
  );
}
