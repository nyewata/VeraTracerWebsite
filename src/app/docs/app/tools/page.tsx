import type { Metadata } from "next";
import Link from "next/link";
import { AppShot, Legend } from "@/components/docs/app-shot";
import { Callout } from "@/components/docs/page-bits";
import { APP_MENUS, appToolHref, toolsIn } from "@/content/app/tools";

export const metadata: Metadata = {
  title: "Applying a tool",
  description: "Open a VeraTracer tool from a menu, the Next bar or a column heading, fill in its form, and add its step.",
};

export default function ApplyingAToolPage() {
  return (
    <>
      <h1>Applying a tool</h1>
      <p className="lede">
        Every change to your data is a tool: choose it, fill in its form, and click Apply. The tool reads the result of
        the step you are looking at and adds a new step after it.
      </p>

      <h2 id="open">Open a tool</h2>
      <p>There are three ways, and they open the same form.</p>
      <ul>
        <li>
          <strong>From the menu bar.</strong> <strong>Data</strong> has loading, joining, appending and exporting;{" "}
          <strong>Prepare</strong> has filtering, sorting and shaping columns; <strong>Analyze</strong> has the audit
          tests, from summaries to sampling.
        </li>
        <li>
          <strong>From the Next bar</strong> above the table: <strong>Filter rows</strong>, <strong>Summarize</strong>,{" "}
          <strong>Find duplicates</strong>, <strong>Join a table</strong> and <strong>Export</strong>.
        </li>
        <li>
          <strong>From a column.</strong> Click <strong>⋯</strong> on a column&apos;s heading and choose a tool: its form
          opens with that column filled in.
        </li>
      </ul>
      <div className="docs-shot-pair">
        <AppShot id="prepare-menu" alt="The Prepare menu: Filter rows, Add calculated column, Sort, Choose columns, Rename columns, Remove columns, Remove duplicate rows and First rows." caption="The Prepare menu." />
        <AppShot
          id="column-menu"
          alt="The menu of the amount column: sort, filter, summarize, find duplicates, stratify, find unusual changes, rename and remove."
          caption="The menu of a number column, amount."
        />
      </div>
      <p>
        A column&apos;s menu offers what suits its type: <strong>Stratify</strong> and <strong>Find unusual changes</strong>{" "}
        for numbers, <strong>Age</strong> for dates. <strong>Sort smallest first</strong>, <strong>Sort largest first</strong>{" "}
        and <strong>Remove column</strong> add their step at once, with no form.
      </p>

      <h2 id="form">Fill in the form</h2>
      <p>The form opens on the right, beside the table. This one keeps the invoices over 4,900:</p>
      <AppShot
        id="filter-filled"
        alt="The Filter rows form, filled in: rows from invoices, keep rows where amount is greater than 4900, saved as large_invoices, with the script line shown and an Apply button."
      />
      <Legend
        items={[
          {
            name: "What the tool does,",
            text: "in one line under its name. Above the fields, the desktop app previews the result as you fill them in, for this filter 1,243 rows → 394 rows. The picture, taken without the engine, shows the form without it.",
          },
          {
            name: "Rows from.",
            text: "The step the tool reads. It starts on the step you were looking at; choose another if you need an earlier result.",
          },
          {
            name: "The tool's own fields.",
            text: (
              <>
                Here, the condition. Each tool&apos;s page lists its fields: see{" "}
                <Link href={appToolHref("filter")}>Filter rows</Link>. While a column field is chosen, clicking a
                column heading in the table fills it in.
              </>
            ),
          },
          {
            name: "Save result as.",
            text: "The new step's name. Later steps use it, so a name that says what the rows are helps whoever reads the analysis.",
          },
          {
            name: "The script line,",
            text: (
              <>
                under <strong>Show script</strong>: exactly what Apply adds. You never need it, but it shows the form
                understood you.
              </>
            ),
          },
          {
            name: "Apply.",
            text: "Adds the step, runs it and shows its result. While the form is missing something, Apply is dimmed and the reason is written beside it. Discard closes the form without adding anything.",
          },
        ]}
      />
      <p>
        For a condition the form cannot express, click <strong>Write it myself</strong> and type it, for example{" "}
        <code>amount &gt; 1000 and region in [&quot;EAST&quot;, &quot;WEST&quot;]</code>.{" "}
        <Link href="/docs/script/guide/conditions">Conditions</Link> explains what you can write.
      </p>

      <h2 id="from-a-value">Filter by a value you can see</h2>
      <p>Right-click any value in the table:</p>
      <AppShot
        id="value-menu"
        alt="The menu of the value V005 in the vendor_id column: Keep rows where vendor_id is V005, Remove rows where vendor_id is V005, Filter vendor_id, Copy value and Copy row."
      />
      <p>
        <strong>Keep rows where…</strong> and <strong>Remove rows where…</strong> add a filter step at once.{" "}
        <strong>Filter…</strong> opens the form with the column chosen, to change the comparison first.
      </p>

      <h2 id="after">After Apply</h2>
      <p>
        The new step appears in <strong>Steps</strong>, chosen, with its row count. If the step you started from already
        had steps after it, the new one goes in between and the later steps keep reading what they read before. To change
        a step, choose it and click <strong>Edit step</strong>; to take it out, <strong>Remove step</strong>. See{" "}
        <Link href="/docs/app/steps">Steps</Link>.
      </p>

      <h2 id="every-tool">Every tool</h2>
      {APP_MENUS.map((menu) => (
        <p key={menu}>
          <strong>{menu}:</strong>{" "}
          {toolsIn(menu).map((v, at) => (
            <span key={v.verb}>
              {at > 0 ? ", " : ""}
              <Link href={appToolHref(v.verb)}>{v.label}</Link>
            </span>
          ))}
        </p>
      ))}

      <Callout>
        <p>
          The desktop app works out the preview on the real data, from the first rows for a quick answer on a large file.
          Apply always runs on every row.
        </p>
      </Callout>
    </>
  );
}
