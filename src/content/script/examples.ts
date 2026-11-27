// Every script the Script documentation shows, by id.
//
// `scripts/docs-examples.mjs` runs each one with the VeraScript engine against
// the sample project (public/docs/sample-project) and writes what came back to
// results.json, which the pages render. An example that stops running, or
// starts returning something else, shows up in that script's output; nothing
// here is typed in by hand as a result.
//
// Unless `prelude: false`, each runs after these lines, which the page does not
// repeat (the reference pages say so):
//
//   let invoices = load.csv("data/invoices.csv")
//   let vendors = load.csv("data/vendors.csv")
//   let receivables = load.csv("data/receivables.csv")
//   let cheques = load.csv("data/cheques.csv")
//   let payroll = load.csv("data/payroll.csv")
//   let tested = load.csv("data/tested_sample.csv")

import type { ExampleDef } from "./types";

export const PRELUDE = [
  'let invoices = load.csv("data/invoices.csv")',
  'let vendors = load.csv("data/vendors.csv")',
  'let receivables = load.csv("data/receivables.csv")',
  'let cheques = load.csv("data/cheques.csv")',
  'let payroll = load.csv("data/payroll.csv")',
  'let tested = load.csv("data/tested_sample.csv")',
];

export const examples: Record<string, ExampleDef> = {
  // ---- guide: steps and names ----------------------------------------------
  "guide-first": {
    prelude: false,
    code: [
      "// Paid invoices over 5,000, largest first",
      'let invoices = load.csv("data/invoices.csv")',
      'let paid = filter(invoices, status == "PAID")',
      "let large = filter(paid, amount > 5000)",
      "let ranked = sort(large, by: [amount desc])",
      "let report = select(ranked, [invoice_no, vendor_name, invoice_date, amount])",
      'export.excel(report, "outputs/large_paid_invoices.xlsx")',
    ].join("\n"),
    show: 6,
  },
  "guide-name-before": {
    code: "let report = select(ranked, [invoice_no, amount])\nlet ranked = sort(invoices, by: [amount desc])",
    fails: "",
  },
  "guide-name-twice": {
    code: "let big = filter(invoices, amount > 5000)\nlet big = filter(invoices, amount > 9000)",
    fails: "",
  },
  "guide-name-case": {
    code: "let big = filter(invoices, amount > 5000)\nlet Big = filter(invoices, amount > 9000)",
    fails: "",
  },
  "guide-multiline": {
    code: 'let checked = filter(\n  invoices,\n  status == "PAID"\n    and amount > 5000\n)',
    columns: ["invoice_no", "status", "amount"],
    rows: 3,
  },

  // ---- guide: tables, columns, values ---------------------------------------
  "guide-backticks": {
    prelude: false,
    code: 'let gl = load.csv("data/receivables.csv")\nlet renamed = rename(gl, customer: `Customer Name`)\nlet picked = select(renamed, [`Customer Name`, amount])',
    rows: 3,
  },
  "guide-misspelt": { code: "let big = filter(invoices, ammount > 5000)", fails: "Did you mean amount" },
  "guide-exact": {
    code: "let totals = summarize(invoices, by: [status], sum: [amount])",
  },
  "guide-blank-equals": {
    code: 'let paid = filter(invoices, status == "PAID")\nlet not_paid = filter(invoices, status != "PAID")',
    columns: ["invoice_no", "status", "amount"],
  },
  "guide-dates": {
    code: 'let first_quarter = filter(invoices, invoice_date between date("2025-01-01") and date("2025-03-31"))',
    columns: ["invoice_no", "invoice_date", "amount"],
    rows: 4,
  },

  // ---- guide: conditions -------------------------------------------------------
  "guide-precedence": {
    code: 'let risky = filter(invoices, status == "OPEN" and amount > 9000 or approved_by == "L. Novak")',
    columns: ["invoice_no", "status", "amount", "approved_by"],
    rows: 4,
  },
  "guide-parentheses": {
    code: 'let risky = filter(invoices, status == "OPEN" and (amount > 9000 or approved_by == "L. Novak"))',
    columns: ["invoice_no", "status", "amount", "approved_by"],
  },
  "guide-not-in": {
    code: 'let others = filter(invoices, approved_by not in ["A. Mwangi", "J. Carter"])',
    columns: ["invoice_no", "approved_by"],
    rows: 4,
  },
  "guide-weekend": {
    code: "let weekend = filter(invoices, weekday(posted_at) >= 6)",
    columns: ["invoice_no", "vendor_name", "posted_at", "amount"],
  },

  // ---- guide: calculations -----------------------------------------------------
  "guide-compute-chain": {
    code: "let costed = compute(invoices, vat: round(amount * 0.16, 2), gross: amount + vat, large: gross > 10000)",
    columns: ["invoice_no", "amount", "vat", "gross", "large"],
    rows: 4,
  },
  "guide-divide-zero": {
    code: "let ratios = compute(invoices, per_day: amount / days_between(invoice_date, invoice_date))",
    columns: ["invoice_no", "amount", "per_day"],
    rows: 3,
  },
  "guide-replace-column": {
    code: "let tidy = compute(invoices, vendor_name: upper(vendor_name))",
    columns: ["invoice_no", "vendor_name"],
    rows: 3,
  },

  // ---- guide: errors -----------------------------------------------------------
  "error-unknown-operation": { code: "let s = summarise(invoices, by: [vendor_name])", fails: "" },
  "error-missing-argument": { code: "let d = duplicates(invoices)", fails: "" },
  "error-sum-text": { code: "let s = summarize(invoices, sum: [vendor_name])", fails: "" },
  "error-condition": { code: "let s = filter(invoices, amount * 2)", fails: "" },

  // ---- load ---------------------------------------------------------------
  "load-csv": { prelude: false, code: 'let invoices = load.csv("data/invoices.csv")', rows: 4 },
  "load-text": {
    prelude: false,
    code: 'let cheques = load.csv("data/cheques.csv", text: [cheque_no])',
    rows: 3,
  },
  "load-fails-missing": {
    prelude: false,
    code: 'let invoices = load.csv("data/invoice.csv")',
    fails: "invoice.csv",
  },

  // ---- filter -------------------------------------------------------------
  "filter-big": { code: "let big = filter(invoices, amount > 9000)", columns: ["invoice_no", "vendor_name", "amount", "status"] },
  "filter-and": {
    code: 'let open_big = filter(invoices, status == "OPEN" and amount >= 5000)',
    columns: ["invoice_no", "vendor_name", "amount", "status"],
  },
  "filter-in": {
    code: 'let two = filter(invoices, vendor_id in ["00412", "00457"])',
    columns: ["invoice_no", "vendor_id", "vendor_name", "amount"],
    rows: 5,
  },
  "filter-blank": {
    code: "let no_status = filter(invoices, status is null)",
    columns: ["invoice_no", "vendor_name", "amount", "status"],
  },

  // ---- select / compute / sort / rename / drop / distinct / top ------------
  "select-cols": { code: "let report = select(invoices, [invoice_no, vendor_name, amount])", rows: 4 },
  "compute-tax": {
    code: "let with_vat = compute(invoices, vat: round(amount * 0.16, 2), gross: amount + vat)",
    columns: ["invoice_no", "amount", "vat", "gross"],
    rows: 4,
  },
  "compute-days": {
    code: "let timing = compute(invoices, days_to_pay: days_between(invoice_date, due_date), weekday: weekday(posted_at))",
    columns: ["invoice_no", "invoice_date", "due_date", "days_to_pay", "weekday"],
    rows: 4,
  },
  "sort-amount": { code: "let largest = sort(invoices, by: [amount desc])", columns: ["invoice_no", "vendor_name", "amount"], rows: 5 },
  "sort-two": {
    code: "let ordered = sort(invoices, by: [vendor_name, invoice_date desc])",
    columns: ["vendor_name", "invoice_date", "invoice_no", "amount"],
    rows: 6,
  },
  "rename-cols": { code: "let tidy = rename(invoices, vendor_name: supplier, amount: invoice_amount)", rows: 3 },
  "drop-cols": { code: "let slim = drop(invoices, [approved_by, posted_at])", rows: 3 },
  "distinct-vendors": { code: "let used_vendors = distinct(invoices, by: [vendor_id])", columns: ["vendor_id", "vendor_name"] },
  "top-five": { code: "let top_five = top(sort(invoices, by: [amount desc]), 5)", fails: "" },
  "top-sorted": {
    code: "let largest = sort(invoices, by: [amount desc])\nlet top_five = top(largest, 5)",
    columns: ["invoice_no", "vendor_name", "amount"],
  },

  // ---- join / append ------------------------------------------------------
  "join-matched": {
    code: "let with_master = join(invoices, vendors, on: [vendor_id])",
    columns: ["invoice_no", "vendor_id", "vendor_name", "amount", "bank_account", "country"],
    rows: 4,
  },
  "join-unmatched": {
    code: 'let not_in_master = join(invoices, vendors, on: [vendor_id], keep: "unmatched")',
    columns: ["invoice_no", "vendor_id", "vendor_name", "amount"],
  },
  "join-unused": {
    code: 'let never_used = join(invoices, vendors, on: [vendor_id], keep: "unmatched_right")',
  },
  "append-two": {
    code:
      'let paid = filter(invoices, status == "PAID")\nlet open = filter(invoices, status == "OPEN")\nlet both = append(paid, open)',
    columns: ["invoice_no", "status", "amount"],
    rows: 4,
  },

  // ---- analysis -----------------------------------------------------------
  "summarize-vendor": { code: "let by_vendor = summarize(invoices, by: [vendor_name], sum: [amount])" },
  "summarize-more": {
    code: "let by_vendor = summarize(invoices, by: [vendor_name], sum: [amount], max: [amount], distinct: [approved_by], percent: true)",
  },
  "summarize-whole": { code: "let totals = summarize(invoices, sum: [amount], avg: [amount], min: [invoice_date], max: [invoice_date])" },
  "pivot-status": { code: "let grid = pivot(invoices, rows: [vendor_name], columns: status, sum: amount)" },
  "stratify-bands": { code: "let bands = stratify(invoices, amount, bands: [0, 1000, 2500, 5000, 10000])" },
  "stratify-intervals": { code: "let bands = stratify(invoices, amount, intervals: 4)" },
  "age-receivables": { code: 'let aged = age(receivables, due_date, as_of: date("2025-12-31"), sum: amount)' },
  "age-by-customer": { code: 'let aged = age(receivables, due_date, as_of: date("2025-12-31"), sum: amount, by: [customer])' },
  "duplicates-exact": {
    code: "let dupes = duplicates(invoices, by: [vendor_id, amount])",
    columns: ["duplicate_group", "group_size", "invoice_no", "vendor_name", "invoice_date", "amount"],
  },
  "duplicates-similar": {
    code: "let retyped = duplicates(invoices, by: [vendor_id], similar: invoice_no, distance: 0)",
    columns: ["duplicate_group", "group_size", "invoice_no", "vendor_name", "invoice_date", "amount"],
  },
  "duplicates-different": {
    code: "let same_amount = duplicates(invoices, by: [amount, invoice_date], different: [vendor_id])",
    columns: ["duplicate_group", "group_size", "invoice_no", "vendor_id", "vendor_name", "invoice_date", "amount"],
  },
  "gaps-invoices": { code: "let missing = gaps(invoices, invoice_no)" },
  "gaps-cheques": { code: "let missing = gaps(cheques, cheque_no, by: [account])" },
  "benford-first": { code: "let digits = benford(invoices, amount)" },
  "statistics-amount": { code: "let stats = statistics(invoices, [amount])" },
  "statistics-all": { code: "let stats = statistics(invoices)" },
  "changes-salary": {
    code:
      "let jumps = changes(payroll, by: [employee_id], order: pay_date, value: salary, rules: [drop: value < typical * 0.5, spike: value > typical * 2])",
    columns: ["employee_id", "pay_date", "salary", "previous", "change_pct", "typical", "rules_hit", "reasons"],
  },
  "changes-naive": {
    code: "let jumps = changes(payroll, by: [employee_id], order: pay_date, value: salary, rules: [drop: value < previous * 0.5])",
    columns: ["employee_id", "pay_date", "salary", "previous", "reasons"],
  },

  // ---- sampling -----------------------------------------------------------
  "sample-random": { code: "let picked = sample(invoices, size: 10, seed: 2025)", columns: ["sample_row", "invoice_no", "vendor_name", "amount"] },
  "sample-monetary": {
    code: 'let picked = sample(invoices, method: "monetary", value: amount, size: 8, seed: 7)',
    columns: ["sample_row", "hits", "invoice_no", "amount"],
  },
  "sample-size": {
    code: "let picked = sample(invoices, confidence: 95, tolerable_rate: 10, expected_rate: 0, seed: 11)",
    columns: ["sample_row", "invoice_no", "amount"],
    rows: 5,
  },
  "sample-strata": {
    code: "let picked = sample(invoices, size: 12, by: [status], seed: 3)",
    columns: ["sample_row", "invoice_no", "status", "amount"],
  },
  "evaluate-controls": { code: 'let result = evaluate(tested, deviation: result == "fail", confidence: 95)' },
  "evaluate-monetary": {
    code: "let result = evaluate(tested, book: amount, audited: audited_amount, interval: 11136.6436, confidence: 95)",
  },

  // ---- export -------------------------------------------------------------
  "export-csv": {
    code: 'let big = filter(invoices, amount > 9000)\nexport.csv(big, "outputs/big_invoices.csv")',
    show: 1,
    rows: 0,
  },
  "export-excel": {
    code: 'let by_vendor = summarize(invoices, by: [vendor_name], sum: [amount])\nexport.excel(by_vendor, "outputs/by_vendor.xlsx")',
    show: 1,
    rows: 0,
  },
};
