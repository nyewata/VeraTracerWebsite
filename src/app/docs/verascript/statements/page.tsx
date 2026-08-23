import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Statements" };

export default function StatementsPage() {
  return (
    <>
      <h1>Statements</h1>
      <p className="lede">
        These are the statements VeraScript supports today. The{" "}
        <strong>Commands</strong> button in the editor inserts a template for
        each one, so you do not have to memorise the argument order.
      </p>

      <h2>load.csv</h2>
      <p>Reads a CSV file from the project into a value.</p>
      <pre>
        <code>{`let raw = load.csv("data/customers.csv")`}</code>
      </pre>
      <p>
        Paths are relative to the project folder you opened. This is normally
        the first step in a script, and the checkpoint it creates is the one you
        will rewind to most often — it is usually the most expensive step to
        repeat.
      </p>

      <h2>filter</h2>
      <p>Keeps only the rows where a field matches a value.</p>
      <pre>
        <code>{`let active = filter(raw, status, "active")`}</code>
      </pre>
      <table>
        <thead>
          <tr>
            <th>Argument</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>source</td>
            <td>
              The value to filter, such as <code>raw</code>.
            </td>
          </tr>
          <tr>
            <td>field</td>
            <td>The column to test, written unquoted.</td>
          </tr>
          <tr>
            <td>value</td>
            <td>The value to match, in quotes.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Watch the row count in the inspector after a filter — a large
        unexpected drop usually means the field name or the value does not match
        what is actually in the data.
      </p>

      <h2>select</h2>
      <p>Narrows a value to a chosen list of fields.</p>
      <pre>
        <code>{`let report = select(active, [id, name, region])`}</code>
      </pre>
      <table>
        <thead>
          <tr>
            <th>Argument</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>source</td>
            <td>
              The value to narrow, such as <code>active</code>.
            </td>
          </tr>
          <tr>
            <td>fields</td>
            <td>
              A bracketed list of columns to keep, in the order you want them.
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Selecting early keeps later steps cheaper and makes the results table
        easier to read. The column count in the inspector confirms what
        survived.
      </p>

      <h2>export.csv</h2>
      <p>Writes a value back out to a CSV file.</p>
      <pre>
        <code>{`export.csv(report, "data/active-customers.csv")`}</code>
      </pre>
      <table>
        <thead>
          <tr>
            <th>Argument</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>source</td>
            <td>The value to write out.</td>
          </tr>
          <tr>
            <td>path</td>
            <td>Destination path, relative to the project folder.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Unlike the other statements this one does not bind a value — it is a
        terminal step. A script can end with several exports if you want more
        than one output from the same run.
      </p>

      <hr />
      <p>
        Next: <Link href="/docs/verascript/conventions">Conventions</Link> —
        quoting, comments and validation.
      </p>
    </>
  );
}
