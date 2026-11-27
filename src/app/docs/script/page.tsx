import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { functionHref, GUIDE, OPERATION_GROUPS, operationHref, recipeHref } from "@/components/docs/docs-nav";
import { SAMPLE_FILES, Topics } from "@/components/docs/page-bits";
import { VeraCode } from "@/components/docs/vera-code";
import { catalog, fn, fnSummary, GROUP_OF_CATEGORY } from "@/content/script/language";
import { recipes } from "@/content/script/recipes";

export const metadata: Metadata = {
  title: "VeraScript",
  description: "VeraScript is the language VeraTracer analyses are written in: one line per step, readable by anyone who reviews the work.",
};

const GROUP_SUMMARY: Record<string, string> = {
  Data: "Read files into a table, and write results out.",
  Prepare: "Narrow, combine, reorder and calculate before you test.",
  Analyze: "The audit tests: totals by group, aging, duplicates, gaps, Benford, statistics and changes over time.",
  Sample: "Pick items to test, work out how many, and evaluate what the tested items say.",
};

const GUIDE_SUMMARY: Record<string, string> = {
  "/docs/script/guide/steps": "A script is a list of named steps; each reads the ones above it.",
  "/docs/script/guide/tables-and-columns": "How to name a table, a column, and a column with spaces in its name.",
  "/docs/script/guide/values": "Text, numbers, exact amounts, dates, true and false, and blanks.",
  "/docs/script/guide/conditions": "`==`, `and`, `or`, `in`, `between`, `is null`: choosing rows.",
  "/docs/script/guide/calculations": "Arithmetic and functions in new columns.",
  "/docs/script/guide/comments": "Notes for the reviewer, and steps that span lines.",
  "/docs/script/guide/errors": "What a message is telling you, and how to fix it.",
  "/docs/script/guide/checkpoints": "Why re-running is fast, and what a run for evidence does.",
};

export default function ScriptOverviewPage() {
  return (
    <>
      <h1>VeraScript</h1>
      <p className="lede">
        VeraScript is the language a VeraTracer analysis is written in. Each line is one step — load a file, keep some
        rows, find duplicates — and each step is saved, so you can look at what it gave, change it, and re-run from
        there.
      </p>

      <VeraCode
        code={[
          'let invoices = load.csv("data/invoices.csv")',
          "let dupes = duplicates(invoices, by: [vendor_id, amount])",
          'export.excel(dupes, "outputs/possible_duplicates.xlsx")',
        ].join("\n")}
      />

      <p>
        You do not need to have programmed before. A script reads like a list of instructions, and the app writes one
        for you as you use its tools: every tool you apply in the app adds a line of VeraScript, and every line you type
        appears in the app as a step. The two are the same analysis, seen two ways.
      </p>

      <h2 id="start">Start here</h2>
      <Topics
        prose
        items={[
          { href: "/docs/script/first-script", name: "Your first script", summary: "Six lines that find large paid invoices, explained one at a time." },
          ...GUIDE.slice(0, 1).map((link) => ({ href: link.href, name: link.label, summary: GUIDE_SUMMARY[link.href] })),
        ]}
      />

      <h2 id="guide">Language guide</h2>
      <p>Short pages on how the language works. Read them in order the first time; come back to one when you need it.</p>
      <Topics prose items={GUIDE.map((link) => ({ href: link.href, name: link.label, summary: GUIDE_SUMMARY[link.href] }))} />

      <h2 id="operations">Operations</h2>
      <p>
        An operation is one step: it reads a table and gives a new one. There are {catalog.length}, in four groups —
        the same groups as the app&apos;s menus. <Link href="/docs/script/operations">See them all on one page</Link>.
      </p>
      {OPERATION_GROUPS.map((group) => (
        <div key={group}>
          <h3 id={`operations-${group.toLowerCase()}`}>{group}</h3>
          <p>{GROUP_SUMMARY[group]}</p>
          <Topics
            items={catalog
              .filter((v) => GROUP_OF_CATEGORY[v.category] === group)
              .map((v) => ({ href: operationHref(v.verb), name: v.verb, summary: v.summary }))}
          />
        </div>
      ))}

      <h2 id="functions">Functions</h2>
      <p>
        Functions work on one value at a time inside a condition or a calculation: <code>year(invoice_date)</code>,{" "}
        <code>round(amount, 2)</code>, <code>trim(vendor_name)</code>.{" "}
        <Link href="/docs/script/functions">All functions</Link>, grouped by what they work on; and the{" "}
        <Link href="/docs/script/operators">operators</Link> such as <code>+</code>, <code>==</code> and{" "}
        <code>between</code>.
      </p>
      <Topics
        items={["days_between", "weekday", "round", "mod", "trim", "matches", "if", "number"].map((name) => ({
          href: functionHref(name),
          name,
          summary: fnSummary(fn(name)),
        }))}
      />

      <h2 id="recipes">Recipes</h2>
      <p>Complete audit tests, written as scripts you can copy and adapt.</p>
      <Topics prose items={recipes.map((r) => ({ href: recipeHref(r.slug), name: r.title, summary: r.summary }))} />

      <h2 id="sample-project">The sample project</h2>
      <p>
        Every example in this documentation runs on a small sample project — the 2025 books of a fictional company —
        and shows what VeraTracer really returned. Download it to follow along: open the folder in VeraTracer Desktop
        and the examples will give you the same results.
      </p>
      <p>
        <a href="/docs/sample-project.zip" download className="inline-flex items-center gap-1.5">
          <Download className="size-4" aria-hidden />
          sample-project.zip
        </a>{" "}
        (13 KB)
      </p>
      <table>
        <thead>
          <tr>
            <th>File</th>
            <th>Table name in examples</th>
            <th>What it holds</th>
          </tr>
        </thead>
        <tbody>
          {SAMPLE_FILES.map((sample) => (
            <tr key={sample.file}>
              <td>
                <a href={`/docs/sample-project/data/${sample.file}`} download>
                  <code>data/{sample.file}</code>
                </a>
              </td>
              <td>
                <code>{sample.table}</code>
              </td>
              <td>{sample.what}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        The reference pages leave out the lines that load these tables, so each example shows only what it is about.
        The full list of those lines is in the project&apos;s <code>analyses/start.verascript</code>.
      </p>
    </>
  );
}
