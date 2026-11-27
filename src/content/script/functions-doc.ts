// The hand-written part of each function's page. The signature and one-line
// description come from the language (functions.json); every example here is
// computed by scripts/docs-examples.mjs on the sample row and must give what
// it says.

import type { FunctionDoc } from "./types";

export const functionDocs: Record<string, FunctionDoc> = {
  // ---- dates and times ------------------------------------------------------
  year: {
    group: "Dates and times",
    examples: [{ expr: "year(due_date)", gives: "2025" }],
    seeAlso: ["month", "day"],
  },
  month: {
    group: "Dates and times",
    overview: ["January is 1 and December is 12. Useful with `summarize` to total a year by month."],
    examples: [{ expr: "month(due_date)", gives: "3" }],
    seeAlso: ["year", "day"],
  },
  day: {
    group: "Dates and times",
    examples: [{ expr: "day(due_date)", gives: "31" }],
    seeAlso: ["month", "weekday"],
  },
  days_between: {
    group: "Dates and times",
    overview: [
      "Counts calendar days from the first date to the second. When the second date is earlier, the result is negative: `days_between(due_date, paid_on)` is how many days late a payment was, and below zero when it was early.",
    ],
    examples: [
      { expr: 'days_between(due_date, date("2025-04-30"))', gives: "30" },
      { expr: 'days_between(due_date, date("2025-03-01"))', gives: "-30" },
    ],
    seeAlso: ["weekday"],
  },
  weekday: {
    group: "Dates and times",
    overview: [
      "Monday is 1 and Sunday is 7, so `weekday(posted_at) >= 6` is true on a weekend — the usual test for postings made outside working days.",
    ],
    examples: [
      { expr: "weekday(due_date)", gives: "1", note: "31 March 2025 was a Monday." },
      { expr: "weekday(posted_at)", gives: "6", note: "14 June 2025 was a Saturday." },
    ],
    seeAlso: ["hour", "day"],
  },
  hour: {
    group: "Dates and times",
    overview: [
      "Needs a date with a time of day, such as `2025-06-14 18:45:00`. A column of dates alone has no hour, and VeraScript says so rather than answering 0.",
    ],
    examples: [{ expr: "hour(posted_at)", gives: "18" }],
    seeAlso: ["weekday"],
  },

  // ---- numbers ----------------------------------------------------------------
  abs: {
    group: "Numbers",
    examples: [{ expr: "abs(amount - 2000)", gives: "765.50" }],
    seeAlso: ["round"],
  },
  round: {
    group: "Numbers",
    overview: [
      "Halves round away from zero, as most people expect and as Excel does: 2.5 becomes 3 and −2.5 becomes −3. Leave out the places to round to a whole number.",
    ],
    examples: [
      { expr: "round(amount * 0.16, 2)", gives: "197.52" },
      { expr: "round(amount)", gives: "1235" },
    ],
    seeAlso: ["mod", "decimal"],
  },
  mod: {
    group: "Numbers",
    overview: [
      "What is left after dividing, with the sign of the divisor, as Excel's MOD gives it. `mod(amount, 100) == 0` is true for round hundreds — a common test for suspiciously round payments. Exact amounts stay exact: `mod(0.30, 0.10)` is 0, not a rounding error.",
    ],
    examples: [
      { expr: "mod(amount, 100)", gives: "34.50" },
      { expr: "mod(-20, 100)", gives: "80" },
    ],
    seeAlso: ["round"],
  },

  // ---- text ---------------------------------------------------------------------
  upper: {
    group: "Text",
    examples: [{ expr: "upper(trim(vendor_name))", gives: "BLUEFIN OFFICE SUPPLY" }],
    seeAlso: ["lower", "trim"],
  },
  lower: {
    group: "Text",
    overview: ["Comparing in one case finds matches that differ only by capital letters: `lower(status) == \"paid\"`."],
    examples: [{ expr: "lower(invoice_no)", gives: "inv-01015" }],
    seeAlso: ["upper"],
  },
  trim: {
    group: "Text",
    overview: ["Spaces at either end are invisible in a table but make two values different. Trim before comparing or joining on text typed by people."],
    examples: [{ expr: "trim(vendor_name)", gives: "Bluefin Office Supply" }],
    seeAlso: ["replace"],
  },
  length: {
    group: "Text",
    overview: ["Counts characters, spaces included. `length(trim(account)) != 8` finds account numbers of the wrong length."],
    examples: [
      { expr: "length(invoice_no)", gives: "9" },
      { expr: "length(vendor_name)", gives: "24", note: "Includes the three surrounding spaces." },
    ],
    seeAlso: ["trim", "substr"],
  },
  contains: {
    group: "Text",
    overview: ["Case matters: `contains(vendor_name, \"office\")` is false here. Use `lower` on both sides when it should not."],
    examples: [
      { expr: 'contains(vendor_name, "Office")', gives: "true" },
      { expr: 'contains(lower(vendor_name), "office")', gives: "true" },
    ],
    seeAlso: ["starts_with", "matches"],
  },
  starts_with: {
    group: "Text",
    examples: [{ expr: 'starts_with(invoice_no, "INV-")', gives: "true" }],
    seeAlso: ["ends_with", "contains"],
  },
  ends_with: {
    group: "Text",
    examples: [{ expr: 'ends_with(invoice_no, "15")', gives: "true" }],
    seeAlso: ["starts_with"],
  },
  substr: {
    group: "Text",
    overview: [
      "Positions count from 1. A negative start counts from the end, so `substr(account, -4)` is the last four characters. Leave out the length to take everything to the end.",
    ],
    examples: [
      { expr: "substr(invoice_no, 1, 3)", gives: "INV" },
      { expr: "substr(invoice_no, 5)", gives: "01015" },
      { expr: "substr(invoice_no, -2)", gives: "15" },
    ],
    seeAlso: ["extract", "length"],
  },
  replace: {
    group: "Text",
    overview: ["Replaces exact text, every time it occurs. To replace a pattern, such as any run of digits, use `regex_replace`."],
    examples: [{ expr: 'replace(invoice_no, "-", "")', gives: "INV01015" }],
    seeAlso: ["regex_replace", "trim"],
  },
  matches: {
    group: "Text",
    overview: [
      "The pattern is a regular expression. A few pieces cover most audit tests: `^` is the start, `$` the end, `[0-9]` any digit, `{5}` exactly five of the one before, and `.` any character. A pattern that is not valid is reported when the script runs, before any data is read.",
    ],
    examples: [
      { expr: 'matches(invoice_no, "^INV-[0-9]{5}$")', gives: "true" },
      { expr: 'matches(invoice_no, "^[0-9]+$")', gives: "false" },
    ],
    seeAlso: ["extract", "contains"],
  },
  extract: {
    group: "Text",
    overview: ["Put the part you want inside `( )`. When nothing matches, the result is blank."],
    examples: [
      { expr: 'extract(invoice_no, "([0-9]+)$")', gives: "01015" },
      { expr: 'extract(invoice_no, "^([A-Z]+)")', gives: "INV" },
    ],
    seeAlso: ["matches", "substr"],
  },
  regex_replace: {
    group: "Text",
    examples: [
      { expr: 'regex_replace(invoice_no, "^INV-0*", "")', gives: "1015" },
      { expr: 'regex_replace(trim(vendor_name), " +", " ")', gives: "Bluefin Office Supply" },
    ],
    seeAlso: ["replace", "extract"],
  },

  // ---- logic --------------------------------------------------------------------
  if: {
    group: "Logic",
    overview: [
      "Gives the second value when the condition is true and the third when it is false. When the condition cannot be told — a blank amount compared with 1000 — the result is blank rather than a guess.",
    ],
    examples: [{ expr: 'if(amount > 1000, "large", "small")', gives: "large" }],
    seeAlso: ["coalesce"],
  },
  coalesce: {
    group: "Logic",
    overview: ["Takes up to eight values and gives the first that is not blank. Use it to fill gaps before a step that would otherwise leave those rows out."],
    examples: [{ expr: 'coalesce(status, "none")', gives: "none" }],
    seeAlso: ["if"],
  },

  // ---- conversion ---------------------------------------------------------------
  text: {
    group: "Conversion",
    overview: ["Useful before joining two tables whose keys are stored differently: one as a number, the other as text."],
    examples: [{ expr: "text(amount)", gives: "1234.50" }],
    seeAlso: ["number"],
  },
  number: {
    group: "Conversion",
    overview: [
      "Reads numbers written for people: thousands separators, a currency sign, a minus sign at the end, or brackets for a negative. Give `\",\"` as the second value for numbers written with a decimal comma, such as `1.200,50`. Text that is not a number becomes blank.",
    ],
    examples: [
      { expr: 'number("1,200.50")', gives: "1200.5" },
      { expr: 'number("(500.00)")', gives: "-500.0" },
      { expr: 'number("1.200,50", ",")', gives: "1200.5" },
    ],
    seeAlso: ["decimal", "text"],
  },
  decimal: {
    group: "Conversion",
    overview: [
      "Amounts loaded from a file are already exact decimals, so totals match to the cent. Use `decimal` when an amount arrives as text or as a floating-point number from another step, to make it exact again at a fixed number of places.",
    ],
    examples: [{ expr: 'decimal("1,234.567", 2)', gives: "1234.57" }],
    seeAlso: ["number", "round"],
  },
};
