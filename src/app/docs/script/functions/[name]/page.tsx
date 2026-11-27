import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Rich, RichParagraphs } from "@/components/docs/rich";
import { SeeAlso } from "@/components/docs/see-also";
import { VeraTokens } from "@/components/docs/vera-code";
import { Example } from "@/components/docs/example";
import { functionDocs } from "@/content/script/functions-doc";
import { fnSignature, fnSummary, functions } from "@/content/script/language";
import resultsJson from "@/content/script/results.json";
import type { ExampleResult } from "@/content/script/types";

const results = resultsJson as Record<string, ExampleResult>;

export const dynamicParams = false;

export function generateStaticParams() {
  return functions.map((f) => ({ name: f.name }));
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  const { name } = await params;
  const f = functions.find((entry) => entry.name === name);
  return f ? { title: `${f.name} — function`, description: `${fnSignature(f)}: ${fnSummary(f)}` } : {};
}

export default async function FunctionPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const f = functions.find((entry) => entry.name === name);
  const doc = functionDocs[name];
  if (!f || !doc) notFound();

  return (
    <>
      <h1 className="code">{f.name}</h1>
      <p className="lede">{fnSummary(f)}</p>
      <div className="docs-declaration" aria-label="Declaration">
        <pre>
          <code>
            <VeraTokens code={fnSignature(f)} />
          </code>
        </pre>
      </div>
      <p className="text-[14px]">
        Takes {f.fewest === f.most ? f.fewest : `${f.fewest} to ${f.most}`} {f.most === 1 ? "value" : "values"}. One of the{" "}
        <Link href={`/docs/script/functions#${doc.group.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{doc.group.toLowerCase()}</Link> functions.
      </p>

      {doc.overview?.length ? (
        <>
          <h2 id="overview">Overview</h2>
          <RichParagraphs paragraphs={doc.overview} />
        </>
      ) : null}

      <h2 id="examples">Examples</h2>
      <p>
        Worked out by VeraTracer on <Link href="/docs/script/functions#examples-row">the example row</Link>.
      </p>
      <div className="docs-result docs-fn-table">
        <div className="docs-result-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Expression</th>
                <th scope="col">Gives</th>
              </tr>
            </thead>
            <tbody>
              {doc.examples.map((example, at) => {
                const result = results[`fn:${name}#${at}`];
                const value = result && result.ok ? result.rows[0][0] : example.gives;
                return (
                  <tr key={example.expr}>
                    <td>
                      <VeraTokens code={example.expr} />
                      {example.note ? <span className="docs-fn-note"> — {example.note}</span> : null}
                    </td>
                    <td>{value === "" ? <span className="docs-blank">blank</span> : value}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {doc.inUse ? (
        <>
          <h2 id="in-use">In a step</h2>
          <p>
            <Rich text={doc.inUse.text} />
          </p>
          <Example id={doc.inUse.id} />
        </>
      ) : null}

      <SeeAlso targets={doc.seeAlso} />
    </>
  );
}
