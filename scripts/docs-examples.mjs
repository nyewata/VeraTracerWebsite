// Run every VeraScript example in the documentation and record what it gives.
//
//   node scripts/docs-examples.mjs           run them all, write src/content/script/results.json
//   node scripts/docs-examples.mjs --check   run them all, fail if results.json would change
//
// Needs the VeraTracer engine's command-line runner (`vera`), built from the
// VeraCoreEngine repo: set VERA_BIN to it, or it is looked for in the shared
// build folder. Vercel does not run this; results.json is committed, and this
// is what keeps it true.
//
// Fails when an example stops parsing or running, when a `fails` example
// stops failing with the expected message, or when a function example no
// longer gives what its page says.

import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const { examples, PRELUDE } = await import(join(root, "src/content/script/examples.ts"));
const { functionDocs } = await import(join(root, "src/content/script/functions-doc.ts"));
const { SAMPLE_ROW } = await import(join(root, "src/content/script/types.ts"));
const { recipes, recipeExample, recipeExampleId } = await import(join(root, "src/content/script/recipes.ts"));

const { operationDocs } = await import(join(root, "src/content/script/operations.ts"));
const catalog = JSON.parse(readFileSync(join(root, "src/content/script/catalog.json"), "utf8"));
const functionList = JSON.parse(readFileSync(join(root, "src/content/script/functions.json"), "utf8"));

// Coverage: the docs and the language must name the same things.
const coverage = [];
for (const v of catalog) {
  const doc = operationDocs[v.verb];
  if (!doc) {
    coverage.push(`operation ${v.verb} has no page: add it to src/content/script/operations.ts`);
    continue;
  }
  for (const name of Object.keys(doc.argNotes ?? {})) {
    if (!v.args.some((arg) => arg.name === name)) coverage.push(`operations.ts: ${v.verb} has a note on "${name}", which it does not take`);
  }
  for (const example of doc.examples) if (!examples[example.id]) coverage.push(`operations.ts: ${v.verb} shows example ${example.id}, which is not in examples.ts`);
}
for (const verb of Object.keys(operationDocs)) if (!catalog.some((v) => v.verb === verb)) coverage.push(`operations.ts documents ${verb}, which VeraScript no longer has`);
for (const f of functionList) if (!functionDocs[f.name]) coverage.push(`function ${f.name} has no page: add it to src/content/script/functions-doc.ts`);
for (const name of Object.keys(functionDocs)) if (!functionList.some((f) => f.name === name)) coverage.push(`functions-doc.ts documents ${name}, which VeraScript no longer has`);

const VERA = process.env.VERA_BIN ?? join(homedir(), "Library/Caches/vera-target/debug/vera");
if (!existsSync(VERA)) {
  console.error(`The engine's runner was not found at ${VERA}. Build VeraCoreEngine (cargo build --bin vera) or set VERA_BIN.`);
  process.exit(2);
}

const work = mkdtempSync(join(tmpdir(), "vera-docs-"));
cpSync(join(root, "public/docs/sample-project/data"), join(work, "data"), { recursive: true });
writeFileSync(
  join(work, "data/row.csv"),
  `${Object.keys(SAMPLE_ROW).join(",")}\n${Object.values(SAMPLE_ROW).map((value) => (/[,\s"]/.test(value) ? `"${value}"` : value)).join(",")}\n`,
);

/** Run a script; the checkpoints, or the error message. */
function run(source) {
  const file = join(work, "example.verascript");
  writeFileSync(file, `${source}\n`);
  try {
    const out = execFileSync(VERA, ["run", file], { cwd: work, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    return { ok: true, steps: JSON.parse(out) };
  } catch (error) {
    const text = `${error.stdout ?? ""}${error.stderr ?? ""}`.trim();
    // Paths read as the reader's own project would show them.
    const plain = text.replaceAll(`${work}/`, "").replaceAll(work, ".");
    return { ok: false, error: plain.replace(/^error at line \d+: /, "").replace(/ \[[a-z]+\]$/, "") };
  }
}

const results = {};
const problems = [...coverage];

function record(id, def, prelude) {
  const lines = [...(prelude ? PRELUDE : []), ...def.code.split("\n")];
  const outcome = run(lines.join("\n"));
  if (def.fails !== undefined) {
    if (outcome.ok) problems.push(`${id}: was meant to fail but ran`);
    else if (!outcome.error.includes(def.fails)) problems.push(`${id}: failed with "${outcome.error}", not containing "${def.fails}"`);
    results[id] = { ok: false, error: outcome.ok ? "" : outcome.error };
    return;
  }
  if (!outcome.ok) {
    problems.push(`${id}: ${outcome.error}`);
    results[id] = { ok: false, error: outcome.error };
    return;
  }
  const wanted = def.show ? (prelude ? PRELUDE.length : 0) + def.show : null;
  const step = wanted ? outcome.steps.find((each) => each.line === wanted) : outcome.steps.at(-1);
  if (!step) {
    problems.push(`${id}: no step on line ${def.show}`);
    return;
  }
  const pick = def.columns ? def.columns.map((name) => step.columns.indexOf(name)) : step.columns.map((_, at) => at);
  if (pick.includes(-1)) problems.push(`${id}: the result has no column ${def.columns[pick.indexOf(-1)]} (it has ${step.columns.join(", ")})`);
  const limit = def.rows ?? 8;
  results[id] = {
    ok: true,
    raw: step.raw,
    columns: pick.map((at) => step.columns[at]),
    rows: step.data.slice(0, limit).map((row) => pick.map((at) => row[at] ?? "")),
    total: step.rows,
    // What the step said beyond its routine log line.
    notes: step.console.slice(1).map(([, text, level]) => ({ warn: level !== "ok", text })),
  };
}

for (const [id, def] of Object.entries(examples)) record(id, def, def.prelude !== false);
for (const recipe of recipes) {
  recipe.steps.forEach((_, at) => {
    const example = recipeExample(recipe, at);
    if (example) record(recipeExampleId(recipe.slug, at), example, true);
  });
}

// Function examples: each expression is computed on the one-row table `row`
// and must give what the page says.
const exprs = Object.entries(functionDocs).flatMap(([name, doc]) => doc.examples.map((example, at) => ({ key: `${name}#${at}`, ...example })));
const calc = run(['let row = load.csv("data/row.csv")', `let out = compute(row, ${exprs.map((e, at) => `c${at}: ${e.expr}`).join(", ")})`].join("\n"));
if (!calc.ok) {
  // Find the culprit one at a time, so the message names it.
  for (const e of exprs) {
    const single = run(['let row = load.csv("data/row.csv")', `let out = compute(row, c: ${e.expr})`].join("\n"));
    if (!single.ok) problems.push(`function ${e.key}: ${e.expr} fails: ${single.error}`);
  }
} else {
  const step = calc.steps.at(-1);
  exprs.forEach((e, at) => {
    const value = step.data[0][step.columns.indexOf(`c${at}`)];
    results[`fn:${e.key}`] = { ok: true, raw: e.expr, columns: [], rows: [[value]], total: 1, notes: [] };
    if (value !== e.gives) problems.push(`function ${e.key}: ${e.expr} gives ${JSON.stringify(value)}, the page says ${JSON.stringify(e.gives)}`);
  });
  for (const doc of Object.values(functionDocs)) if (doc.inUse) record(doc.inUse.id, examples[doc.inUse.id] ?? { code: "" }, true);
}

rmSync(work, { recursive: true, force: true });

const target = join(root, "src/content/script/results.json");
const text = `${JSON.stringify(results, null, 1)}\n`;
if (process.argv.includes("--check")) {
  if (!existsSync(target) || readFileSync(target, "utf8") !== text) problems.push("results.json is out of date: run node scripts/docs-examples.mjs");
} else {
  writeFileSync(target, text);
}
const count = Object.keys(results).length;
if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join("\n"));
  console.error(`${problems.length} problem(s) in ${count} examples`);
  process.exit(1);
}
console.log(`${count} examples ran and match the docs`);
