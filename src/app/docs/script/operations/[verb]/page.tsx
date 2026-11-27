import type { Metadata } from "next";
import { appToolHref } from "@/content/app/tools";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Declaration } from "@/components/docs/declaration";
import { Example } from "@/components/docs/example";
import { InTheApp } from "@/components/docs/page-bits";
import { Rich, RichParagraphs } from "@/components/docs/rich";
import { SeeAlso } from "@/components/docs/see-also";
import { catalog, documentedArgs, verb as verbOf } from "@/content/script/language";
import { operationDocs } from "@/content/script/operations";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.map((v) => ({ verb: v.verb }));
}

export async function generateMetadata({ params }: { params: Promise<{ verb: string }> }): Promise<Metadata> {
  const { verb } = await params;
  const v = catalog.find((entry) => entry.verb === verb);
  return v ? { title: `${v.verb} — ${v.label}`, description: v.summary } : {};
}

/** What a kind of argument takes, in words. */
const KIND: Record<string, string> = {
  table: "a table",
  tables: "tables",
  column: "a column",
  columns: "columns",
  sortKeys: "columns",
  condition: "a condition",
  assignments: "name: calculation pairs",
  renames: "old: new pairs",
  rules: "name: condition pairs",
  integer: "a whole number",
  number: "a number",
  numbers: "numbers",
  date: "a date",
  choice: "one of the choices",
  flag: "true",
  path: "a file path",
  delimiter: "one character",
  text: "text",
};

const ACCEPTS: Record<string, string> = {
  number: "number columns",
  numberOrDate: "number or date columns",
  date: "date columns",
};

export default async function OperationPage({ params }: { params: Promise<{ verb: string }> }) {
  const { verb } = await params;
  const v = catalog.find((entry) => entry.verb === verb);
  const doc = operationDocs[verb];
  if (!v || !doc) notFound();
  const args = documentedArgs(verbOf(verb));

  return (
    <>
      <h1 className="code">{v.verb}</h1>
      <p className="lede">{v.summary}</p>
      <InTheApp path={doc.app} href={appToolHref(v.verb)} />
      <Declaration verb={v} />

      <h2 id="overview">Overview</h2>
      <RichParagraphs paragraphs={doc.overview} />

      <h2 id="parameters">Parameters</h2>
      <dl className="docs-params">
        {args.map((arg) => (
          <div key={arg.name} id={arg.name === "input" ? "table" : arg.name}>
            <dt>
              <code>{arg.name === "input" ? "table" : arg.name}</code>
              <span>
                {arg.required ? "Required" : "Optional"} · {ACCEPTS[arg.accepts] ?? KIND[arg.kind] ?? arg.kind}
                {arg.positional ? ", given by position" : ""}
              </span>
            </dt>
            <dd>
              {arg.name === "input" ? "The table the step reads: the name of an earlier step." : <Rich text={arg.help} />}
              {arg.choices.length > 0 ? (
                <p>
                  Choices:{" "}
                  {arg.choices.map((choice, at) => (
                    <span key={choice}>
                      {at > 0 ? ", " : ""}
                      <code>{/^\d+$/.test(choice) ? choice : `"${choice}"`}</code>
                    </span>
                  ))}
                  ; <code>{/^\d+$/.test(arg.choices[0]) ? arg.choices[0] : `"${arg.choices[0]}"`}</code> when left out.
                </p>
              ) : null}
              {doc.argNotes?.[arg.name] ? (
                <p>
                  <Rich text={doc.argNotes[arg.name]} />
                </p>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>

      <h2 id="examples">Examples</h2>
      <p>
        These run on the <Link href="/docs/script#sample-project">sample project</Link>; the tables it loads are not
        repeated in each example. The results are what VeraTracer returned.
      </p>
      {doc.examples.map((example) => (
        <section key={example.id}>
          <h3 id={`example-${example.id}`}>{example.title}</h3>
          {example.text ? (
            <p>
              <Rich text={example.text} />
            </p>
          ) : null}
          <Example id={example.id} />
        </section>
      ))}

      <h2 id="result">What you get</h2>
      <ul>
        {doc.result.map((line, at) => (
          <li key={at}>
            <Rich text={line} />
          </li>
        ))}
      </ul>

      {doc.messages?.length ? (
        <>
          <h2 id="messages">Messages</h2>
          <dl className="docs-params">
            {doc.messages.map((message) => (
              <div key={message.says}>
                <dt>
                  <span className="text-[14px] text-brand-navy">“{message.says}”</span>
                </dt>
                <dd>
                  <Rich text={message.means} />
                </dd>
              </div>
            ))}
          </dl>
        </>
      ) : null}

      {doc.mistakes?.length ? (
        <>
          <h2 id="mistakes">Common mistakes</h2>
          <ul>
            {doc.mistakes.map((mistake, at) => (
              <li key={at}>
                <Rich text={mistake} />
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {v.synonyms.length ? (
        <p className="text-[14px]">
          Also known as: {v.synonyms.join(", ")}. Searching for any of these finds this page.
        </p>
      ) : null}

      <SeeAlso targets={doc.seeAlso} />
    </>
  );
}
