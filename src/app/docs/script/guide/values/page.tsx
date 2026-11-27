import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "@/components/docs/example";
import { Callout } from "@/components/docs/page-bits";

export const metadata: Metadata = {
  title: "Values",
  description: "Text, numbers, exact amounts, dates, true and false, and blanks in VeraScript — and how a loaded file's columns get their kind.",
};

export default function ValuesPage() {
  return (
    <>
      <h1>Values</h1>
      <p className="lede">
        Every column holds one kind of value: text, numbers, dates, or true and false. The kind decides what you can do
        with it — you can total amounts but not names — so it is worth knowing how a column gets its kind.
      </p>

      <h2 id="writing">Writing values</h2>
      <table>
        <thead>
          <tr>
            <th>Kind</th>
            <th>Written</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Text</td>
            <td>
              <code>&quot;PAID&quot;</code>
            </td>
            <td>
              In double quotes. A quote inside is written <code>\&quot;</code>.
            </td>
          </tr>
          <tr>
            <td>Number</td>
            <td>
              <code>5000</code>, <code>0.16</code>, <code>-20</code>
            </td>
            <td>No thousands separators and no currency sign.</td>
          </tr>
          <tr>
            <td>Date</td>
            <td>
              <code>date(&quot;2025-12-31&quot;)</code>
            </td>
            <td>Always year-month-day. A date that is not in the calendar, such as 30 February, is refused.</td>
          </tr>
          <tr>
            <td>True or false</td>
            <td>
              <code>true</code>, <code>false</code>
            </td>
            <td>What a condition gives.</td>
          </tr>
          <tr>
            <td>Blank</td>
            <td>
              <code>null</code>
            </td>
            <td>
              An empty cell. Test for it with <code>is null</code>; see below.
            </td>
          </tr>
        </tbody>
      </table>

      <h2 id="from-files">How a loaded column gets its kind</h2>
      <p>
        When a file is loaded, VeraTracer reads its values and gives each column a kind. It is careful where a wrong
        guess would change your data, and it says what it decided in the load step&apos;s messages:
      </p>
      <ul>
        <li>
          <strong>Numbers with leading zeros stay text.</strong> Account numbers, vendor IDs and postcodes such as{" "}
          <code>00412</code> keep their zeros. To compare one, quote it: <code>vendor_id == &quot;00412&quot;</code>.
        </li>
        <li>
          <strong>Amounts are exact.</strong> A column of values like <code>2147.10</code> is read as exact decimals, so
          totals match to the cent and <code>0.10 + 0.20</code> is exactly <code>0.30</code>.
        </li>
        <li>
          <strong>Dates are read only when they are certain.</strong> <code>2025-03-04</code> is always a date. A date
          like <code>03/04/2025</code> is read only when the values show which part is the day; otherwise the column
          stays text and the load tells you to say which with{" "}
          <Link href="/docs/script/operations/load#dates">dates:</Link>.
        </li>
        <li>
          <strong>Numbers written for people</strong> — <code>1,200.50</code>, <code>(500.00)</code>,{" "}
          <code>$500</code> — load as text, with a message. Convert them with{" "}
          <Link href="/docs/script/functions/number">number</Link>.
        </li>
      </ul>

      <h2 id="exact">Exact amounts</h2>
      <p>
        Spreadsheets store amounts as binary fractions, which is why a total can be off by 0.0000001. VeraTracer keeps
        amounts as exact decimals, so a total is the total:
      </p>
      <Example id="guide-exact" />
      <p>
        Adding and subtracting keeps amounts exact, and so does multiplying them. Dividing gives an ordinary number,
        because a third of a cent has no last digit; use <Link href="/docs/script/functions/round">round</Link> to bring
        it back to cents.
      </p>

      <h2 id="dates">Dates</h2>
      <p>
        Compare a date column with a date written as <code>date(&quot;YYYY-MM-DD&quot;)</code>. The{" "}
        <Link href="/docs/script/functions">date functions</Link> take a date apart — <code>year</code>,{" "}
        <code>month</code>, <code>weekday</code> — or count the days between two.
      </p>
      <Example id="guide-dates" />

      <h2 id="blanks">Blanks</h2>
      <p>
        A blank cell means the value is not known. A blank status is not <em>PAID</em>, and it is not{" "}
        <em>not PAID</em> either — so VeraScript treats it this way:
      </p>
      <ul>
        <li>
          <code>status == &quot;PAID&quot;</code> leaves blank rows out: they are not known to be paid.
        </li>
        <li>
          <code>status != &quot;PAID&quot;</code> keeps them: they are not known to be paid either. Below, the invoice
          with no status is the first of the 18.
        </li>
        <li>
          <code>status is null</code> finds exactly the blanks; <code>status is not null</code> everything else.
        </li>
      </ul>
      <Example id="guide-blank-equals" />
      <Callout>
        <p>
          Before you split a table into two with opposite conditions, check its blanks: the paid and the not-paid
          together have every row, but two filters with <code>== &quot;PAID&quot;</code> and{" "}
          <code>== &quot;OPEN&quot;</code> miss the blank one. The <Link href="/docs/script/operations/append">append</Link>{" "}
          page shows this happening.
        </p>
      </Callout>
    </>
  );
}
