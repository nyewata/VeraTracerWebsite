// Takes the Visual guide's screenshots from VeraTracer Desktop's interface.
//
// The desktop app's interface runs in a browser for UI work (`npm run dev` in
// VeraTracerDesktop, port 3000), showing the engine's saved results for the
// sample project's guided tests. This script opens it in Chrome at a fixed
// size, sets up each shot (scripts/app-shots.mjs), crops it to the part of the
// window the page is about, and writes:
//
//   public/docs/app/shots/<id>.<hash>.webp   the image, at 2× for sharp
//                                     screens; the hash of its contents is in
//                                     the name, so a retaken shot gets a new
//                                     URL and no cache shows the old one
//   src/content/app/shots.json        each image's size, and where its
//                                     numbered labels go (as % of the image)
//
// The labels are found from the elements they point at, so they move with the
// interface when the shots are retaken.
//
//   npm run docs:screenshots                 all shots
//   npm run docs:screenshots -- tour steps   only shots whose id contains a word
//
// VERA_APP_URL overrides http://localhost:3000. Uses the installed Google Chrome.

import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import sharp from "sharp";
import { SHOTS } from "./app-shots.mjs";

const APP = process.env.VERA_APP_URL ?? "http://localhost:3000";
const VIEWPORT = { width: 1280, height: 800 };
const SCALE = 2;
const out = fileURLToPath(new URL("../public/docs/app/shots/", import.meta.url));
const manifestPath = fileURLToPath(new URL("../src/content/app/shots.json", import.meta.url));
mkdirSync(out, { recursive: true });
mkdirSync(new URL("../src/content/app/", import.meta.url), { recursive: true });

// Still images: no motion, no caret, no notices unless a shot asks for them.
const STILL = `
  *, *::before, *::after { transition: none !important; animation: none !important; caret-color: transparent !important; }
  body:not(.shot-notices) .notices { display: none !important; }
  nextjs-portal { display: none !important; }
  /* A form shown whole: its fields, then its buttons, with no scrolling. */
  body.shot-form .tool-body { flex: 0 0 auto !important; overflow: visible !important; }
  body.shot-form .analysis-foot { visibility: hidden !important; }
  /* The browser preview cannot work out a result; the desktop app shows one here. */
  .shot-hidden { display: none !important; }
`;

/** Helpers each shot uses to set up the window. */
function helpers(page) {
  const app = {
    page,
    /** A fresh window on the sample project's start page, as File › New Sample Project leaves it. */
    async sampleProject() {
      await page.goto(APP);
      await page.evaluate(() => localStorage.clear());
      await page.goto(APP);
      await page.addStyleTag({ content: STILL });
      await page.getByText("Explore the sample workspace").click();
      await app.menu("File", "New Sample Project…");
      await page.locator(".analysis-home").waitFor();
      await app.settle();
    },
    /** Choose a menu item from the menu bar. */
    async menu(title, item) {
      await page.locator(".menu-bar-title", { hasText: title }).first().click();
      if (item) await page.getByRole("menuitem", { name: item, exact: true }).click();
    },
    /** Open a guided test from the start page: its analysis, at its finding. */
    async guided(title) {
      await page.locator(".analysis-home").getByRole("button", { name: title }).first().click();
      await page.locator(".analysis-screen").waitFor();
      await app.settle();
    },
    /** Show a tool's form whole rather than scrolled. */
    async wholeForm() {
      await page.evaluate(() => document.body.classList.add("shot-form"));
    },
    /** Let layout and fonts finish; hide what only the browser preview says; drop focus rings. */
    async settle() {
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => {
        for (const line of document.querySelectorAll(".tool-preview-line")) {
          if (line.textContent.includes("runs in the desktop app")) line.closest(".tool-preview")?.classList.add("shot-hidden");
        }
        if (!document.activeElement?.closest("[data-shot-keep-focus]")) document.activeElement?.blur?.();
      });
      await page.waitForTimeout(250);
    },
  };
  return app;
}

/** The box around every element a shot shows, padded and kept inside the window. */
async function clipOf(page, clip) {
  const VIEWPORT = page.viewportSize();
  if (!clip) return { x: 0, y: 0, ...VIEWPORT };
  const { selectors, pad = 0 } = typeof clip === "string" ? { selectors: [clip] } : Array.isArray(clip) ? { selectors: clip } : clip;
  const boxes = [];
  for (const selector of selectors) {
    const box = await locate(page, selector).boundingBox();
    if (!box) throw new Error(`nothing to crop to: ${selector}`);
    boxes.push(box);
  }
  const x = Math.max(0, Math.min(...boxes.map((b) => b.x)) - pad);
  const y = Math.max(0, Math.min(...boxes.map((b) => b.y)) - pad);
  const wantRight = Math.max(...boxes.map((b) => b.x + b.width));
  const wantBottom = Math.max(...boxes.map((b) => b.y + b.height));
  // A crop cut off at the window's bottom would hide part of what the page
  // explains (a form's last fields and buttons). Wider than the window is
  // fine: a wide table scrolls sideways in the app too.
  if (wantBottom > VIEWPORT.height + 1) {
    throw new Error(`the crop runs below the window (to ${Math.round(wantBottom)}px); give this shot a taller viewport`);
  }
  const right = Math.min(VIEWPORT.width, wantRight + pad);
  const bottom = Math.min(VIEWPORT.height, wantBottom + pad);
  return { x: Math.round(x), y: Math.round(y), width: Math.round(right - x), height: Math.round(bottom - y) };
}

/** A selector, or `text=` for an element by its text. */
function locate(page, selector) {
  return typeof selector === "function" ? selector(page) : page.locator(selector).first();
}

/**
 * Where each label goes, as % of the cropped image, and on which side of that
 * point the page draws it: "left" puts the label's right edge just left of the
 * point, "right" its left edge just right of it, "center" over it. So a label
 * beside a heading never covers its first letter, at any size the page shows.
 */
async function markersOf(page, markers = [], clip) {
  const placed = [];
  for (const [index, marker] of markers.entries()) {
    const spec = typeof marker === "string" || typeof marker === "function" ? { target: marker } : marker;
    const { target, at = "left", dx = 0, dy = 0 } = spec;
    const box = await locate(page, target).boundingBox();
    if (!box) throw new Error(`nothing to label: ${target}`);
    const side = spec.side ?? (at === "right" ? "right" : at === "center" ? "center" : "left");
    const x = (at === "right" ? box.x + box.width : at === "center" ? box.x + box.width / 2 : box.x) + dx;
    const y = (at === "top" ? box.y + 11 : box.y + box.height / 2) + dy;
    placed.push({
      n: index + 1,
      x: +(((x - clip.x) / clip.width) * 100).toFixed(2),
      y: +(((y - clip.y) / clip.height) * 100).toFixed(2),
      side,
    });
  }
  return placed;
}

/** Visible form fields under `selector`, in order, with their argument and label. */
async function fieldsOf(page, selector) {
  const found = await page.locator(`${selector} [data-arg]`).evaluateAll((elements) =>
    elements
      .filter((element) => element.getClientRects().length > 0)
      .map((element, index) => {
        element.setAttribute("data-shot-field", String(index));
        const label = element.querySelector(".tool-label") ?? element;
        return { arg: element.getAttribute("data-arg"), label: label.textContent.replace(/\s*optional\s*$/, "").trim(), index };
      }),
  );
  return found.map(({ arg, label, index }) => ({ arg, label, marker: { target: `[data-shot-field="${index}"]`, at: "top" } }));
}

const only = process.argv.slice(2);
const chosen = SHOTS.filter((shot) => only.length === 0 || only.some((word) => shot.id.includes(word)));
let manifest = {};
try {
  manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
} catch {
  // first run
}

const browser = await chromium.launch({ channel: "chrome" });
let failed = 0;
for (const shot of chosen) {
  // Each shot in a fresh window, so nothing one leaves open shows in the next.
  const viewport = shot.viewport ?? VIEWPORT;
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: SCALE,
    colorScheme: "light",
    reducedMotion: "reduce",
    locale: "en-US",
    timezoneId: "UTC",
  });
  const page = await context.newPage();
  try {
    const app = helpers(page);
    const plan = (await shot.run(app)) ?? {};
    await app.settle();
    const clip = await clipOf(page, plan.clip);
    // A form's fields: each one labelled, and named with the argument it sets.
    const fields = plan.fields ? await fieldsOf(page, plan.fields) : null;
    const markers = await markersOf(page, [...(plan.markers ?? []), ...(fields ?? []).map((field) => field.marker)], clip);
    const png = await page.screenshot({ clip });
    const webp = await sharp(png).webp({ quality: 88 }).toBuffer();
    const file = `${shot.id}.${createHash("sha256").update(webp).digest("hex").slice(0, 10)}.webp`;
    for (const old of readdirSync(out)) {
      if (old !== file && (old === `${shot.id}.webp` || new RegExp(`^${shot.id}\\.[0-9a-f]{10}\\.webp$`).test(old))) rmSync(`${out}${old}`);
    }
    writeFileSync(`${out}${file}`, webp);
    manifest[shot.id] = {
      file,
      width: clip.width,
      height: clip.height,
      markers,
      ...(fields ? { fields: fields.map(({ arg, label }) => ({ arg, label })) } : {}),
    };
    console.log(`${shot.id}  ${clip.width}×${clip.height}${markers.length ? `  ${markers.length} labels` : ""}`);
  } catch (error) {
    failed += 1;
    console.error(`${shot.id}  FAILED  ${error.message.split("\n")[0]}`);
  } finally {
    await context.close();
  }
}
await browser.close();

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(manifestPath, `${JSON.stringify(sorted, null, 2)}\n`);
if (failed) {
  console.error(`${failed} shot(s) failed`);
  process.exit(1);
}
