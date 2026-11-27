import type { Metadata } from "next";
import Link from "next/link";
import { AppShot } from "@/components/docs/app-shot";
import { appToolHref } from "@/content/app/tools";

export const metadata: Metadata = {
  title: "Guided audit tests",
  description: "VeraTracer's sample project: five classic audit tests on data with known, planted problems.",
};

const TESTS = [
  {
    title: "Duplicate payments",
    question: "Was any invoice paid twice?",
    planted: "Three invoices entered twice, with the same vendor, invoice number and amount.",
    tools: ["load", "duplicates", "export"],
  },
  {
    title: "Missing check numbers",
    question: "Are any check numbers missing from the register?",
    planted: "Check 10057, and checks 10230 to 10232, never appear in the register.",
    tools: ["load", "gaps", "export"],
  },
  {
    title: "Benford on invoice amounts",
    question: "Do invoice amounts start with the digits we would expect?",
    planted: "40 invoices just under a 5,000 approval limit, so far more amounts than expected start with a 4.",
    tools: ["load", "benford", "export"],
  },
  {
    title: "Aged receivables",
    question: "How much of what customers owe is long overdue?",
    planted: "12 receivables more than 120 days overdue at 31 December 2025.",
    tools: ["load", "age", "export"],
  },
  {
    title: "Top vendors",
    question: "Which vendors did we pay the most?",
    planted: "One vendor, V007 Granite Build, far ahead of the others on total spend.",
    tools: ["load", "summarize", "sort", "top", "join", "export"],
  },
];

const LABEL: Record<string, string> = {
  load: "Load data",
  duplicates: "Find duplicates",
  gaps: "Find gaps",
  benford: "Benford analysis",
  age: "Age",
  summarize: "Summarize",
  sort: "Sort",
  top: "First rows",
  join: "Join tables",
  export: "Export",
};

export default function GuidedTestsPage() {
  return (
    <>
      <h1>Guided audit tests</h1>
      <p className="lede">
        The sample project is accounts-payable and receivables data with problems put there on purpose, and one analysis
        for each classic test that finds them. Since you know the answers, you can see what each tool does and check it
        found everything.
      </p>

      <h2 id="create">Create the sample project</h2>
      <ol className="docs-steps">
        <li>
          Choose <strong>File › New Sample Project…</strong>. On a project&apos;s start page with no guided tests, the
          same is <strong>Try the sample audit project…</strong>.
        </li>
        <li>Choose where to save it. VeraTracer creates the project and opens its start page.</li>
      </ol>
      <AppShot
        id="sample-project-home"
        alt="The sample project's start page with five guided audit tests, each a question and a Run test link."
      />
      <p>
        The data is generated from a fixed seed, so every copy is identical: 1,243 invoices from 40 vendors, a check
        register, and receivables. Click a test to open its analysis and run it; the line above the table says what to look
        for.
      </p>

      <h2 id="tests">The five tests</h2>
      <dl className="docs-params">
        {TESTS.map((test) => (
          <div key={test.title} id={test.title.toLowerCase().replace(/\s+/g, "-")}>
            <dt>
              <strong className="docs-field-name">{test.title}</strong>
            </dt>
            <dd>
              <p>{test.question}</p>
              <p>
                <strong>Planted:</strong> {test.planted}
              </p>
              <p>
                Steps:{" "}
                {test.tools.map((tool, at) => (
                  <span key={`${tool}-${at}`}>
                    {at > 0 ? " → " : ""}
                    <Link href={appToolHref(tool)}>{LABEL[tool]}</Link>
                  </span>
                ))}
              </p>
            </dd>
          </div>
        ))}
      </dl>

      <h2 id="make-it-yours">Change them</h2>
      <p>
        The tests are ordinary analyses: change a step, add one, run them for evidence. A few things to try:
      </p>
      <ul>
        <li>
          In <strong>Duplicate payments</strong>, find invoices with the same number and amount from{" "}
          <em>different</em> vendors (<Link href="/docs/app/first-analysis#change-it">walked through here</Link>).
        </li>
        <li>
          In <strong>Aged receivables</strong>, change the buckets to 30, 60, 90 and 180 days.
        </li>
        <li>
          In <strong>Top vendors</strong>, keep the top 5 instead of 10, or add a filter before the summary to look at one
          quarter.
        </li>
      </ul>
      <p>
        To start the same tests over, create another sample project. The same tests, written as VeraScript and run on the
        Script documentation&apos;s sample data, are the <Link href="/docs/script/recipes">recipes</Link>.
      </p>
    </>
  );
}
