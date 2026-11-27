import type { Metadata } from "next";
import Link from "next/link";
import { FUNCTION_GROUPS, functionHref } from "@/components/docs/docs-nav";
import { Topics } from "@/components/docs/page-bits";
import { functionDocs } from "@/content/script/functions-doc";
import { fnSignature, fnSummary, functions } from "@/content/script/language";
import { SAMPLE_ROW } from "@/content/script/types";

export const metadata: Metadata = {
  title: "All functions",
  description: "Every VeraScript function for conditions and calculations: dates and times, numbers, text, logic and conversion.",
};

export default function FunctionsIndexPage() {
  return (
    <>
      <h1>All functions</h1>
      <p className="lede">
        Functions work on one value at a time, inside a <Link href="/docs/script/guide/conditions">condition</Link> or a{" "}
        <Link href="/docs/script/guide/calculations">calculation</Link>. Give them values in brackets, separated by
        commas; a function can take another function: <code>upper(trim(vendor_name))</code>.
      </p>

      {FUNCTION_GROUPS.map((group) => (
        <section key={group}>
          <h2 id={group.toLowerCase().replace(/[^a-z]+/g, "-")}>{group}</h2>
          <Topics
            items={functions
              .filter((f) => functionDocs[f.name]?.group === group)
              .map((f) => ({ href: functionHref(f.name), name: fnSignature(f), summary: fnSummary(f) }))}
          />
        </section>
      ))}

      <h2 id="examples-row">The row the examples use</h2>
      <p>Each function&apos;s examples are worked out by VeraTracer on this one row, so you can see exactly what each gives:</p>
      <table>
        <thead>
          <tr>
            <th>Column</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(SAMPLE_ROW).map(([column, value]) => (
            <tr key={column}>
              <td>
                <code>{column}</code>
              </td>
              <td className="font-mono text-[13px]">
                {value === "" ? <span className="docs-blank">blank</span> : <span className="whitespace-pre">“{value}”</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        <code>vendor_name</code> has spaces at either end on purpose, as text typed into another system often does.
      </p>
    </>
  );
}
