// The hand-written part of each operation's page. The catalog supplies the
// name, the one-line summary, the declaration and the parameters; this adds
// when to use it, examples (run by scripts/docs-examples.mjs), what the result
// holds, the messages it can show and the mistakes people make.
//
// A test in scripts/docs-examples.mjs fails when an operation in the catalog
// has no entry here, or an entry names an argument the operation does not have.

import type { OperationDoc } from "./types";

export const operationDocs: Record<string, OperationDoc> = {
  load: {
    group: "Data",
    app: "Data › Load data…",
    overview: [
      "Every analysis starts by loading a file. `load` reads it into a table and tells you what it noticed: columns kept as text because their values start with zero, how dates were read, numbers it could not read. Read those messages once for each new file — they are where data problems show first.",
      "The part after the dot says what kind of file it is: `load.csv`, `load.excel`, `load.parquet`, `load.ipc`. Plain `load` works it out from the file name, and treats anything else as CSV. Tab-separated `.tsv` files are CSV with tabs.",
      "Your file is never changed. The path is relative to the project folder, or to the data folder if you chose one in Settings.",
    ],
    argNotes: {
      text: "Name columns here when they hold codes that must not become numbers. Columns whose values start with zero are kept as text without being named; name the others, such as a cheque number you will search as text.",
      delimiter: "Only needed when detection picks wrong. Write a tab as `\"\\t\"`.",
      header_row: "For files exported from reports, with a title and a date above the column names. If a CSV starts with title lines, the load says which row to use.",
      dates:
        "`\"day_first\"` reads 03/04/2025 as 3 April, `\"month_first\"` as 4 March. Without it, such dates are read only when the values prove the order; otherwise the column stays text and the load says so.",
    },
    examples: [
      { id: "load-csv", title: "Load a CSV file", text: "The messages under the result are what the load noticed." },
      { id: "load-text", title: "Keep a column as text", text: "Cheque numbers are read as text, so `cheque_no == \"204501\"` compares them exactly as written." },
      { id: "load-fails-missing", title: "A file that is not there" },
    ],
    result: [
      "The file's columns, in the file's order, with the kind of value each holds (see [Values](/docs/script/guide/values#from-files)).",
    ],
    messages: [
      { says: "… kept as text: values such as \"00412\" start with zero.", means: "Leading zeros are kept. Compare these values as quoted text." },
      { says: "… read as text: it is mostly dates, but holds values such as …", means: "Some values are not dates. Look at the examples it gives; fix the file or filter them out." },
      { says: "… could be day/month or month/day …", means: "Set `dates:` to say which." },
    ],
    mistakes: [
      "Writing the path with the wrong folder: a file in the project's `data` folder is `\"data/invoices.csv\"`, not `\"invoices.csv\"`.",
      "Comparing a code kept as text with a number: `vendor_id == 412` matches nothing; write `vendor_id == \"00412\"`.",
    ],
    seeAlso: ["export", "/docs/script/guide/values"],
  },

  filter: {
    group: "Prepare",
    app: "Prepare › Filter rows…",
    overview: [
      "Keeps the rows where a [condition](/docs/script/guide/conditions) is true and drops the others. The columns are unchanged.",
      "The step says how many rows it kept, out of how many. A large, unexpected drop usually means a value is spelt differently in the data than in the condition — `\"Paid\"` against `\"PAID\"`.",
    ],
    argNotes: {
      where: "Any condition: comparisons, `and`, `or`, `not`, `in`, `between`, `is null`, and functions that give true or false.",
    },
    examples: [
      { id: "filter-big", title: "Rows over an amount" },
      { id: "filter-and", title: "Two conditions together" },
      { id: "filter-in", title: "One of several values", text: "The vendor IDs are quoted because they are kept as text." },
      { id: "filter-blank", title: "Rows with a blank", text: "The invoice with no status, which `status == \"PAID\"` and `status == \"OPEN\"` would both leave out." },
    ],
    result: ["The rows that meet the condition, in their original order, with every column."],
    messages: [
      { says: "N of M rows retained (x%)", means: "How many rows the condition kept." },
      { says: "N row(s) with a blank … were not kept", means: "A blank is neither above nor below a value, so a comparison leaves it out. Use `is null` if you want those rows." },
    ],
    mistakes: [
      "One equals sign: `status = \"PAID\"`. Equality is `==`.",
      "Mixing `and` with `or` without brackets — see [Conditions](/docs/script/guide/conditions#and-or-not).",
    ],
    seeAlso: ["select", "/docs/script/guide/conditions", "duplicates"],
  },

  select: {
    group: "Prepare",
    app: "Prepare › Choose columns…",
    overview: [
      "Keeps the named columns, in the order you list them, and drops the rest. Use it before an export, so the file has only what the reader needs, in a sensible order.",
    ],
    examples: [{ id: "select-cols", title: "Three columns for a report" }],
    result: ["Every row, with only the listed columns, in the listed order."],
    mistakes: ["Listing a column the table does not have: the message names the closest one."],
    seeAlso: ["drop", "rename"],
  },

  compute: {
    group: "Prepare",
    app: "Prepare › Add calculated column…",
    overview: [
      "Adds columns calculated from each row, written `name: calculation`. A column can use the ones before it in the same step. A name that already exists replaces that column in the result.",
      "See [Calculations](/docs/script/guide/calculations) for arithmetic and blanks, and [Functions](/docs/script/functions) for everything you can call.",
    ],
    examples: [
      { id: "compute-tax", title: "Tax and gross amount", text: "`gross` uses `vat`, worked out just before it." },
      { id: "compute-days", title: "Days to pay and the day of the week", text: "1 is Monday and 7 is Sunday." },
    ],
    result: ["Every row and column, with the new columns added at the end (or replaced where they were)."],
    messages: [{ says: "x: N row(s) divide by zero and are blank.", means: "A division had zero below the line; those rows are left blank rather than infinite." }],
    seeAlso: ["/docs/script/guide/calculations", "/docs/script/functions", "filter"],
  },

  sort: {
    group: "Prepare",
    app: "Prepare › Sort…",
    overview: [
      "Orders the rows by one or more columns. Add `desc` after a column for largest, latest or Z first. Rows that tie keep their original order, so the same script always gives the same order. Blanks go last.",
    ],
    examples: [
      { id: "sort-amount", title: "Largest first" },
      { id: "sort-two", title: "By vendor, then latest first", text: "Within each vendor, the most recent invoice comes first." },
    ],
    result: ["The same rows and columns, in the new order."],
    seeAlso: ["top", "summarize"],
  },

  rename: {
    group: "Prepare",
    app: "Prepare › Rename columns…",
    overview: [
      "Gives columns new names, written `old: new`. Useful for columns whose names have spaces (write them in [backticks](/docs/script/guide/tables-and-columns#spaces)), or to match the names another table uses before a join.",
    ],
    examples: [{ id: "rename-cols", title: "Two new names" }],
    result: ["The same rows and columns, with the new names in the same places."],
    mistakes: ["Renaming to a name another column already has: VeraScript refuses rather than leave two columns with one name."],
    seeAlso: ["select", "join"],
  },

  drop: {
    group: "Prepare",
    app: "Prepare › Remove columns…",
    overview: ["Removes the named columns and keeps the rest. The opposite of `select`, and shorter when you want almost everything."],
    examples: [{ id: "drop-cols", title: "Remove two columns" }],
    result: ["Every row, without the named columns."],
    seeAlso: ["select"],
  },

  distinct: {
    group: "Prepare",
    app: "Prepare › Remove duplicate rows…",
    overview: [
      "Keeps the first row of each distinct value of the named columns — or of whole rows, when none are named — in their original order. Use it to list what a table contains: the vendors that were paid, the accounts that were used.",
      "To see the repeated rows themselves rather than remove them, use [duplicates](/docs/script/operations/duplicates).",
    ],
    examples: [{ id: "distinct-vendors", title: "The vendors that were invoiced" }],
    result: ["One row per distinct value, the first one found, with every column."],
    seeAlso: ["duplicates", "summarize"],
  },

  top: {
    group: "Prepare",
    app: "Prepare › First rows…",
    overview: ["Keeps the first rows of a table. Sort first to make it the largest or the latest — as its own step, since an operation cannot sit inside another."],
    examples: [{ id: "top-sorted", title: "The five largest invoices" }],
    result: ["The first rows, in order, with every column."],
    mistakes: ["Writing the sort inside: `top(sort(invoices, …), 5)`. Give the sort its own line, as above."],
    seeAlso: ["sort"],
  },

  join: {
    group: "Prepare",
    app: "Data › Join tables…",
    overview: [
      "Matches each row of one table with rows of another on key columns, and brings the other table's columns across — the VLOOKUP of VeraScript. It is also how you find what does not match: invoices from vendors missing from the master file, or master-file vendors never used.",
      "`keep` decides which rows come out. The default keeps rows with a match. `\"unmatched\"` keeps the first table's rows that have none, and `\"unmatched_right\"` the second table's. `\"all\"` keeps every row of the first table, matched or not. `\"full\"` keeps every row of both and adds `match_status`.",
      "When the second table has several rows for one key, a matched row appears once for each, and the step warns: totals after such a join count those rows more than once.",
    ],
    argNotes: {
      right_on: "When the key has a different name in the second table, list its name there in the same order as `on`: `on: [vendor_id], right_on: [supplier_no]`.",
    },
    examples: [
      { id: "join-matched", title: "Bring the vendor master across", text: "54 of the 55 invoices have a vendor in the master file." },
      { id: "join-unmatched", title: "Invoices from vendors not in the master file", text: "The one invoice the matched join left out: a vendor no one set up." },
      { id: "join-unused", title: "Vendors that were never invoiced" },
    ],
    result: [
      "The first table's columns, then the second table's other columns. A column name the first table already has gets the second table's name after it: `amount_vendors`.",
      "With `keep: \"full\"`, a `match_status` column: `both`, `left_only` or `right_only`.",
      "Rows in the first table's order, then the second table's for `\"full\"`.",
    ],
    messages: [
      {
        says: "N row(s) of … matched more than one row of …, adding M repeated row(s) …",
        means: "The second table has a key more than once, so those rows were repeated and totals would be overstated. Make it one row per key first, with `distinct` or `summarize`.",
      },
    ],
    mistakes: [
      "Keys of different kinds: a vendor ID kept as text in one table and a number in the other matches nothing; the message says which to convert.",
      "Joining on a name rather than an ID: \"Bluefin Office Supply\" and \"Bluefin Office Supply Ltd\" do not match.",
    ],
    seeAlso: ["append", "duplicates", "distinct"],
  },

  append: {
    group: "Prepare",
    app: "Data › Append tables…",
    overview: [
      "Puts tables one after another: January, then February, then March. Columns are matched by name, and a column one table lacks is blank in its rows.",
      "If a column holds numbers in one table and text in another, it becomes text in the result and the step warns you — it cannot be totalled until converted.",
    ],
    examples: [
      {
        id: "append-two",
        title: "Put two parts back together",
        text: "54 rows, not 55: the invoice with a blank status was in neither part. Splitting with `==` loses blanks; see [Values](/docs/script/guide/values#blanks).",
      },
    ],
    result: ["Every row of each table in turn, with every column any of them has."],
    messages: [{ says: "x holds numbers in a and text in b, so it is text in the result.", means: "Convert one side with `number()` or `text()` first." }],
    seeAlso: ["join", "load"],
  },

  summarize: {
    group: "Analyze",
    app: "Analyze › Summarize…",
    overview: [
      "Counts rows and totals amounts for each group — each vendor, each month, each approver. Without `by`, it gives one row for the whole table: the control total. This is ACL's CLASSIFY and Excel's pivot table with one row field.",
      "Groups come out in order of their values, so the same data always gives the same rows in the same order.",
    ],
    argNotes: {
      distinct: "Counts how many different values each group has: how many approvers signed a vendor's invoices.",
      percent: "Adds each group's share of the rows and of each total, in percent.",
    },
    examples: [
      { id: "summarize-vendor", title: "Count and total by vendor" },
      { id: "summarize-more", title: "Shares, the largest invoice, and approvers per vendor" },
      { id: "summarize-whole", title: "The whole table in one row", text: "Totals to agree to the ledger before testing." },
    ],
    result: [
      "The `by` columns, then `count`, then a column for each figure asked for: `sum_amount`, `avg_amount`, `min_…`, `max_…`, `distinct_…`.",
      "With `percent: true`, `pct_count` after the count and `pct_sum_…` after each total.",
      "One row per group, ordered by the group values; a blank group is its own row.",
    ],
    mistakes: ["Totalling a column of text: the message says so, and how to convert it if its values are numbers stored as text."],
    seeAlso: ["pivot", "stratify", "statistics"],
  },

  pivot: {
    group: "Analyze",
    app: "Analyze › Pivot…",
    overview: [
      "A cross-tab: one row per value of the `rows` columns, one column per value of `columns`, and the total of `sum` (or the count of rows) where they meet. Use it to see amounts by vendor and status, or by month and region, at a glance.",
      "A pivot makes at most 200 columns; a column with more values than that is refused rather than producing an unreadable table.",
    ],
    examples: [{ id: "pivot-status", title: "Amounts by vendor and status", text: "The blank status gets its own column, `(missing)`." }],
    result: ["The `rows` columns, one column per value of `columns` (in order), and `total`."],
    seeAlso: ["summarize"],
  },

  stratify: {
    group: "Analyze",
    app: "Analyze › Stratify…",
    overview: [
      "Counts and totals rows by value band — how many invoices, and how much money, fall below 1,000, between 1,000 and 5,000, and so on. It shows where a population's value sits, which is the first thing to know before sampling.",
      "Give the band limits with `bands`, or ask for equal bands with `intervals`. A band includes its lower limit; the last also includes its upper one. Values below the first limit or above the last are counted in an `under …` or `over …` band, and blanks in `missing`, so nothing is silently left out.",
    ],
    examples: [
      { id: "stratify-bands", title: "Bands you choose" },
      { id: "stratify-intervals", title: "Four equal bands" },
    ],
    result: ["`band`, `from`, `to`, `count`, `percent_of_count`, `sum_…` and `percent_of_sum`, one row per band, smallest first."],
    seeAlso: ["age", "sample", "statistics"],
  },

  age: {
    group: "Analyze",
    app: "Analyze › Age…",
    overview: [
      "Counts (and totals) items by how many days old they are on a date you give — the period end for an aged receivables or payables listing. The date is always written out, so a re-run next month gives the same answer as today.",
      "Buckets include their upper limit: with the default 30, 60, 90, 120 they are 0–30, 31–60, 61–90, 91–120 and over 120 days. Dates after the as-of date are counted as `future`, and blank dates as `missing`.",
      "With `by`, it gives one row per customer (or vendor), with a column per bucket — the standard aged listing.",
    ],
    examples: [
      { id: "age-receivables", title: "Aged receivables in total" },
      { id: "age-by-customer", title: "Aged receivables by customer" },
    ],
    result: [
      "Without `by`: `bucket`, `from_days`, `to_days`, `count`, `percent_of_count`, and with `sum` the total and its share.",
      "With `by`: the `by` columns, one column per bucket, `total` and `count`.",
    ],
    mistakes: ["Ageing a column that is not dates: if its dates loaded as text, the load step's messages say why."],
    seeAlso: ["stratify", "summarize", "/docs/script/recipes/aged-receivables"],
  },

  duplicates: {
    group: "Analyze",
    app: "Analyze › Find duplicates…",
    overview: [
      "Finds rows that match on the columns you name, and lists every row of each group together, with a group number — the duplicate-payment test.",
      "Exact matches miss the duplicates that matter most: an invoice typed twice as `INV-01016` and `INV 1016`. Name that column in `similar` and it is compared ignoring case, spaces, punctuation and leading zeros, and allowing `distance` typing mistakes (1 unless you say). Treat what it finds as candidates to look at, not proven duplicates.",
      "`different` turns the test round: rows that match on `by` but differ on these columns — the same amount on the same day to two different vendors.",
    ],
    argNotes: {
      distance: "0 means alike only after ignoring case, spaces, punctuation and leading zeros. Each step up allows one more added, dropped, changed or swapped character, for values at least four characters long. Above 3, unrelated values start to match.",
    },
    examples: [
      { id: "duplicates-exact", title: "Same vendor, same amount" },
      { id: "duplicates-similar", title: "An invoice number typed two ways", text: "Exact matching would not pair these two." },
      { id: "duplicates-different", title: "Same amount and date, different vendors" },
    ],
    result: [
      "`duplicate_group` (1, 2, …) and `group_size`, then every column of the table.",
      "Only rows that belong to a group, ordered by group and then by their original position.",
    ],
    seeAlso: ["distinct", "gaps", "/docs/script/recipes/duplicate-payments"],
  },

  gaps: {
    group: "Analyze",
    app: "Analyze › Find gaps…",
    overview: [
      "Lists the numbers missing from a sequence — cheque numbers, invoice numbers, journal numbers — as ranges.",
      "Works on whole numbers and on references with a prefix or suffix, such as `INV-00123`. References with different prefixes are checked as separate series, and missing ones are written the way the others are, zeros included. A value with no number in it stops the step and is named, rather than being skipped.",
      "With `by`, each value — each bank account, each branch — is checked on its own, so the end of one account's numbers and the start of the next is not reported as a gap.",
    ],
    examples: [
      {
        id: "gaps-invoices",
        title: "Missing invoice numbers",
        text: "The step also found a second series: the invoice typed as `INV 1016`, which a reviewer should look at.",
      },
      { id: "gaps-cheques", title: "Missing cheques, per account" },
    ],
    result: ["The `by` columns, `series` (for references with a prefix), `gap_from`, `gap_to` and `missing_count`, one row per gap."],
    messages: [{ says: "N series of … found (such as …); each is checked on its own.", means: "The references have more than one prefix. Check that each is meant to be its own sequence." }],
    seeAlso: ["duplicates", "/docs/script/recipes/missing-cheques"],
  },

  benford: {
    group: "Analyze",
    app: "Analyze › Benford analysis…",
    overview: [
      "Compares how often each leading digit appears with Benford's law, which describes most naturally occurring amounts: about 30% start with 1, under 5% with 9. Digits that appear far more or less often than expected can point to invented or split amounts.",
      "Negative amounts are tested by their size; amounts under 1 (under 10 for two digits) have no leading digit to test and are left out. A digit is marked `significant` when its z-statistic is above 1.96, the 5% level.",
      "Benford's law says little about small populations: below about 300 values, the step warns that differences are not reliable.",
    ],
    examples: [{ id: "benford-first", title: "First digits of invoice amounts", text: "55 invoices are far too few for a conclusion, and the step says so." }],
    result: ["`digit`, `count`, `actual` and `expected` shares, `difference`, `z_stat` and `significant`, one row per digit."],
    seeAlso: ["stratify", "statistics", "/docs/script/recipes/benford"],
  },

  statistics: {
    group: "Analyze",
    app: "Analyze › Statistics…",
    overview: [
      "Describes numeric columns: count, blanks, total, mean, smallest, largest, range, standard deviation, quartiles, and how many values are positive, negative and zero. A quick way to see a population before testing it — negative amounts in a payables file, a maximum far above the rest.",
      "With no columns named, it describes every numeric column except whole-number columns named like identifiers (`id`, `vendor_id`, `invoice_no`), whose total means nothing; the step says which it left out. Name one to include it.",
    ],
    examples: [{ id: "statistics-amount", title: "The invoice amounts" }],
    result: [
      "One row per column: `column`, `count`, `missing`, `sum`, `mean`, `min`, `max`, `range`, `std_dev`, `q1`, `median`, `q3`, `positive`, `negative`, `zero`.",
    ],
    seeAlso: ["summarize", "stratify"],
  },

  changes: {
    group: "Analyze",
    app: "Analyze › Changes over time…",
    overview: [
      "Follows a value through each history — each employee's salary, each vendor's monthly spend — and flags the changes your rules describe: a sharp drop, a spike, a return to normal straight after a jump.",
      "Each row gets the history's `previous` and `next` value, the `change` and `change_pct` from the previous one, the history's `typical` value (its median), and the `gap` in days since the previous entry. A rule is a condition using those, the watched value (written `value`), and any other column.",
      "With `per`, each history is first totalled by month, quarter or year, so two payments in one month count as that month's pay.",
    ],
    argNotes: {
      rules: "Write each as `name: condition`. Compare with `typical` rather than `previous` where a single odd month would otherwise flag the month after it too — the second example shows why.",
    },
    examples: [
      { id: "changes-salary", title: "Drops and spikes against each employee's typical salary" },
      {
        id: "changes-naive",
        title: "Comparing with the previous month instead",
        text: "E1005's salary returning to normal after the spike is flagged as a drop: against `previous`, recovering looks like falling.",
      },
    ],
    result: [
      "The table's columns, with the watched column under its own name; then `previous`, `next`, `change`, `change_pct`, `typical` and `gap`; with `keep: \"all\"` a true/false column per rule; then `rules_hit` and `reasons`.",
      "Flagged rows only (unless `keep: \"all\"`), most rules first, then the largest change.",
    ],
    seeAlso: ["summarize", "/docs/script/recipes/salary-changes"],
  },

  sample: {
    group: "Sample",
    app: "Analyze › Sample…",
    overview: [
      "Picks items to test. The `seed` is any whole number and is always written out: the same seed on the same data picks the same items, so a reviewer gets your sample, not a new one.",
      "`\"random\"` gives every row the same chance. `\"systematic\"` takes every k-th row from a random start. `\"monetary\"` gives every unit of money the same chance, so large items are more likely to be picked and any item at least the sampling interval is certain to be; zero, negative and blank amounts cannot be picked and the step says how many there were, to test separately.",
      "Instead of a size, give what the test must show and the size is worked out: `confidence` with `tolerable_rate` (and `expected_rate`) for a test of controls, from the exact binomial; `confidence` with `tolerable` (and `expected`) amounts for monetary sampling, from the AICPA formula. The step says the size and what it rests on.",
      "With `by`, the sample is shared among strata — each status, each region — and drawn within each.",
    ],
    argNotes: {
      size: "Leave it out to have it worked out from `confidence` and the tolerable figures.",
      seed: "Write any number and keep it. Changing it picks a different sample.",
    },
    examples: [
      { id: "sample-random", title: "Ten invoices at random" },
      { id: "sample-monetary", title: "Monetary unit sample" },
      { id: "sample-size", title: "Size worked out for a test of controls", text: "95% confidence that the deviation rate is under 10%, expecting none, needs 29 items." },
      { id: "sample-strata", title: "Shared among statuses" },
    ],
    result: [
      "`sample_row` (the item's position in the table, from 1), for monetary sampling `hits` (how many selection points fell in it), then every column.",
      "The picked rows in their original order.",
    ],
    messages: [
      { says: "Sample size N from …", means: "How the size was worked out, and how many deviations the result can allow." },
      { says: "Population: … Sampling interval …", means: "The interval to give `evaluate` once the items are tested, written so you can copy it into the script." },
      { says: "Not in the population, so never picked: …", means: "Zero, negative or blank amounts that monetary sampling cannot reach. Test them another way." },
    ],
    seeAlso: ["evaluate", "stratify", "/docs/script/recipes/sample-and-evaluate"],
  },

  evaluate: {
    group: "Sample",
    app: "Analyze › Evaluate sample…",
    overview: [
      "Says what the tested sample shows about the whole population.",
      "**For a test of controls**, give a condition true for each item that failed. The result is the sample's deviation rate and its upper limit at your confidence (exact binomial): the most the population's rate could be.",
      "**For monetary unit sampling**, give the recorded and the audited amount of each item and the interval the sample was drawn with. The result is the Stringer bound: known and projected misstatement, basic precision, the incremental allowance, and the upper misstatement limit, for overstatement and understatement separately.",
      "Every item must be tested first: a blank result or audited amount stops the step and says how many are missing.",
    ],
    examples: [
      { id: "evaluate-controls", title: "Deviation rate of a test of controls" },
      { id: "evaluate-monetary", title: "Misstatement from a monetary sample" },
    ],
    result: [
      "Controls: `items`, `deviations`, `sample_rate_pct`, `upper_limit_pct`, `confidence_pct`.",
      "Monetary: one row per `measure`, with `overstatement` and `understatement`.",
    ],
    seeAlso: ["sample", "/docs/script/recipes/sample-and-evaluate"],
  },

  export: {
    group: "Data",
    app: "Data › Export…",
    overview: [
      "Writes a table to a file: `export.csv`, `export.excel`, `export.parquet`, or plain `export`, which takes the kind from the file name. It makes no new table, so it has no `let`.",
      "Write results to the `outputs` folder. Source files cannot be overwritten, and an export that would replace an earlier one says so in the app before you apply it.",
      "Excel keeps types: dates are dates and amounts are numbers. Whole numbers longer than 15 digits, which Excel cannot hold exactly, are written as text so no digits are lost.",
    ],
    examples: [
      { id: "export-csv", title: "Large invoices to CSV", text: "The table shown is the one written." },
      { id: "export-excel", title: "A summary to Excel" },
    ],
    result: ["A file at the path given. In a run for evidence, the file's fingerprint is part of the record."],
    seeAlso: ["load", "select"],
  },
};
