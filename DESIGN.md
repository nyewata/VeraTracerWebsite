---
name: VeraTracer
description: Marketing site and VeraScript documentation for VeraTracer Desktop, a local audit and data-analysis tool.
colors:
  brand-blue: "#286cff"
  brand-blue-strong: "#1f5fe8"
  brand-blue-hover: "#1a4fc4"
  brand-blue-soft: "#eaf1ff"
  brand-navy: "#0b1f3f"
  brand-bg: "#ffffff"
  brand-bg-2: "#f6f9fd"
  brand-surface-2: "#f2f7fc"
  brand-line: "#e3eaf3"
  brand-muted: "#52657d"
  brand-muted-2: "#617185"
  brand-red: "#c74356"
  code-ink: "#12376f"
  code-string: "#0a6b4a"
  code-number: "#8a4b00"
  warn-ink: "#a15c00"
  error-ink: "#8c2537"
  error-bg: "#fdf5f6"
  error-line: "#f0d3d8"
typography:
  display:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.4vw, 40px)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  display-code:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "clamp(28px, 3vw, 36px)"
    fontWeight: 600
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  headline:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16.5px"
    fontWeight: 600
  body:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.75
  code-declaration:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "14.5px"
    lineHeight: 1.75
  code-block:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "13px"
    lineHeight: 1.85
  code-table:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "12.5px"
    fontFeature: "tnum"
  label:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 400
rounded:
  xs: "5px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "12px"
  pill: "9999px"
spacing:
  header: "64px"
  sidebar: "256px"
  toc: "208px"
  measure: "72ch"
  shell-max: "1400px"
  section-gap: "48px"
components:
  code-block:
    backgroundColor: "{colors.brand-bg-2}"
    textColor: "{colors.brand-navy}"
    typography: "{typography.code-block}"
    rounded: "{rounded.xl}"
    padding: "1.1rem 1.25rem"
  declaration:
    backgroundColor: "{colors.brand-bg}"
    textColor: "{colors.brand-navy}"
    typography: "{typography.code-declaration}"
    rounded: "{rounded.lg}"
    padding: "1.1rem 1.25rem"
  inline-code:
    backgroundColor: "{colors.brand-surface-2}"
    textColor: "{colors.code-ink}"
    rounded: "{rounded.xs}"
    padding: "0.12em 0.36em"
  callout:
    backgroundColor: "{colors.brand-bg-2}"
    textColor: "{colors.brand-navy}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  result-header:
    backgroundColor: "{colors.brand-bg-2}"
    textColor: "{colors.brand-navy}"
    typography: "{typography.code-table}"
    padding: "7px 14px"
  nav-item:
    textColor: "{colors.brand-muted}"
    padding: "4px 8px"
  nav-item-active:
    textColor: "{colors.brand-blue-strong}"
  area-switch:
    backgroundColor: "{colors.brand-bg-2}"
    textColor: "{colors.brand-muted}"
    rounded: "{rounded.lg}"
    padding: "3px"
  area-switch-active:
    backgroundColor: "{colors.brand-bg}"
    textColor: "{colors.brand-navy}"
    rounded: "{rounded.sm}"
    padding: "5px 14px"
  search-trigger:
    backgroundColor: "{colors.brand-bg}"
    textColor: "{colors.brand-muted}"
    rounded: "{rounded.md}"
    height: "34px"
    width: "260px"
  search-result-selected:
    backgroundColor: "{colors.brand-blue-soft}"
    textColor: "{colors.brand-navy}"
    rounded: "{rounded.md}"
  pager-link:
    backgroundColor: "{colors.brand-bg}"
    textColor: "{colors.brand-muted}"
    rounded: "{rounded.lg}"
    padding: "12px 14px"
  app-shot-frame:
    backgroundColor: "{colors.brand-bg}"
    rounded: "{rounded.md}"
  shot-label:
    backgroundColor: "{colors.brand-navy}"
    textColor: "{colors.brand-bg}"
    rounded: "{rounded.pill}"
    size: "22px"
  shot-label-inline:
    backgroundColor: "{colors.brand-navy}"
    textColor: "{colors.brand-bg}"
    rounded: "{rounded.pill}"
    size: "20px"
  step-number:
    backgroundColor: "{colors.brand-bg}"
    textColor: "{colors.brand-navy}"
    rounded: "{rounded.pill}"
    size: "1.45rem"
---

# Design System: VeraTracer

## Overview

**Creative North Star: "The Catalog Made Readable"**

VeraTracer is a white page with navy type, IBM Plex throughout, and one solid blue taken from the desktop app's own logo. The marketing site established this world; the documentation extends it without changing it. Nothing is decorated: structure comes from hairline rules in a pale blue-grey and pale panels, not from gradients, tinted cards or coloured stripes.

The docs are a reference that auditors read in the middle of a task. They are calm and dense. Prose is set in Plex Sans in a muted navy-grey. Anything the reader types (operation names, functions, arguments, column names) is set in Plex Mono. Every code sample is real VeraScript with real highlighting, and every example result is a table the engine actually produced, shown in tabular mono. The Visual guide holds itself to the same standard: every screenshot is a real capture of the desktop app, and its numbered labels are drawn by the page in navy.

**Key Characteristics:**
- White ground, navy ink, one blue; no gradients anywhere.
- Hairline rules (1px brand-line) divide content where other docs sites use cards.
- Mono for every name the reader types; sans for everything they read.
- Blue is reserved for links, the active navigation item and code verbs.
- Flat: depth comes from pale panels, with shadow only on the search overlay and the selected segment of a switch.

## Colors

A cool, nearly monochrome palette: navy ink and blue-grey neutrals on white, with one saturated blue.

### Primary
- **App Blue** (brand-blue): the desktop app's logo colour. Used for prose link text and underlines, the 2px marker on the active sidebar and "On this page" item, focus outlines, text selection and the input caret. It never fills a surface in the docs.
- **Deep App Blue** (brand-blue-strong): the same blue one step deeper, for small blue text where App Blue misses 4.5:1 on white: active nav labels, code verbs, index link names, search-result code titles and the large "door" link titles. Hover state for filled buttons on the site is **Pressed Blue** (brand-blue-hover).
- **Blue Wash** (brand-blue-soft): the highlighted row in search results. Its only use in the docs.

### Neutral
- **Ledger Navy** (brand-navy): headings, strong text, code-block text, result-table cells, callout text, and the solid discs of screenshot labels (white numerals), plus the numerals of numbered steps.
- **Slate Ink** (brand-muted): body prose, list items, parameter descriptions, breadcrumbs, nav links at rest, icons.
- **Quiet Slate** (brand-muted-2): list markers, placeholders, comments in code, footer text, blank-cell markers. Passes 4.5:1 on both white grounds.
- **Hairline** (brand-line): every rule, border and divider.
- **Paper Blue** (brand-bg-2): code blocks, callouts, the area switch track, the filter field, result-table header rows, kbd keys.
- **Paper Blue Light** (brand-surface-2): inline code and hover rows in the sidebar.
- **White** (brand-bg): the page, the declaration block, the pager links, the search dialog.

### Code and state inks
- **Syntax:** strings in Ledger Green (code-string), numbers in Ledger Amber (code-number), function and column names in Code Navy (code-ink, also inline code text), keywords in semibold Ledger Navy, verbs in semibold Deep App Blue, comments in italic Quiet Slate.
- **Messages:** warning icons in warn-ink; an example that is meant to fail shows its error in error-ink on error-bg with an error-line border. These are the only non-blue hues on a docs page apart from syntax.

### Named Rules
**The One Blue Rule.** There is one blue and it is solid. Blue marks what can be followed or what is current: links, the active nav item, code verbs. Never use it as a background fill, a tint panel or a decorative accent.

**The Strong-For-Small Rule.** Blue text at 15.5px or smaller uses Deep App Blue; App Blue itself is 4.49:1 on white.

**The Navy Label Rule.** Screenshot labels, and the matching numbers in running text, are solid Ledger Navy discs with white numerals. Never blue: blue stays for what can be followed.

## Typography

**Display Font:** IBM Plex Sans (with ui-sans-serif, system-ui)
**Body Font:** IBM Plex Sans
**Label/Mono Font:** IBM Plex Mono (with ui-monospace)

**Character:** one family in two voices. Sans carries explanation; Mono carries anything the reader will type, so the two are never confused.

### Hierarchy
- **Display** (600, clamp(30px, 3.4vw, 40px), 1.15, -0.02em, balanced): titles of prose pages (overview, guide, recipes).
- **Display Code** (Mono 600, clamp(28px, 3vw, 36px)): the title of an operation or function page, which is the name itself (`duplicates`, `round`).
- **Lede** (18px, 1.65, Slate Ink): exactly one sentence under the title saying what the thing does.
- **Headline** (600, 22px, 1.3): section heads. Any section head with an id sits under a hairline rule with 2rem above it.
- **Title** (600, 16.5px): sub-sections.
- **Body** (15.5px, 1.75, Slate Ink, pretty wrapping): prose and list items, inside a 72ch column.
- **Declaration** (Mono 14.5px, 1.75): the exact shape to type, one argument per line, indented 4ch.
- **Code** (Mono 13px, 1.85): example code blocks.
- **Result table** (Mono 12.5px, tabular numerals, numbers right-aligned): engine output.
- **Label** (12-12.5px): code labels, figcaptions, pager labels, "On this page" heading, parameter type notes. Sentence case.
- **Label numerals** (Sans 600, 12px on a shot, 11.5px in text, tabular numerals): the numbers on screenshot labels and steps.

Prose tables (outside results) head their columns with 12.5px uppercase Quiet Slate at 0.05em tracking. That is a table header style only.

### Named Rules
**The Typed-Is-Mono Rule.** If the reader would type it, it is Plex Mono: page titles of operations and functions, nav entries for them, parameter names, inline code, the pager title of a code page.

**The No Eyebrow Rule.** Nothing sits above a title. Breadcrumbs are the only line above an h1; no uppercase kicker, tag or category label introduces a heading.

## Layout

- **Shell:** sticky 64px white header with a hairline bottom border: logo with "Docs" suffix, the Script / Visual area switch (from 768px), the search trigger with its ⌘K key (260px wide from 640px), and a link back to the product (from 1024px). Content is capped at 1400px with 20px gutters.
- **Three columns:** a 256px left tree with a hairline right border (from 1024px; below that it lives in a left sheet), a centre column capped at 72ch, and a 208px "On this page" rail from 1280px. Centre padding is 48px from 1024px, 40px vertical below.
- **Rhythm:** h2 sections open with 2.5rem margin plus 2rem padding above a hairline; paragraphs 1.1rem apart; code blocks and examples 1.4-1.75rem apart; pager 56px below content.
- **Index pages** list topics as a two-column ruled list (name 130-200px, summary), collapsing to one column under 560px. The docs home splits into two "doors" (Script, App) separated by hairlines, one column under 640px.
- **Visual guide:** a screenshot is shown at most at its own width and never wider than the 720px column; wider captures shrink to fit and offer "Open full size". Two narrow shots sit side by side from 768px, stacked below. Numbered steps indent 2.25rem with 0.75rem between them; a form's field descriptions indent 30px under their numbered name. Under 640px shot labels shrink to 18px.
- **Phones:** the declaration wraps long option lists under their own argument with a hanging indent; result tables scroll horizontally inside their frame; on touch screens the copy button is always visible and icon-only, with 44px of code padding kept clear for it.

### Named Rules
**The Rule-Not-Card Rule.** Groups are separated by 1px Hairline rules (section heads, parameter rows, topic rows, doors, pager), never by enclosing each item in its own card.

## Elevation & Depth

Flat. Depth is tonal: Paper Blue panels on white, with Hairline borders. Shadows appear in exactly two places in the docs: the selected segment of the area switch (a 1px-offset navy hairline shadow, as on the site's own switches), and the search dialog over its navy scrim. The marketing site additionally lifts product mockups with a soft navy ambient shadow; that is a site device for showing the app, not for docs content. Screenshot labels carry a 2px white ring (`0 0 0 2px #fff`, no offset, no blur) so the disc separates from the capture beneath it; it is a halo, not depth.

### Named Rules
**The Flat Page Rule.** Nothing on the reading page casts a shadow. Only things that float above the page (the search dialog) or a pressed segment do.

## Shapes

Gently rounded and consistent: 5px for inline code and keys, 6px for nav rows and switch segments, 7-8px for fields and the search trigger, 10px for the declaration, callouts and pager links (the site's base radius), 12px for code blocks, example frames and the search dialog. An example's code block and its result table share one frame: the code loses its bottom corners and the result takes them. A screenshot sits in an 8px Hairline frame that does not clip, so labels can hang over its edge; the image itself carries the 7px inner radius. Labels and step numbers are full circles. Borders are always 1px.

## Components

### Reference page anatomy
Every operation and function page has the same order, generated from the language catalog:
1. **Breadcrumbs:** 13px Slate Ink, chevron separators, underline on hover.
2. **Mono title:** the name, in Display Code.
3. **Lede:** one sentence.
4. **"In the app:" line:** a small monitor icon and the app path in navy medium weight (Analyze › Find duplicates…), 14px.
5. **Declaration:** see below.
6. **Hairline-ruled sections:** Overview, Parameters, Examples, What you get, Messages, Common mistakes, See also. Messages and mistakes appear only when the catalog has them.
7. **Pager:** previous and next as hairline-bordered links, mono titles for code pages.

### Declaration
Set apart by size, not decoration: a white block with a 1px Hairline border and 10px radius, Mono 14.5px at 1.75 line height, one argument per line. Optional arguments are in Slate Ink with a small sans "optional" note.

### App screenshot
The app's own pixels on a 1px Hairline frame (8px radius, white behind, image at 7px). Every shot is a real capture of VeraTracer Desktop taken by the capture script, in the light theme at 2x, never a mockup; the file name carries a hash of its contents so a retaken shot never pairs with stale label positions. Labels are not baked into the image: the page draws them as 22px Ledger Navy discs with white 12px semibold numerals and a white ring, at positions the capture script measured. Each label sits left, right or centred on its point so it is beside what it marks and never covers its first letter. A page draws only the labels it explains, or none when it shows a shot again. The caption is 13.5px Slate Ink, 8px below; shots wider than the column add an "Open full size" link.

### Legend and inline labels
A legend is a hairline-ruled list, one row per label in label order: the 20px navy number disc, then the part's name in navy bold and its description. In running text, a part is named with the same 20px disc, using exactly the number it has on the shot.

### Numbered steps
Actions in the app are a numbered list with no markers of their own: each step's number sits in a 1.45rem white circle outlined in Hairline, 12px semibold navy, hanging 2.25rem left of the text. One action per step.

### Tool page anatomy
Each app tool page is generated from the language catalog and the capture: title and lede; the "In the app:" menu path; an "As script:" line (code icon, mono verb linking to the Script reference) in the same 14px style; "Open it" as numbered steps; "The form" as a numbered shot of the form followed by its fields as hairline-ruled rows (number disc, navy semibold field name, the mono script argument it sets linking to its parameter, "Optional" where it applies); "Apply it" with the one script line the step writes; See also.

### Shortcuts and plain tables
Shortcuts are hairline-ruled rows under a platform switch styled like the area switch: the action in 14.5px navy with an optional 12.5px Quiet Slate note, its keys at the right as mono 12px keycaps on Paper Blue with a Hairline border and 6px radius. Comparisons (hosted runs) are a plain prose table with plain-text values. Neither uses cards or tinted badges.

### Code block
Paper Blue, 1px Hairline, 12px radius, real VeraScript highlighting. Optional 12.5px label above. A copy button (white, Hairline, 6px radius, 12px text) appears on hover or focus at the top right; on touch screens it is always shown as an icon.

### Example with result
Code, then a figure joined underneath: a white caption bar ("Result" left, "first N of M rows" right, 12px Slate Ink), then the result table in tabular mono with a Paper Blue header row, navy cells, numbers right-aligned, blank cells as italic Quiet Slate. Engine messages follow as a small list with muted info icons (warn-ink for warnings). Every example has been run by the engine; nothing in a result is typed by hand.

### Parameters
A definition list of hairline-ruled rows: mono name in 14px semibold, a 12px type note beside it, then a 15px plain description.

### Callout
Hairline border, Paper Blue ground, 10px radius, 12px 16px padding, a muted Info icon and navy text. No side stripe, no colour tint.

### Inline code
Mono at 0.875em in Code Navy on Paper Blue Light, 1px Hairline, 5px radius; it clones its box across line breaks, and short code never wraps.

### Navigation
- **Area switch:** segmented control on a Paper Blue track with Hairline border; the current area is a white segment with the hairline shadow.
- **Sidebar tree:** a filter field on Paper Blue, collapsible groups (13px navy semibold, item count right), items on a hairline left rail. Items are Slate Ink, navy on hover; the current item gets a 2px App Blue marker on the rail and Deep App Blue text.
- **On this page:** the same rail-and-marker treatment at 13px, sub-sections indented.
- **Search:** trigger is a white Hairline field with a search icon and ⌘K key; hover warms the border toward blue. The dialog (640px, 12px radius) opens on ⌘K, Ctrl+K or "/", traps focus and returns it on close; the selected result row is Blue Wash.

### Named Rules
**The Real Capture Rule.** Every picture of the app is a capture of the running app in the light theme, taken by the capture script. Never a mockup.

**The Same Number Rule.** A part explained in text carries the number it has on the shot; a form's field list is numbered in the order of its shot's labels.

## Do's and Don'ts

### Do:
- **Do** set every operation, function, argument and column name in Plex Mono.
- **Do** separate content with 1px brand-line rules and let white space carry grouping.
- **Do** keep the centre column at 72ch and the body at 15.5px / 1.75.
- **Do** show examples as engine-run code joined to its result table.
- **Do** use the 2px blue marker on a hairline rail for the current nav and "On this page" item; that is the one place a coloured edge is used.
- **Do** use brand-blue-strong for blue text at body size or smaller.
- **Do** show the app with real captures from the capture script: light theme, 2x, content-hashed file names.
- **Do** draw screenshot labels on the page as Ledger Navy discs, and name a labelled part in text with the same number it has on the shot.
- **Do** write instructions in the app as numbered steps with hairline-outlined number circles.

### Don't:
- **Don't** use gradients, anywhere.
- **Don't** put a coloured side stripe on a content block (callout, declaration, note, card).
- **Don't** build icon-tile cards or grids of bordered feature boxes; use ruled lists.
- **Don't** put an eyebrow, kicker or uppercase label above a heading.
- **Don't** use blue for anything but links, the active nav item and code verbs; no blue fills or tint panels in the docs.
- **Don't** add shadows to content on the reading page.
- **Don't** type example output by hand.
- **Don't** use mockups, redrawn UI or dark-theme captures in the docs, and don't bake labels into a screenshot.
- **Don't** colour a screenshot label blue, or place one over the first letter of what it marks.
