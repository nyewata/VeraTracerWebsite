import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "@/components/docs/example";
import { VeraCode } from "@/components/docs/vera-code";

export const metadata: Metadata = {
  title: "Steps and names",
  description: "A VeraScript analysis is a list of named steps; each step reads tables named above it.",
};

export default function StepsPage() {
  return (
    <>
      <h1>Steps and names</h1>
      <p className="lede">
        A script is a list of steps, one per line, run from top to bottom. Each step reads one or more tables, does one
        thing, and gives a new table, which you name so later steps can use it.
      </p>

      <h2 id="a-step">A step</h2>
      <VeraCode code="let large = filter(invoices, amount > 5000)" />
      <ul>
        <li>
          <code>let large =</code> names the result. Use the name in any later step, as <code>large</code>.
        </li>
        <li>
          <code>filter</code> is the <Link href="/docs/script/operations">operation</Link>: what the step does.
        </li>
        <li>
          Inside the brackets, first the table it reads — <code>invoices</code> — then what it needs, separated by
          commas.
        </li>
      </ul>
      <p>
        Nothing is changed in place. <code>invoices</code> is still all the invoices after this step; <code>large</code>{" "}
        is a new table with fewer rows. That is what lets you click back to any step and see what it gave.
      </p>

      <h2 id="arguments">What goes in the brackets</h2>
      <p>
        Some values are given by position, and some by name. The table always comes first, without a name. Most other
        values are written <code>name: value</code>, which says what each one is for:
      </p>
      <VeraCode code={'let aged = age(receivables, due_date, as_of: date("2025-12-31"), sum: amount)'} />
      <p>
        Here <code>receivables</code> and <code>due_date</code> are by position (the table, then the date column), and{" "}
        <code>as_of</code> and <code>sum</code> are by name. Named values can come in any order, and the ones marked{" "}
        <em>optional</em> on an operation&apos;s page can be left out. A list of several columns goes in square
        brackets: <code>[vendor_id, amount]</code>.
      </p>

      <h2 id="names">Naming a step</h2>
      <p>
        A name is letters, digits and underscores, starting with a letter: <code>paid</code>,{" "}
        <code>large_2025</code>, <code>by_vendor</code>. Choose names that say what the table holds — a reviewer
        reads them as the analysis&apos;s outline.
      </p>
      <p>Three rules, each enforced before anything runs:</p>
      <h3 id="name-above">A name is used after the line that makes it</h3>
      <Example id="guide-name-before" />
      <h3 id="name-once">Each name is made once</h3>
      <Example id="guide-name-twice" />
      <p>To try a different version of a step, give it a new name — <code>big_9000</code> — and keep both.</p>
      <h3 id="name-case">Names differ by more than capital letters</h3>
      <Example id="guide-name-case" />
      <p>
        Each step&apos;s result is saved as a file named after the step, and macOS and Windows treat{" "}
        <code>big</code> and <code>Big</code> as the same file name.
      </p>

      <h2 id="export">Steps that save a file</h2>
      <p>
        <Link href="/docs/script/operations/export">export</Link> writes a table to a file and gives no new table, so it
        has no <code>let</code>:
      </p>
      <VeraCode code={'export.excel(large, "outputs/large_invoices.xlsx")'} />
      <p>
        The part after the dot is the file type: <code>load.csv</code>, <code>load.excel</code>,{" "}
        <code>load.parquet</code>; <code>export.csv</code>, <code>export.excel</code>. Plain <code>load</code> and{" "}
        <code>export</code> work too, and take the type from the file name.
      </p>

      <h2 id="one-step-per-line">One step per line</h2>
      <p>
        An operation is always its own step: <code>top(sort(invoices, …), 5)</code> is not allowed. Give the sort its
        own line and name, then use the name. It is one more line, and it means you can see the sorted table before the
        top five are taken.
      </p>
      <Example id="top-sorted" />
    </>
  );
}
