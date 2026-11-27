---
version: 1
slug: "src-app-docs"
primary_target: "src/app/docs"
related_targets: []
---

# Docs surface (/docs)

Mode: Read. Extension inside the site's established world (IBM Plex Sans/Mono, white ground, navy text, one solid blue #286CFF, no gradients).

Audience: auditors and finance analysts who do not program, learning VeraScript and the app, and looking things up mid-task.
Job: find an operation or function in seconds; understand it in plain words; copy an example that is known to run.
Phase 1 scope: Script area (overview, first script, language guide, 23 operation pages, 26 function pages, operators, recipes), search, area switch (Script | Visual; the second area was called App until it was renamed after phase 2), redirects from the old pages. App area keeps the existing tour and shortcuts until phase 2. Course hidden until it exists.

Phase 2 scope: Visual area (URLs stay under /docs/app). Overview, first analysis, tour of the window, Script mode, settings and commands, shortcuts, projects, importing data, applying a tool, steps, the result table, guided tests, evidence and Verify, packages and new data, hosted runs (restyled), and one generated page per tool (23). Screenshots are taken from the desktop app's interface by `npm run docs:screenshots` (scripts/app-shots.mjs), with numbered navy labels drawn by the page beside what they mark. Real-app shots (native menu bar, data preview, live tool preview, a sealed evidence run, the workpaper report) wait on macOS screen-recording permission; pages read correctly without them.

## Direction contract

THESIS: The reference is the language's own catalog made readable: every page is generated from the same data the app uses, and every example shown has been run. Refuses the template docs site of icon cards and marketing tone.
OWN-WORLD: White page, navy type, Plex Sans for prose and Plex Mono for every name the reader types; blue only for links, the active nav item and code verbs; hairline #e3eaf3 rules instead of cards; code blocks on #f6f9fd with real highlighted VeraScript and a copy button; result tables in tabular mono.
STORY: The reader searches or browses, lands on one operation, reads one sentence of what it does, sees the exact shape to type, the parameters in plain words, an example with its real output, and where the same tool is in the app.
FIRST VIEWPORT: Header with logo, area switch (Script / App) and a search field showing Cmd K; left tree with a filter box; centre column (max ~72ch) with breadcrumbs, mono title, one-sentence lede and the declaration block; right rail "On this page" from 1280px.
FORM: Reference anatomy (declaration, parameters, examples with output, results, messages, mistakes, see also), position 1 of 1 (extension; no concept roll), seed key: extension-no-seed.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
