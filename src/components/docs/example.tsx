// An example as the engine ran it: the code, then the result it gave. Both
// come from the registry and results.json; nothing on screen is typed by hand.

import { AlertTriangle, Info } from "lucide-react";
import { examples } from "@/content/script/examples";
import resultsJson from "@/content/script/results.json";
import type { ExampleDef, ExampleResult } from "@/content/script/types";
import { VeraCode } from "./vera-code";

const results = resultsJson as Record<string, ExampleResult>;

/** Lines the engine logs for every step; not worth showing as a message. */
const ROUTINE = [/^\d[\d,]* rows? × \d+ columns?$/, /^[a-z_]+ = /];

export function ResultTable({ result, caption }: { result: Extract<ExampleResult, { ok: true }>; caption?: string }) {
  const shown = result.rows.length;
  return (
    <figure className="docs-result">
      <figcaption>
        <span>{caption ?? "Result"}</span>
        <span>
          {shown < result.total
            ? `first ${shown} of ${result.total.toLocaleString("en-US")} rows`
            : `${result.total.toLocaleString("en-US")} ${result.total === 1 ? "row" : "rows"}`}
        </span>
      </figcaption>
      <div className="docs-result-scroll" tabIndex={0} role="region" aria-label={caption ?? "Result"}>
        <table>
          <thead>
            <tr>
              {result.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {result.rows.map((row, at) => (
              <tr key={at}>
                {row.map((cell, index) => (
                  <td key={index} className={/^-?[\d.,]+$/.test(cell) ? "num" : undefined}>
                    {cell === "" ? <span className="docs-blank">blank</span> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

export function Messages({ notes }: { notes: { warn: boolean; text: string }[] }) {
  const said = notes.filter((note) => !ROUTINE.some((pattern) => pattern.test(note.text)));
  if (said.length === 0) return null;
  return (
    <ul className="docs-messages" aria-label="What the step reported">
      {said.map((note, at) => (
        <li key={at} className={note.warn ? "warn" : undefined}>
          {note.warn ? <AlertTriangle className="size-3.5" aria-label="Warning" /> : <Info className="size-3.5" aria-label="Note" />}
          <span>{note.text}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * An example from the registry by id; or, for a recipe step, its definition
 * and the lines of it the page shows (the earlier steps' lines are on the page
 * already).
 */
export function Example({ id, def, shown }: { id: string; def?: ExampleDef; shown?: string }) {
  const example = def ?? examples[id];
  if (!example) throw new Error(`No example "${id}"`);
  const result = results[id];
  if (!result) throw new Error(`Example "${id}" has not been run: run npm run docs:examples`);
  return (
    <div className="docs-example">
      <VeraCode code={shown ?? example.code} />
      {result.ok ? (
        <>
          {(example.rows ?? 8) > 0 ? <ResultTable result={result} /> : null}
          <Messages notes={result.notes} />
        </>
      ) : (
        <div className="docs-error" role="note">
          <span className="docs-error-label">VeraScript says</span>
          <span>{result.error}</span>
        </div>
      )}
    </div>
  );
}
