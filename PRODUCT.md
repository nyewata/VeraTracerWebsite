# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary (docs):** auditors and finance analysts who know Excel and tools such as ACL or IDEA but have never written code. They come to the documentation to learn how to run an audit test in VeraTracer Desktop, either by clicking through the app's tools or by writing VeraScript, and to look up exactly what an operation or function does while they work. (Confirmed 2026-11-27.)
- **Secondary (marketing pages):** buyers and team leads evaluating whether VeraTracer is trustworthy enough for audit work.

## Product Purpose

VeraTracer Desktop is a local data-analysis and audit tool. An analysis is a script of steps (load, filter, join, summarize, sample, find duplicates or gaps, and so on); every step is saved as a checkpoint, so the analyst can inspect, rewind and re-run any part without recomputing the rest, and can seal a run as evidence that someone else can re-perform. This website advertises the app and hosts its documentation.

Documentation success: a non-programmer can find the operation they need in seconds, understand it in plain words, copy a working example, and learn to build a full audit test, whether they work by clicking the app's tools or by writing script.

## Positioning

- Every step is a checkpoint you can return to; nothing computed is thrown away.
- The same analysis is both a point-and-click workflow and a readable script: each tool in the app writes one line of VeraScript.
- Evidence-grade: amounts are exact decimals, runs can be sealed and signed, and a workpaper re-performs the run.

## Operating Context

- Two ways to work, both documented: **App (GUI)**, the tool forms, results table, steps and proof panes; and **Script**, VeraScript in the built-in editor.
- The desktop app launches December 13, 2026 on macOS; Windows and Linux follow. Hosted (cloud) runs are in development and not available.
- The language is defined in the VeraScript repo: its catalog (every operation, argument, example and synonym) and function list are exported as JSON (`VeraTracerDesktop/app/_data/verascript-catalog.json`, `verascript-functions.json`) and checked against the Rust source.

## Capabilities and Constraints

- VeraScript today: 23 operations (load, filter, select, compute, sort, rename, drop, distinct, top, join, append, summarize, pivot, stratify, age, duplicates, gaps, benford, statistics, changes, sample, evaluate, export) and 26 expression functions.
- The site is Next.js 16 (App Router) with Tailwind 4, deployed on Vercel; no Rust toolchain is available at build time.
- Site UI supports English and Swahili; documentation is **English only for now**, structured so it can be translated later. (Confirmed 2026-11-27.)
- The existing docs describe an outdated four-statement language and are to be **replaced**, with old URLs redirecting. (Confirmed 2026-11-27.)
- Documentation order: Script reference first, then App (GUI) documentation with screenshots from the app, then a Course section later.

## Brand Commitments

- Name: VeraTracer (VeraTracer Desktop, VeraScript).
- One solid brand blue, `#286CFF`, the desktop app's own; the logo mark is drawn exactly as in the app. No gradients.
- Voice: plain, specific and honest; says what is not built yet rather than implying it is.

## Evidence on Hand

- A real app screenshot: `public/app-screenshot.png` (shows an empty "No results yet" state).
- Measured engine figures (release build, 5M rows, this machine): load about 1.5 s, join about 2 s.
- No customers, testimonials or third-party benchmarks exist; none may be invented.

## Product Principles

1. Truth over polish: every example in the docs must actually run, and every claim must be checkable.
2. Plain words for non-programmers; precision never depends on jargon.
3. One source of truth: reference pages come from the language's own catalog, so docs cannot drift from the product.
4. Two equal paths, app and script, that lead to the same analysis.

## Accessibility & Inclusion

Docs must read well at 200% zoom and on a phone, with keyboard-reachable search and navigation and WCAG AA contrast.
