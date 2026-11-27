import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "@/components/docs/example";
import { Callout } from "@/components/docs/page-bits";

export const metadata: Metadata = {
  title: "Conditions",
  description: "Choosing rows in VeraScript: comparisons, and, or, not, in, between and is null.",
};

export default function ConditionsPage() {
  return (
    <>
      <h1>Conditions</h1>
      <p className="lede">
        A condition is a question asked of each row that is true or false: is the amount over 5,000? was it posted at a
        weekend? <Link href="/docs/script/operations/filter">filter</Link> keeps the rows where it is true, and other
        steps use conditions for rules and tests.
      </p>

      <h2 id="comparisons">Comparisons</h2>
      <table>
        <thead>
          <tr>
            <th>Write</th>
            <th>True when</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["amount == 5000", "equal"],
            ["status != \"PAID\"", "not equal (blanks count as not equal; see Values)"],
            ["amount > 5000", "greater than"],
            ["amount >= 5000", "greater than or equal"],
            ["amount < 100", "less than"],
            ["amount <= 100", "less than or equal"],
            ["amount between 1000 and 5000", "from 1000 to 5000, both included"],
            ["approved_by in [\"A. Mwangi\", \"J. Carter\"]", "one of the values listed"],
            ["approved_by not in [\"A. Mwangi\"]", "none of them"],
            ["status is null", "the cell is blank"],
            ["status is not null", "the cell has a value"],
          ].map(([write, when]) => (
            <tr key={write}>
              <td>
                <code>{write}</code>
              </td>
              <td>{when}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Compare like with like: numbers with numbers, text with quoted text, dates with{" "}
        <code>date(&quot;2025-12-31&quot;)</code>. Text comparisons are exact, capital letters included; to ignore
        case, compare <code>lower(status) == &quot;paid&quot;</code>.
      </p>
      <Example id="guide-not-in" />

      <h2 id="and-or-not">Combining: and, or, not</h2>
      <ul>
        <li>
          <code>a and b</code> is true when both are.
        </li>
        <li>
          <code>a or b</code> is true when either is.
        </li>
        <li>
          <code>not a</code> is true when <code>a</code> is false.
        </li>
      </ul>
      <p>
        <code>and</code> is applied before <code>or</code>, as multiplication is before addition. That changes the
        answer when you mix them. This finds open invoices over 9,000, <em>plus every invoice</em> L. Novak approved:
      </p>
      <Example id="guide-precedence" />
      <p>To mean “open, and either over 9,000 or approved by L. Novak”, put the alternatives in brackets:</p>
      <Example id="guide-parentheses" />
      <Callout>
        <p>
          When a condition has both <code>and</code> and <code>or</code>, use brackets even where they are not needed.
          They cost nothing and tell the reviewer what you meant.
        </p>
      </Callout>

      <h2 id="functions">Using functions</h2>
      <p>
        Any <Link href="/docs/script/functions">function</Link> that gives true or false is a condition on its own —{" "}
        <code>contains(vendor_name, &quot;Ltd&quot;)</code>, <code>matches(invoice_no, &quot;^INV-&quot;)</code> —
        and any function can be part of a comparison. Postings made at a weekend:
      </p>
      <Example id="guide-weekend" />

      <h2 id="mistakes">A value is not a condition</h2>
      <p>
        A calculation such as <code>amount * 2</code> gives a number, not true or false, so it cannot choose rows.
        VeraScript says so before running:
      </p>
      <Example id="error-condition" />
    </>
  );
}
