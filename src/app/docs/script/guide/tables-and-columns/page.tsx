import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "@/components/docs/example";

export const metadata: Metadata = {
  title: "Tables and columns",
  description: "How VeraScript refers to tables and columns, including column names with spaces.",
};

export default function TablesAndColumnsPage() {
  return (
    <>
      <h1>Tables and columns</h1>
      <p className="lede">
        Every step works on a table: rows and named columns, like a sheet with a header row. You refer to a table by its
        step name and to a column by the name in its header.
      </p>

      <h2 id="tables">Tables</h2>
      <p>
        A table comes from a <Link href="/docs/script/operations/load">load</Link> step or from any step after it. Its
        name is the step&apos;s name: <code>invoices</code>, <code>paid</code>, <code>by_vendor</code>. Steps that read
        two tables — <Link href="/docs/script/operations/join">join</Link> and{" "}
        <Link href="/docs/script/operations/append">append</Link> — take both names.
      </p>

      <h2 id="columns">Columns</h2>
      <p>
        Write a column name as it appears in the table, without quotes: <code>amount</code>,{" "}
        <code>vendor_id</code>. Text values are quoted and column names are not, which is how VeraScript tells{" "}
        <code>status == &quot;PAID&quot;</code> (the column <code>status</code> is the text <em>PAID</em>) apart
        from a comparison of two columns.
      </p>
      <p>
        Capital letters matter: <code>Amount</code> and <code>amount</code> are different columns. When a name is
        not found, VeraScript says which one it thinks you meant:
      </p>
      <Example id="guide-misspelt" />

      <h2 id="spaces">Names with spaces or symbols</h2>
      <p>
        Files from other systems often have headers such as <em>Customer Name</em> or <em>Amount (USD)</em>. Put those
        names in backticks — the key above Tab on most keyboards — so VeraScript reads the whole thing as one name:
      </p>
      <Example id="guide-backticks" />
      <p>
        If you would rather not type backticks every time, rename the column once near the top with{" "}
        <Link href="/docs/script/operations/rename">rename</Link>, and use the new name from then on.
      </p>

      <h2 id="new-columns">Columns a step adds</h2>
      <p>
        Analysis steps add columns of their own — <code>count</code> and <code>sum_amount</code> from{" "}
        <Link href="/docs/script/operations/summarize">summarize</Link>, <code>duplicate_group</code> from{" "}
        <Link href="/docs/script/operations/duplicates">duplicates</Link>. Each operation&apos;s page lists them under{" "}
        <em>What you get</em>, and later steps can use them like any other column.
      </p>
    </>
  );
}
