// Copy the VeraScript catalog and function list into the docs.
//
// The desktop app keeps both as JSON snapshots that its own check verifies
// against the Rust source (VeraTracerDesktop/scripts/check-form-roundtrip.mjs),
// so the docs take them from there rather than from Rust, which the site's
// build does not have.
//
//   node scripts/sync-verascript.mjs          copy them in
//   node scripts/sync-verascript.mjs --check  fail if the docs' copies are stale
//
// The desktop repo is looked for beside this one; set VERA_DESKTOP to override.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const desktop = resolve(process.env.VERA_DESKTOP ?? join(root, "..", "VeraTracerDesktop"));
const files = [
  ["app/_data/verascript-catalog.json", "src/content/script/catalog.json"],
  ["app/_data/verascript-functions.json", "src/content/script/functions.json"],
];
const check = process.argv.includes("--check");

let stale = 0;
for (const [from, to] of files) {
  const source = join(desktop, from);
  if (!existsSync(source)) {
    console.error(`${source} not found. Set VERA_DESKTOP to the VeraTracerDesktop folder.`);
    process.exit(2);
  }
  const fresh = readFileSync(source, "utf8");
  const target = join(root, to);
  const current = existsSync(target) ? readFileSync(target, "utf8") : "";
  if (fresh === current) continue;
  if (check) {
    console.error(`${to} is stale: run node scripts/sync-verascript.mjs`);
    stale += 1;
  } else {
    writeFileSync(target, fresh);
    console.log(`updated ${to}`);
  }
}
if (stale) process.exit(1);
if (check) console.log("VeraScript catalog is current");
