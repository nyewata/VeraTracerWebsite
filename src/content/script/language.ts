// The language as the app defines it: read from the catalog snapshots that
// `scripts/sync-verascript.mjs` copies in. Pages ask here rather than reading
// the JSON, so a missing operation fails in one place.

import catalogJson from "./catalog.json";
import functionsJson from "./functions.json";
import type { CatalogArg, CatalogFunction, CatalogVerb, OperationGroup } from "./types";

export const catalog = catalogJson as CatalogVerb[];
export const functions = functionsJson as CatalogFunction[];

export function verb(name: string): CatalogVerb {
  const found = catalog.find((entry) => entry.verb === name);
  if (!found) throw new Error(`VeraScript has no operation "${name}"`);
  return found;
}

export function fn(name: string): CatalogFunction {
  const found = functions.find((entry) => entry.name === name);
  if (!found) throw new Error(`VeraScript has no function "${name}"`);
  return found;
}

/** `round(number, places)`, the call as its help writes it. */
export function fnSignature(f: CatalogFunction): string {
  return f.help.split(" — ")[0].trim();
}

/** What the function does, in its help's words. */
export function fnSummary(f: CatalogFunction): string {
  const text = f.help.split(" — ").slice(1).join(" — ").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export const GROUP_OF_CATEGORY: Record<CatalogVerb["category"], OperationGroup> = {
  data: "Data",
  prepare: "Prepare",
  analyze: "Analyze",
  sample: "Sample",
};

/** How an argument's value is written. */
function shapeOf(arg: CatalogArg): string {
  switch (arg.kind) {
    case "table":
      return arg.name === "input" ? "table" : arg.name;
    case "tables":
      return `${arg.name}, …`;
    case "column":
      return "column";
    case "columns":
      return "[column, …]";
    case "sortKeys":
      return "[column desc, …]";
    case "condition":
      return "condition";
    case "assignments":
      return "name: expression, …";
    case "renames":
      return "old: new, …";
    case "rules":
      return "[name: condition, …]";
    case "integer":
    case "number":
      return "number";
    case "numbers":
      return "[number, …]";
    case "date":
      return 'date("YYYY-MM-DD")';
    case "choice":
      return arg.choices.map((choice) => (/^\d+$/.test(choice) ? choice : `"${choice}"`)).join(" | ");
    case "flag":
      return "true";
    case "path":
      return '"path"';
    case "delimiter":
      return '","';
    case "format":
      return '"csv"';
    default:
      return '"text"';
  }
}

/**
 * The operation's shape, one argument per line: `duplicates(table, by: […],
 * different: […]?)`. Optional arguments carry a trailing `?` mark so the
 * reader can tell what they may leave out.
 */
export function declaration(v: CatalogVerb): { name: string; lines: { text: string; optional: boolean }[] } {
  const name = v.verb === "load" ? "load.csv" : v.verb === "export" ? "export.csv" : v.verb;
  const lines = v.args
    .filter((arg) => !(v.verb === "export" && arg.name === "format"))
    .map((arg) => ({
      text: arg.positional || arg.kind === "assignments" || arg.kind === "renames" ? shapeOf(arg) : `${arg.name}: ${shapeOf(arg)}`,
      optional: !arg.required,
    }));
  return { name, lines };
}

/** The operation's arguments as the reader writes them: the first table is described in prose. */
export function documentedArgs(v: CatalogVerb): CatalogArg[] {
  return v.args.filter((arg) => !(v.verb === "export" && arg.name === "format"));
}
