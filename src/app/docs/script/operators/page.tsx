import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Operators",
  description: "VeraScript's operators — arithmetic, comparison and logic — and the order they apply in.",
};

const GROUPS: { title: string; id: string; rows: [string, string][] }[] = [
  {
    title: "Arithmetic",
    id: "arithmetic",
    rows: [
      ["a + b", "Adds. Exact amounts stay exact."],
      ["a - b", "Subtracts."],
      ["a * b", "Multiplies."],
      ["a / b", "Divides. Dividing by zero gives a blank, and the step says how many rows it happened to."],
      ["-a", "The negative of a."],
    ],
  },
  {
    title: "Comparison",
    id: "comparison",
    rows: [
      ["a == b", "Equal. A blank is not equal to anything, including another blank; use is null."],
      ["a != b", "Not equal. Rows where a is blank are kept: a blank is not known to equal b."],
      ["a < b, a <= b", "Less than; less than or equal."],
      ["a > b, a >= b", "Greater than; greater than or equal."],
      ["a between low and high", "From low to high, both included."],
      ["a not between low and high", "Outside that range."],
      ["a in [x, y, …]", "Equal to one of the values listed."],
      ["a not in [x, y, …]", "Equal to none of them."],
      ["a is null", "Blank."],
      ["a is not null", "Not blank."],
    ],
  },
  {
    title: "Logic",
    id: "logic",
    rows: [
      ["a and b", "True when both are true."],
      ["a or b", "True when either is true."],
      ["not a", "True when a is false. Rows where a cannot be told are kept."],
    ],
  },
];

export default function OperatorsPage() {
  return (
    <>
      <h1>Operators</h1>
      <p className="lede">
        The symbols and words that combine values in <Link href="/docs/script/guide/conditions">conditions</Link> and{" "}
        <Link href="/docs/script/guide/calculations">calculations</Link>.
      </p>
      {GROUPS.map((group) => (
        <section key={group.id}>
          <h2 id={group.id}>{group.title}</h2>
          <table>
            <thead>
              <tr>
                <th>Write</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              {group.rows.map(([write, meaning]) => (
                <tr key={write}>
                  <td className="whitespace-nowrap">
                    <code>{write}</code>
                  </td>
                  <td>{meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}

      <h2 id="order">Order</h2>
      <p>
        When an expression has several operators, they apply in this order, first to last. Use brackets to change it,
        or simply to make the meaning plain.
      </p>
      <ol>
        <li>
          <code>-a</code>
        </li>
        <li>
          <code>*</code> and <code>/</code>
        </li>
        <li>
          <code>+</code> and <code>-</code>
        </li>
        <li>
          Comparisons: <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>,{" "}
          <code>&gt;=</code>, <code>in</code>, <code>between</code>, <code>is null</code>
        </li>
        <li>
          <code>not</code>
        </li>
        <li>
          <code>and</code>
        </li>
        <li>
          <code>or</code>
        </li>
      </ol>
      <p>
        So <code>amount * 1.16 &gt; 5000 and status == &quot;PAID&quot; or urgent</code> reads as{" "}
        <code>((amount * 1.16) &gt; 5000 and status == &quot;PAID&quot;) or urgent</code>.
      </p>
    </>
  );
}
