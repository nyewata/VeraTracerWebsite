import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "@/components/docs/example";

export const metadata: Metadata = {
  title: "Calculations",
  description: "Adding calculated columns in VeraScript with arithmetic and functions.",
};

export default function CalculationsPage() {
  return (
    <>
      <h1>Calculations</h1>
      <p className="lede">
        <Link href="/docs/script/operations/compute">compute</Link> adds columns worked out from each row — a tax amount,
        days to pay, a flag — using arithmetic and functions. Later steps use them like any other column.
      </p>

      <h2 id="arithmetic">Arithmetic</h2>
      <p>
        <code>+</code>, <code>-</code>, <code>*</code> and <code>/</code>, with brackets to group. Multiplication and
        division come before addition and subtraction, as usual: <code>amount + amount * 0.16</code> adds the tax to the
        amount.
      </p>
      <p>
        Each new column is <code>name: calculation</code>, and a column can use the ones to its left in the same step:
      </p>
      <Example id="guide-compute-chain" />
      <p>
        <code>large</code> is a condition, so the column holds true or false — useful to filter on later, or to show in
        a report as a flag.
      </p>

      <h2 id="functions">Functions</h2>
      <p>
        Functions take values in brackets and give one back: <code>round(amount * 0.16, 2)</code>,{" "}
        <code>days_between(invoice_date, due_date)</code>, <code>upper(vendor_name)</code>. A function can take another
        function: <code>upper(trim(vendor_name))</code>. All of them are on the{" "}
        <Link href="/docs/script/functions">functions page</Link>, each with examples.
      </p>

      <h2 id="replacing">Replacing a column</h2>
      <p>Give a new column the name of an existing one to replace it in the result. The earlier step keeps the original.</p>
      <Example id="guide-replace-column" />

      <h2 id="blanks">Blanks and division by zero</h2>
      <p>
        A calculation with a blank in it gives a blank: an unknown amount plus tax is still unknown. Dividing by zero
        also gives a blank, and the step says how many rows it happened to, so a silent infinity never reaches a total:
      </p>
      <Example id="guide-divide-zero" />
      <p>
        To use a default instead of a blank, wrap the value in <Link href="/docs/script/functions/coalesce">coalesce</Link>:{" "}
        <code>coalesce(discount, 0)</code>.
      </p>
    </>
  );
}
