// The Visual guide's screenshots: how to set up each one, what to crop to, and
// which elements its numbered labels point at. Taken by
// scripts/docs-screenshots.mjs; used in pages as <AppShot id="…" />.
//
// `run(app)` sets the window up and returns { clip, markers, fields }:
//   clip     a selector, a list of selectors, or { selectors, pad }; none = whole window
//   markers  selectors (or { target, at, dx, dy }) in label order, 1, 2, 3…
//   fields   a selector whose form fields are labelled after the markers, and
//            recorded with the argument each one sets

import { readFileSync } from "node:fs";

const catalog = JSON.parse(readFileSync(new URL("../src/content/script/catalog.json", import.meta.url), "utf8"));

/** Which menu each tool is in, as the desktop app's menu bar has them. */
const TOOL_MENU = {
  load: "Data", join: "Data", append: "Data", export: "Data",
  filter: "Prepare", compute: "Prepare", sort: "Prepare", select: "Prepare", rename: "Prepare", drop: "Prepare", distinct: "Prepare", top: "Prepare",
  summarize: "Analyze", pivot: "Analyze", stratify: "Analyze", age: "Analyze", duplicates: "Analyze", gaps: "Analyze", benford: "Analyze",
  statistics: "Analyze", changes: "Analyze", sample: "Analyze", evaluate: "Analyze",
};

/** The guided test each tool's form is shown on: one whose data suits it. */
const TOOL_ON = { age: "Aged receivables", gaps: "Missing check numbers" };

const label = (verb) => `${catalog.find((entry) => entry.verb === verb).label}…`;

/** Open a tool's form from its menu, on a guided test's result. */
async function openTool(app, verb, test = "Duplicate payments", step = 0) {
  await app.sampleProject();
  await app.guided(test);
  // Read the loaded data, as a new analysis would.
  await app.page.locator(".steps-pane li").nth(step).click();
  await app.menu(TOOL_MENU[verb], label(verb));
  await app.page.locator(".tool-panel").waitFor();
}

/** Choose an option in the select that follows a field's label text. */
async function choose(page, scope, ariaLabel, value) {
  await page.locator(scope).getByLabel(ariaLabel, { exact: true }).first().selectOption({ label: value });
}

/** Tall enough that no form scrolls. */
const FORM_WINDOW = { width: 1280, height: 1600 };

const toolShots = Object.keys(TOOL_MENU).map((verb) => ({
  id: `tool-${verb}`,
  viewport: FORM_WINDOW,
  async run(app) {
    await openTool(app, verb, TOOL_ON[verb]);
    await app.wholeForm();
    return { clip: [".tool-head", ".tool-foot"], fields: ".tool-panel" };
  },
}));

export const SHOTS = [
  // ── The window ─────────────────────────────────────────────────────────
  {
    id: "window",
    async run(app) {
      await app.sampleProject();
      await app.guided("Duplicate payments");
      return {
        markers: [
          { target: ".menu-bar-title >> nth=-1", at: "right" },
          { target: ".places", at: "top", dx: 150, dy: 6, side: "center" },
          { target: ".steps-pane", at: "top", dx: 150, dy: 6, side: "center" },
          { target: ".analysis-head-button", at: "right" },
          { target: ".analysis-next button:has-text('Export')", at: "right" },
          { target: ".result-grid", at: "center" },
          { target: ".mode-switch", at: "right" },
          { target: ".analysis-foot", at: "center" },
        ],
      };
    },
  },
  {
    id: "tour-project",
    async run(app) {
      await app.sampleProject();
      await app.guided("Duplicate payments");
      return { clip: ".places", markers: [".places h3 >> nth=0", ".places h3 >> nth=1", ".places h3 >> nth=2", ".places h3 >> nth=3"].map((target) => ({ target, at: "left" })) };
    },
  },
  {
    id: "tour-steps",
    async run(app) {
      await app.sampleProject();
      await app.guided("Duplicate payments");
      return { clip: ".steps-pane" };
    },
  },
  {
    id: "tour-foot",
    async run(app) {
      await app.sampleProject();
      await app.guided("Duplicate payments");
      await app.page.locator(".analysis-screen").getByRole("columnheader", { name: /invoice_id/ }).first().click();
      return { clip: { selectors: [".analysis-foot-stats"], pad: 8 } };
    },
  },

  // ── Projects ───────────────────────────────────────────────────────────
  {
    id: "welcome",
    async run(app) {
      const { page } = app;
      await page.goto(process.env.VERA_APP_URL ?? "http://localhost:3000");
      await page.evaluate(() => localStorage.clear());
      await page.reload();
      await app.settle();
      // The browser preview cannot open folders; the desktop app can. Show
      // the start screen as the desktop app draws it.
      await page.evaluate(() => {
        document.querySelectorAll(".welcome button[disabled]").forEach((button) => button.removeAttribute("disabled"));
        document.querySelectorAll(".welcome small").forEach((small) => {
          if (small.textContent.includes("browser preview")) small.textContent = "A read-only tour of the editor and checkpoints";
        });
      });
      return { clip: { selectors: [".welcome-inner"], pad: 8 } };
    },
  },
  {
    id: "file-menu",
    async run(app) {
      await app.sampleProject();
      await app.menu("File");
      return { clip: { selectors: [".menu-bar-menu >> nth=0", ".menu-bar-list"], pad: 0 } };
    },
  },
  {
    id: "sample-project-home",
    async run(app) {
      await app.sampleProject();
      return { clip: { selectors: [".analysis-home h2 >> nth=0", ".guided-tests"], pad: 16 } };
    },
  },
  {
    id: "project-start",
    viewport: FORM_WINDOW,
    async run(app) {
      await app.sampleProject();
      return { clip: { selectors: [".analysis-home h2 >> nth=1", ".analysis-home .analysis-files >> nth=1", ".analysis-home-actions"], pad: 16 } };
    },
  },

  {
    id: "load-csv",
    viewport: FORM_WINDOW,
    async run(app) {
      const { page } = app;
      await openTool(app, "load");
      const file = page.locator(".tool-panel [data-arg=path] select");
      await file.selectOption({ label: "data/ap_invoices.csv" });
      await app.wholeForm();
      return { clip: [".tool-head", ".tool-foot"], fields: ".tool-panel" };
    },
  },

  // ── Tools ──────────────────────────────────────────────────────────────
  {
    id: "prepare-menu",
    async run(app) {
      await app.sampleProject();
      await app.guided("Duplicate payments");
      await app.menu("Prepare");
      return { clip: { selectors: [".menu-bar-menu >> nth=4", ".menu-bar-list"], pad: 0 } };
    },
  },
  {
    id: "filter-filled",
    viewport: FORM_WINDOW,
    async run(app) {
      const { page } = app;
      // From the second load (vendors), so the form offers Rows from; then the invoices.
      await openTool(app, "filter", "Top vendors", 1);
      const rowsFrom = page.locator(".tool-panel [data-arg=input] select");
      const invoices = await rowsFrom.locator("option", { hasText: /^invoices/ }).first().getAttribute("value");
      await rowsFrom.selectOption(invoices);
      await choose(page, ".tool-panel", "Column", "amount");
      await choose(page, ".tool-panel", "Comparison", "is greater than");
      await page.locator(".tool-panel").getByLabel("Value", { exact: true }).fill("4900");
      await page.locator(".tool-panel input").last().fill("large_invoices");
      await page.locator(".tool-panel").getByRole("button", { name: "Show script" }).click();
      await app.wholeForm();
      return {
        clip: [".tool-head", ".tool-foot"],
        markers: [
          { target: ".tool-head", at: "top" },
          { target: ".tool-panel [data-arg=input]", at: "top" },
          { target: ".tool-panel fieldset[data-arg]", at: "top" },
          { target: ".tool-output", at: "top" },
          { target: ".tool-panel pre, .tool-panel code", at: "left" },
          { target: ".tool-foot button >> text=Apply", at: "right" },
        ],
      };
    },
  },
  {
    id: "column-menu",
    async run(app) {
      const { page } = app;
      await app.sampleProject();
      await app.guided("Duplicate payments");
      await page.getByRole("button", { name: "Actions for amount" }).dispatchEvent("click");
      await page.locator(".context-menu").waitFor();
      return { clip: { selectors: [".context-menu"], pad: 0 } };
    },
  },
  {
    id: "value-menu",
    async run(app) {
      const { page } = app;
      await app.sampleProject();
      await app.guided("Duplicate payments");
      await page.locator(".analysis-screen").getByRole("gridcell", { name: "V005" }).first().click({ button: "right" });
      await page.locator(".context-menu").waitFor();
      return { clip: { selectors: [".context-menu"], pad: 0 } };
    },
  },

  // ── Steps ──────────────────────────────────────────────────────────────
  {
    id: "edit-step",
    viewport: FORM_WINDOW,
    async run(app) {
      const { page } = app;
      await app.sampleProject();
      await app.guided("Duplicate payments");
      await page.locator(".analysis-head-button", { hasText: "Edit step" }).click();
      await page.locator(".tool-panel").waitFor();
      await app.wholeForm();
      return { clip: [".tool-head", ".tool-foot"], fields: ".tool-panel" };
    },
  },

  // ── Results ────────────────────────────────────────────────────────────
  {
    id: "find-in-table",
    async run(app) {
      const { page } = app;
      await app.sampleProject();
      await app.guided("Duplicate payments");
      await app.menu("Edit", "Find in Table…");
      await page.locator(".grid-finder input").fill("V039");
      await page.keyboard.press("Enter");
      return { clip: { selectors: [".grid-finder", ".result-grid [role=row] >> nth=0", ".result-grid [role=row] >> nth=6"], pad: 0 } };
    },
  },
  {
    id: "grouped-result",
    async run(app) {
      const { page } = app;
      await app.sampleProject();
      await app.guided("Top vendors");
      // The summary step: a grouped result, drawn as a chart above its table.
      await page.locator(".steps-pane li").nth(2).click();
      await app.settle();
      return { clip: { selectors: [".analysis-head", ".result-chart, .analysis-chart", ".result-grid [role=row] >> nth=6"] } };
    },
  },
  {
    id: "group-menu",
    async run(app) {
      const { page } = app;
      await app.sampleProject();
      await app.guided("Top vendors");
      await page.locator(".steps-pane li").nth(2).click();
      await page.locator(".result-grid").getByText("V007", { exact: true }).first().click({ button: "right" });
      await page.locator(".context-menu").waitFor();
      return { clip: { selectors: [".context-menu"], pad: 0 } };
    },
  },

  // ── Script mode ────────────────────────────────────────────────────────
  {
    id: "script-mode",
    async run(app) {
      const { page } = app;
      await app.sampleProject();
      await app.guided("Duplicate payments");
      await page.locator(".mode-switch").getByText("Script", { exact: true }).click();
      await page.locator(".cm-editor").waitFor();
      // Saved preview results carry no timings; the desktop app shows the real duration here.
      await page.evaluate(() => {
        for (const element of document.querySelectorAll(".inspector *")) {
          if (element.children.length === 0 && element.textContent.trim() === "duration") element.parentElement.style.visibility = "hidden";
        }
      });
      return {
        markers: [
          { target: ".cm-gutters", at: "top", dx: 16, side: "center" },
          { target: ".cm-content", at: "top", dx: 400, side: "center" },
          { target: ".editor-floating-actions", at: "left" },
          { target: ".inspector", at: "top", dx: 150, dy: 6, side: "center" },
          { target: "section.bottompanel >> text=Problems", at: "right", dx: 10 },
        ],
      };
    },
  },

  // ── Evidence and packages ──────────────────────────────────────────────
  {
    id: "proof-pane",
    async run(app) {
      const { page } = app;
      await app.sampleProject();
      await app.guided("Duplicate payments");
      await page.locator(".proof-chip").click();
      await page.locator(".proof-pane").waitFor();
      // As the desktop app shows it before the first evidence run: the
      // actions that need a record wait for one; the others are ready.
      await page.evaluate(() => {
        const hints = {
          "Run for Evidence": "Run everything and seal the exact data, steps and results.",
          "Verify a record file…": "Check any evidence record, from this project or another.",
          "Run with New Data…": "The same steps on another period's file; its columns are checked first.",
          "Save as Package…": "This analysis in one file: a template, or an archive with its data.",
        };
        for (const button of document.querySelectorAll(".proof-actions button")) {
          const name = button.querySelector("strong")?.textContent ?? "";
          const hint = button.querySelector("span");
          if (hints[name]) {
            hint.textContent = hints[name];
            button.removeAttribute("disabled");
            button.removeAttribute("title");
          } else if (hint) {
            hint.textContent = "Needs an evidence record first";
          }
        }
      });
      return { clip: { selectors: [".proof-pane header, .proof-pane > :first-child", ".proof-actions"], pad: 0 } };
    },
  },
  {
    id: "package-panel",
    viewport: FORM_WINDOW,
    async run(app) {
      const { page } = app;
      await app.sampleProject();
      await app.guided("Duplicate payments");
      await app.menu("File", "Save as Package…");
      await page.locator(".tool-panel").waitFor();
      await app.wholeForm();
      return { clip: [".tool-head", ".tool-foot"] };
    },
  },
  {
    id: "new-data-panel",
    viewport: FORM_WINDOW,
    async run(app) {
      const { page } = app;
      await app.sampleProject();
      await app.guided("Duplicate payments");
      await app.menu("Run", "Run with New Data…");
      await page.locator(".tool-panel").waitFor();
      await app.wholeForm();
      return { clip: [".tool-head", ".tool-foot"] };
    },
  },

  // ── Settings and help ──────────────────────────────────────────────────
  {
    id: "settings",
    async run(app) {
      const { page } = app;
      await app.sampleProject();
      await page.locator(".activitybar [aria-label=Settings]").click();
      await page.locator(".settings-modal").waitFor();
      // As the desktop app words it, where a folder can be chosen.
      await page.evaluate(() => {
        for (const element of document.querySelectorAll(".settings-modal *")) {
          if (element.children.length === 0 && element.textContent.startsWith("Choosing a folder needs the desktop app")) {
            element.textContent = "Relative load and export paths resolve against this folder.";
          }
        }
        document.querySelectorAll(".settings-modal button[disabled]").forEach((button) => button.removeAttribute("disabled"));
      });
      return { clip: ".settings-modal" };
    },
  },
  {
    id: "command-palette",
    async run(app) {
      const { page } = app;
      await app.sampleProject();
      await app.guided("Duplicate payments");
      await app.menu("View", "Command Palette…");
      await page.locator(".palette-input").fill("run");
      return { clip: ".palette" };
    },
  },

  ...toolShots,
];
