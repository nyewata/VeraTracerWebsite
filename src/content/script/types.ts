// The shapes the Script documentation is written in.
//
// Prose fields use a small inline markup, rendered by `components/docs/rich.tsx`:
// `code`, **bold**, and [link text](/docs/...). Nothing else is interpreted.

/** An argument as the language catalog describes it. */
export type CatalogArg = {
  name: string;
  kind: string;
  required: boolean;
  positional: boolean;
  help: string;
  choices: string[];
  accepts: string;
};

/** An operation as the language catalog describes it. */
export type CatalogVerb = {
  verb: string;
  label: string;
  category: "data" | "prepare" | "analyze" | "sample";
  summary: string;
  example: string;
  synonyms: string[];
  args: CatalogArg[];
  binds: boolean;
};

export type CatalogFunction = { name: string; help: string; fewest: number; most: number };

/**
 * A script shown on the site. Every one is run by `scripts/docs-examples.mjs`
 * against the sample project, and the page shows what the engine returned.
 */
export type ExampleDef = {
  /** The VeraScript shown, exactly as the reader would type it. */
  code: string;
  /**
   * Load the sample project's tables first (invoices, vendors, receivables,
   * cheques, payroll, tested), without showing those lines. On by default.
   */
  prelude?: boolean;
  /** The result shown: the step on this 1-based line of `code`; the last step by default. */
  show?: number;
  /** Rows of the result to show; 8 by default, 0 for none. */
  rows?: number;
  /** Only these columns of the result, in this order. */
  columns?: string[];
  /** The script is meant to fail; the page shows the error, which must contain this. */
  fails?: string;
};

/** What the engine returned for an example, written by the examples script. */
export type ExampleResult =
  | {
      ok: true;
      raw: string;
      columns: string[];
      rows: string[][];
      total: number;
      notes: { warn: boolean; text: string }[];
    }
  | { ok: false; error: string };

export type OperationGroup = "Data" | "Prepare" | "Analyze" | "Sample";

/** The hand-written part of an operation's page; the catalog supplies the rest. */
export type OperationDoc = {
  group: OperationGroup;
  /** Where the same tool is in the app. */
  app: string;
  /** Paragraphs after the summary: when to use it and how it behaves. */
  overview: string[];
  /** Notes on particular arguments, shown under the parameter they name. */
  argNotes?: Record<string, string>;
  examples: { id: string; title: string; text?: string }[];
  /** What the result holds: its columns and their order. */
  result: string[];
  /** Messages the step can show, and what to do about them. */
  messages?: { says: string; means: string }[];
  /** Mistakes people make, each with the fix. */
  mistakes?: string[];
  seeAlso: string[];
};

export type FunctionGroup = "Dates and times" | "Numbers" | "Text" | "Logic" | "Conversion";

export type FunctionDoc = {
  group: FunctionGroup;
  /** Plain-language detail beyond the one-line help. */
  overview?: string[];
  /**
   * Expressions and what they give. Each is checked by the examples script
   * against the sample row (see `SAMPLE_ROW`).
   */
  examples: { expr: string; gives: string; note?: string }[];
  /** A use in a real step, run like any other example. */
  inUse?: { id: string; text: string };
  seeAlso: string[];
};

/** The row function examples are evaluated on, as a one-row table `row`. */
export const SAMPLE_ROW: Record<string, string> = {
  invoice_no: "INV-01015",
  vendor_name: "  Bluefin Office Supply ",
  amount: "1234.50",
  due_date: "2025-03-31",
  posted_at: "2025-06-14 18:45:00",
  status: "",
};
