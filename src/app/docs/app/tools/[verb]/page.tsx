import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShot, Label } from "@/components/docs/app-shot";
import { AsScript, InTheApp } from "@/components/docs/page-bits";
import { Rich } from "@/components/docs/rich";
import { VeraCode } from "@/components/docs/vera-code";
import { operationHref } from "@/components/docs/docs-nav";
import { shot } from "@/content/app/shots";
import { appToolHref, menuPath } from "@/content/app/tools";
import { catalog } from "@/content/script/language";
import { operationDocs } from "@/content/script/operations";
import { examples } from "@/content/script/examples";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.map((v) => ({ verb: v.verb }));
}

/** Tools also offered in the bar above the table, after the step on screen. */
const IN_NEXT_BAR = new Set(["filter", "summarize", "duplicates", "join", "export"]);
/** Tools a column heading's menu opens with that column filled in, and for which columns. */
const IN_COLUMN_MENU: Record<string, string> = {
  sort: "any column",
  filter: "any column",
  summarize: "any column",
  duplicates: "any column",
  rename: "any column",
  drop: "any column",
  stratify: "a number column",
  changes: "a number column",
  age: "a date column",
};

/** Catalog help that reads oddly beside a form field, by `verb.argument`. */
const FIELD_TEXT_FOR: Record<string, string> = {
  "duplicates.distance": "How many typing mistakes still count as alike, 0 to 3; 1 when left empty.",
};

/** Fields that are not one argument of the operation. */
const FIELD_TEXT: Record<string, string> = {
  input: "The step whose result this tool reads. It starts on the step you are looking at.",
  calculate:
    "The totals for each group. **Number of rows** is always counted; add a total, average, smallest, largest or count of different values of any column.",
  rules: "The changes to flag, each a card: a sharp drop, a sharp spike, or a spike that goes back to normal. Change the percentages on a card, or add your own rule.",
};

type Props = { params: Promise<{ verb: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { verb } = await params;
  const v = catalog.find((each) => each.verb === verb);
  return v ? { title: `${v.label} — Visual`, description: `${v.summary} Where it is in VeraTracer Desktop and what each field of its form does.` } : {};
}

export default async function AppToolPage({ params }: Props) {
  const { verb } = await params;
  const v = catalog.find((each) => each.verb === verb);
  if (!v) notFound();
  const doc = operationDocs[verb];
  const path = menuPath(verb);
  const fields = shot(`tool-${verb}`).fields ?? [];
  const argOf = (name: string) => v.args.find((arg) => arg.name === name);
  // The Script reference's first example, run on its sample data: real column names, not placeholders.
  const firstExample = examples[doc.examples[0]?.id]?.code ?? v.example;
  const scriptLine = firstExample.split("\n").find((line) => line.includes(`${v.verb}(`) || line.includes(`${v.verb}.`)) ?? firstExample;

  return (
    <>
      <h1>{v.label}</h1>
      <p className="lede">{v.summary}</p>
      <InTheApp path={path} />
      <AsScript verb={v.verb} href={operationHref(v.verb)} />

      <h2 id="open">Open it</h2>
      <ol className="docs-steps">
        <li>
          Open an analysis and click the step whose result you want to work on, in the <strong>Steps</strong> pane.
          The tool reads that result.
        </li>
        <li>
          Choose <strong>{path}</strong>.
          {IN_NEXT_BAR.has(verb) ? (
            <>
              {" "}
              It is also in the <strong>Next</strong> bar above the table.
            </>
          ) : null}
          {IN_COLUMN_MENU[verb] ? (
            <>
              {" "}
              Or click <strong>⋯</strong> on {IN_COLUMN_MENU[verb]}&apos;s heading: the form opens with that column chosen.
            </>
          ) : null}
        </li>
      </ol>
      <p>The form opens on the right. The table stays in view, so you can check column names as you fill it in.</p>

      <h2 id="form">The form</h2>
      <AppShot
        id={`tool-${verb}`}
        alt={`The ${v.label} form in VeraTracer Desktop, with its fields numbered.`}
        caption={
          <>
            The form as it opens on the loaded data of the sample project&apos;s{" "}
            {verb === "age" ? "Aged receivables" : verb === "gaps" ? "Missing check numbers" : "Duplicate payments"} test.
          </>
        }
      />
      <dl className="docs-params docs-fields">
        {fields.map((field, at) => {
          const arg = argOf(field.arg);
          const text = FIELD_TEXT_FOR[`${verb}.${field.arg}`] ?? FIELD_TEXT[field.arg] ?? arg?.help ?? "";
          return (
            <div key={`${field.arg}-${at}`}>
              <dt>
                <Label n={at + 1} />
                <strong className="docs-field-name">{field.label}</strong>
                {arg ? (
                  <Link href={`${operationHref(v.verb)}#${field.arg === "input" ? "table" : field.arg}`} className="docs-field-arg">
                    <code>{field.arg === "input" ? "table" : `${field.arg}:`}</code>
                  </Link>
                ) : null}
                {arg && !arg.required ? <span>Optional</span> : null}
              </dt>
              <dd>
                <Rich text={text} />
              </dd>
            </div>
          );
        })}
      </dl>
      <p>
        Below the fields, <strong>Save result as</strong> names the new step; later steps use that name.{" "}
        <strong>Show script</strong> shows the line the form will write.
      </p>

      <h2 id="apply">Apply it</h2>
      <p>
        {verb === "export" ? (
          <>
            Click <strong>Export</strong>. The file is written to the project&apos;s <code>outputs</code> folder; if a file
            of that name is there already, the button says <strong>Replace file</strong>.
          </>
        ) : (
          <>
            Click <strong>Apply</strong>. VeraTracer adds the step after the one you were looking at, runs it, and shows its
            result in the table. The button stays dimmed, with the reason beside it, until the form has what it needs.
          </>
        )}
      </p>
      <p>The step is one line of the analysis&apos;s script, like this one from the Script reference:</p>
      <VeraCode code={scriptLine} />
      <p>
        To change it later, click the step and choose <strong>Edit step</strong>: the same form opens with what you chose.
        See <Link href="/docs/app/steps">Steps</Link>.
      </p>

      <h2 id="see-also">See also</h2>
      <ul>
        <li>
          <Link href={operationHref(v.verb)}>
            <code>{v.verb}</code> in the Script reference
          </Link>
          : every option in detail, with examples run on the sample project and their results.
        </li>
        {doc.seeAlso
          .filter((other) => catalog.some((each) => each.verb === other))
          .map((other) => (
            <li key={other}>
              <Link href={appToolHref(other)}>{catalog.find((each) => each.verb === other)!.label}</Link>
            </li>
          ))}
        <li>
          <Link href="/docs/app/tools">Applying a tool</Link>: what every form has in common.
        </li>
      </ul>
    </>
  );
}
