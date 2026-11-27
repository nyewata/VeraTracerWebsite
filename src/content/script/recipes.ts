// Complete audit tests, written as scripts. Each step's code runs after the
// steps before it (and after the sample project's tables are loaded), so a
// recipe is checked as the reader would build it, one step at a time.

import type { ExampleDef } from "./types";

export type RecipeStep = {
  /** Paragraphs before the code. */
  text: string[];
  /** This step's lines; `scripts/docs-examples.mjs` runs them after the earlier ones. */
  code?: string;
  /** Show only these result columns. */
  columns?: string[];
  rows?: number;
};

export type Recipe = {
  slug: string;
  title: string;
  summary: string;
  keywords?: string;
  /** What the test answers, as the auditor would put it. */
  question: string;
  steps: RecipeStep[];
  /** What to do with what it finds. */
  next: string[];
  uses: string[];
};

export const recipes: Recipe[] = [
  {
    slug: "duplicate-payments",
    title: "Duplicate payments",
    summary: "Find invoices paid twice: exact repeats, numbers typed two ways, and the same amount to two vendors.",
    keywords: "double payment duplicate invoice paid twice",
    question: "Was any invoice paid more than once?",
    steps: [
      {
        text: [
          "Start with the strict test: the same vendor and the same amount. A real duplicate usually matches on both, even when the invoice number was typed differently the second time.",
        ],
        code: "let same_vendor_amount = duplicates(invoices, by: [vendor_id, amount])",
        columns: ["duplicate_group", "invoice_no", "vendor_name", "invoice_date", "amount", "status"],
      },
      {
        text: [
          "Now look for the same invoice number entered twice in any form — with a space instead of a dash, without its leading zeros, in lower case. `similar` compares the numbers loosely within each vendor; `distance: 0` allows no typing mistakes beyond those differences, which keeps the list short.",
        ],
        code: "let retyped = duplicates(invoices, by: [vendor_id], similar: invoice_no, distance: 0)",
        columns: ["duplicate_group", "invoice_no", "vendor_name", "invoice_date", "amount"],
      },
      {
        text: [
          "A different risk: the same amount on the same day to two different vendors, which can mean a payment sent to the wrong account.",
        ],
        code: "let two_payees = duplicates(invoices, by: [amount, invoice_date], different: [vendor_id])",
        columns: ["duplicate_group", "invoice_no", "vendor_id", "vendor_name", "invoice_date", "amount"],
      },
      {
        text: ["Export the candidates for follow-up with the invoices and payment records."],
        code: 'export.excel(same_vendor_amount, "outputs/possible_duplicate_payments.xlsx")',
        rows: 0,
      },
    ],
    next: [
      "For each group, pull both invoices and the payment records: a credit note or a reversed payment may explain it.",
      "Widen `distance` to 1 to catch single typing mistakes too, expecting more false matches to look through.",
    ],
    uses: ["duplicates", "export"],
  },
  {
    slug: "missing-cheques",
    title: "Missing cheque numbers",
    summary: "List the cheque and invoice numbers missing from their sequences.",
    keywords: "sequence gaps missing numbers cheque check register completeness",
    question: "Is every cheque in the register accounted for?",
    steps: [
      {
        text: [
          "Cheques are numbered per bank account, so check each account on its own with `by` — otherwise the end of one account's book and the start of the next would show as a gap.",
        ],
        code: "let missing_cheques = gaps(cheques, cheque_no, by: [account])",
      },
      {
        text: [
          "The same test works on references with a prefix. The missing invoice numbers come back written as the others are, zeros included.",
        ],
        code: "let missing_invoices = gaps(invoices, invoice_no)",
      },
    ],
    next: [
      "Each missing number should be explained: voided and kept, cancelled, or spoiled. Ask for the stubs or the void log.",
      "The second message is worth reading: an invoice number typed in another form is a series of its own, and a candidate duplicate.",
    ],
    uses: ["gaps"],
  },
  {
    slug: "benford",
    title: "Benford's law on invoice amounts",
    summary: "Compare the leading digits of amounts with Benford's law, and pull the invoices behind an unusual digit.",
    keywords: "benford first digit fraud digital analysis",
    question: "Do the invoice amounts start with the digits we would expect?",
    steps: [
      {
        text: ["Test the first digits. Read the message before the table: with this few invoices, no difference is reliable."],
        code: "let digits = benford(invoices, amount)",
      },
      {
        text: [
          "On a large population, the next step is the invoices behind a significant digit. Here, the amounts starting with 1:",
        ],
        code: 'let starting_1 = filter(invoices, starts_with(text(amount), "1"))',
        columns: ["invoice_no", "vendor_name", "amount"],
      },
    ],
    next: [
      "Run it on a full year of payments: Benford's law needs a few hundred values or more.",
      "A digit far above expectation often traces back to one vendor or one approval limit; summarize the pulled invoices by vendor and approver.",
    ],
    uses: ["benford", "filter", "summarize"],
  },
  {
    slug: "aged-receivables",
    title: "Aged receivables",
    summary: "Age customer balances at the period end, by customer, and list those with balances over 90 days.",
    keywords: "aging ageing debtors overdue receivables bad debt",
    question: "How much of what customers owe is long overdue?",
    steps: [
      {
        text: ["Age every open invoice at the period end, in total. The as-of date is written out, so a re-run next month still ages at year end."],
        code: 'let aged = age(receivables, due_date, as_of: date("2025-12-31"), sum: amount)',
      },
      {
        text: ["The standard listing: one row per customer, a column per bucket."],
        code: 'let by_customer = age(receivables, due_date, as_of: date("2025-12-31"), sum: amount, by: [customer])',
      },
      {
        text: [
          "Customers with anything over 90 days. The bucket columns have names with a dash or a space, so they are written in backticks.",
        ],
        code: "let over_90 = filter(by_customer, `91-120` > 0 or `over 120` > 0)",
      },
      {
        text: ["Export for the bad-debt review."],
        code: 'export.excel(by_customer, "outputs/aged_receivables_2025.xlsx")',
        rows: 0,
      },
    ],
    next: [
      "Agree the listing's total to the receivables control account before relying on it.",
      "For customers over 90 days, look for cash received after the year end before judging the provision.",
    ],
    uses: ["age", "filter", "export"],
  },
  {
    slug: "weekend-postings",
    title: "Weekend and after-hours postings",
    summary: "Find invoices posted at weekends or outside working hours, and who approved them.",
    keywords: "weekend after hours journal entry testing unusual time posting",
    question: "Were invoices posted when no one should have been working?",
    steps: [
      {
        text: [
          "Work out the day and hour each invoice was posted. `weekday` is 1 for Monday to 7 for Sunday; `hour` needs a date with a time.",
        ],
        code: "let timed = compute(invoices, day: weekday(posted_at), hour: hour(posted_at))",
        columns: ["invoice_no", "posted_at", "day", "hour"],
        rows: 4,
      },
      {
        text: ["Keep weekends, and weekdays before 7 in the morning or from 8 in the evening."],
        code: "let unusual = filter(timed, day >= 6 or hour < 7 or hour >= 20)",
        columns: ["invoice_no", "vendor_name", "posted_at", "amount", "approved_by"],
      },
      {
        text: ["Who approved them, and how much."],
        code: "let by_approver = summarize(unusual, by: [approved_by], sum: [amount])",
      },
    ],
    next: [
      "Set the hours to your client's working pattern and time zone.",
      "Ask each approver about a few of their entries; look for patterns rather than single cases.",
    ],
    uses: ["compute", "filter", "summarize"],
  },
  {
    slug: "round-amounts",
    title: "Round-amount invoices",
    summary: "Find invoices for suspiciously round amounts, such as exact hundreds or thousands.",
    keywords: "round numbers round amounts estimates fabricated",
    question: "Are there invoices for round amounts that look estimated or made up?",
    steps: [
      {
        text: [
          "An amount is a round hundred when dividing by 100 leaves nothing. Amounts are exact, so `mod` gives exactly 0 for these — no rounding error to allow for.",
        ],
        code: "let round_hundreds = filter(invoices, mod(amount, 100) == 0)",
        columns: ["invoice_no", "vendor_name", "invoice_date", "amount"],
      },
      {
        text: ["Which vendors they came from."],
        code: "let by_vendor = summarize(round_hundreds, by: [vendor_name], sum: [amount])",
      },
    ],
    next: ["Round amounts are normal for retainers and rent; look for them where amounts are usually exact, such as goods invoices."],
    uses: ["filter", "summarize", "mod"],
  },
  {
    slug: "vendor-master",
    title: "Invoices against the vendor master",
    summary: "Find invoices from vendors not in the master file, and master-file vendors never used.",
    keywords: "vendor master file ghost vendor fictitious supplier unmatched",
    question: "Does every invoice come from an approved vendor?",
    steps: [
      {
        text: ["Invoices whose vendor is not in the master file. Every invoice should come from a vendor someone set up and approved."],
        code: 'let unknown_vendor = join(invoices, vendors, on: [vendor_id], keep: "unmatched")',
        columns: ["invoice_no", "vendor_id", "vendor_name", "amount", "approved_by"],
      },
      {
        text: ["The other way round: vendors in the master file with no invoices this year — candidates to deactivate, since a dormant vendor is easy to misuse."],
        code: 'let unused = join(invoices, vendors, on: [vendor_id], keep: "unmatched_right")',
      },
      {
        text: [
          "Invoices dated before their vendor was set up. Join to bring the master file's `created_on` across, then compare the dates. There are none: every invoice is dated after its vendor was created. An empty result is the clean answer to the test — the step's hint about spelling is meant for a filter on a value you typed.",
        ],
        code: "let with_master = join(invoices, vendors, on: [vendor_id])\nlet before_setup = filter(with_master, invoice_date < created_on)",
        columns: ["invoice_no", "vendor_name", "invoice_date", "created_on", "amount"],
      },
    ],
    next: [
      "An invoice from an unknown vendor is the first thing to explain: who set up the payment, and where the money went.",
      "Compare bank accounts too: join vendors to the payment file on the account, and look for one account shared by two vendors with `duplicates`.",
    ],
    uses: ["join", "filter", "duplicates"],
  },
  {
    slug: "salary-changes",
    title: "Unusual salary changes",
    summary: "Flag months where an employee's pay dropped or spiked against their usual salary.",
    keywords: "payroll salary changes ghost employee spike drop anomalies",
    question: "Did anyone's pay change in a way that needs explaining?",
    steps: [
      {
        text: [
          "Follow each employee's salary month by month, and flag a month below half or above twice their typical (median) pay. Comparing with the typical pay, rather than the month before, keeps the month after a one-off spike from being flagged too. With `per: \"month\"`, pay in the same month is added together first, and the date column becomes `month`.",
        ],
        code: 'let unusual_pay = changes(payroll, by: [employee_id], order: pay_date, value: salary, per: "month", rules: [drop: value < typical * 0.5, spike: value > typical * 2])',
        columns: ["employee_id", "month", "salary", "typical", "change_pct", "reasons"],
      },
    ],
    next: [
      "A spike may be a bonus or back pay: ask for the authorisation. A drop may be unpaid leave or a payroll error.",
      "Add a rule for pay after a leaving date, using a join to the HR leavers list.",
    ],
    uses: ["changes", "join"],
  },
  {
    slug: "sample-and-evaluate",
    title: "Sample and evaluate",
    summary: "Size a monetary unit sample from your materiality, draw it, and evaluate the tested items.",
    keywords: "audit sampling mus monetary unit sample size evaluation stringer misstatement",
    question: "What can the tested sample tell us about the whole population?",
    steps: [
      {
        text: ["See where the value sits before you sample: a few large invoices carry most of the money."],
        code: "let bands = stratify(invoices, amount, bands: [0, 1000, 2500, 5000, 10000])",
      },
      {
        text: [
          "Draw a monetary unit sample sized from what the test must show: 95% confidence that misstatement is under 40,000, expecting 4,000. The step says the size it worked out and the sampling interval — keep both for the working papers.",
        ],
        code: 'let picked = sample(invoices, method: "monetary", value: amount, confidence: 95, tolerable: 40000, expected: 4000, seed: 2025)',
        columns: ["sample_row", "hits", "invoice_no", "vendor_name", "amount"],
      },
      {
        text: [
          "Test each item and record the amount it should have been. Here, the results for these 25 items are in the sample project's `tested_sample.csv`, loaded as `tested`: two were overstated. Evaluate with the interval the sample step reported, 11136.6436.",
        ],
        code: "let misstatement = evaluate(tested, book: amount, audited: audited_amount, interval: 11136.6436, confidence: 95)",
      },
    ],
    next: [
      "Compare the upper misstatement limit with tolerable misstatement. Above it, the sample does not support the balance: extend testing or ask for an adjustment.",
      "Investigate every difference found: its cause matters more than its size.",
    ],
    uses: ["stratify", "sample", "evaluate"],
  },
];

/** The id a recipe step's example is recorded under. */
export const recipeExampleId = (slug: string, step: number) => `recipe:${slug}:${step}`;

/** A recipe step as a runnable example: the code of every step up to it, showing the last line. */
export function recipeExample(recipe: Recipe, step: number): ExampleDef | null {
  const own = recipe.steps[step].code;
  if (!own) return null;
  const before = recipe.steps.slice(0, step).flatMap((s) => (s.code ? [s.code] : []));
  const code = [...before, own].join("\n");
  return { code, show: code.split("\n").length, columns: recipe.steps[step].columns, rows: recipe.steps[step].rows };
}
