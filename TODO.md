# VeraTracer site — pending work

Running list of what still needs building, and what will need changing as the
product ships. Kept short on purpose; delete lines as they land.

---

## Needs your input (blocked on facts I can't verify)

- [ ] **Legal pages need a lawyer.** `/terms` and `/privacy` are drafts written
      to describe what the product actually does. The liability cap, governing
      law (England & Wales) and the £100 figure in terms §8 are placeholders
      that need review before you rely on them. `POLICY_UPDATED` in
      `src/lib/legal.ts` is the single date field.
- [ ] **Security page claims are build-specific.** `/security` quotes the CSP
      and Tauri permission set verbatim from the app repo as of today. If those
      change, the page becomes wrong — worth a check at release.
- [ ] **Signup is not wired.** `/signup` collects name + email and both SSO
      buttons are inert — no accounts backend exists. Page is `noindex`.
- [ ] **Stat-strip numbers were replaced with facts, not benchmarks.** The old
      "0.4s median query, 40M rows" was invented. If you get real benchmark
      figures, `stat-strip.tsx` is where they go.
- [ ] **Contact addresses are invented.** `hello@`, `support@`, `security@veratracer.com`
      in `src/lib/site.ts` are conventional guesses, as is the domain itself.
      Mail silently goes nowhere if wrong.
- [ ] **Changelog dates are inferred.** `0.2.0` / "August 2026" came from
      `package.json` and the `2026-08-06` status line in the app repo's
      `PLAN-ide.md`. Correct if the real release dates differ.
- [ ] **Copyright holder.** Footer says `© 2026 VeraTracer`; if NML is the legal
      entity this should probably be `© 2026 NML`.
- [ ] **Trademark.** Currently `VeraTracer™ is a trademark of NML.` Switch to ®
      only once a registration is actually granted (`TRADEMARK_LINE` in
      `src/lib/site.ts`).
- [ ] **Launch date** is hardcoded to 13 Dec 2026 in `src/lib/launch.ts`.

---

## Not wired up (UI exists, no backend)

- [x] **Notify form** (`notify-form.tsx`) — now persists addresses to Neon via
      the `subscribeToLaunch` Server Action (`src/app/actions/notify.ts`) and
      the `NotifySignup` table. Still outstanding: **nothing actually sends the
      launch email yet**, so the promise is only half kept — the list is being
      collected, but there is no mailer. Also unrate-limited; see below.
- [ ] **Notify signups have no rate limit.** A Server Action is a public POST
      endpoint, so the form can be scripted to insert junk addresses. The
      unique index dedupes, but nothing caps volume per IP. Worth an upstash /
      Vercel KV counter or Vercel's firewall rate limiting before launch.
- [ ] **Contact form** (`contact-form.tsx`) — honest about being unconnected in
      its success state, but still needs an inbox.
- [ ] **Login** (`login-form.tsx`) — email/password and both SSO buttons are
      inert. No auth backend exists. Page is `noindex` for now.
- [ ] "Request access" and "Forgot?" both point at `/contact` as a placeholder.

---

## Localization

Infrastructure is in (`src/lib/i18n.ts`, `src/locales/*`, `LocaleProvider`,
footer switcher). **Only shared chrome is translated** — nav, footer, switcher.

- [ ] **Swahili needs a native-speaker review.** I wrote the chrome strings in
      `src/locales/sw-TZ.ts`. They are literal and reasonable, but tone and
      terminology choices (e.g. "Jukwaa" for Platform, "Vituo vya ukaguzi" for
      Checkpoints) should be confirmed by someone who writes Swahili
      professionally.
- [ ] **Page bodies are still English in both locales.** Marketing copy, docs
      and legal pages are not translated. Legal especially must not be machine
      translated — a mistranslated liability or governing-law clause is worse
      than an English-only page.
- [ ] **No `/sw-TZ/` URLs yet.** Locale is client-side (localStorage) so the
      site stays fully static. Once page content is actually translated, move
      to `src/app/[locale]/…` for real per-locale URLs and SEO. All lookups
      already go through `useT()`, so that change touches routing only.
- [ ] **`<html lang>` is corrected on the client**, not server-rendered. Fine
      for users, not ideal for crawlers — resolved by the `[locale]` move above.
- [ ] No locale auto-detection from `Accept-Language` or geography; default is
      always `en-US` until the visitor chooses.

## Content ideas not yet built

Ranked. Items 1–4 of the original list are done (`/vs/notebooks`,
`/docs/tutorial`, `/security`, `/terms` + `/privacy`).

- [ ] **Roadmap page** — there is a changelog (backwards) and nothing forwards,
      while much of the platform is "in development". Would give Cloud and
      Connectors somewhere to point other than a docs page.
- [ ] **Use cases / who it's for** — the site never says whether this is aimed
      at analysts, data scientists or analytics engineers. Two or three
      concrete scenarios would beat another feature list.
- [ ] **Blog** — the checkpoint idea is under-explained and is the only
      realistic pre-launch SEO route. Candidates: "Why notebooks lose your
      work", "Checkpoints aren't caching", "Building a real IDE with Tauri".
- [ ] **More comparison pages** — `/vs/dbt`, `/vs/python-scripts`, following
      the same honest structure as `/vs/notebooks`.
- [ ] **Migration guide** — "coming from pandas/notebooks", how existing work
      gets in.
- [ ] **Site-wide FAQ** — the pricing FAQ is currently doing work it shouldn't.
- [ ] **Status page** — only once Cloud actually exists.

Deliberately **not** doing while pre-launch: testimonials, "trusted by" logos,
case studies, benchmark figures. All would have to be invented.

## Content gaps

- [ ] **Connectors** has no page — the platform card links to `/docs`. Needs a
      real page once the connector model is decided.
- [ ] **Docs**: no page yet for the command builder, Table Mode, search, or the
      profile tables panel.
- [ ] **Full Screen / Close Window** shortcuts are deliberately omitted from
      `/docs/shortcuts` — their accelerators come from Tauri's predefined menu
      items and I couldn't confirm them per-platform.
- [ ] `⌘F` find/replace on the shortcuts page is inferred from
      `@codemirror/search` defaults, not from the app's menu. Verify.
- [ ] About page's status table needs updating the moment cloud or connectors ship.

---

## Assets

- [ ] **No `apple-icon.png`.** `icon.svg` covers every modern browser, but iOS
      "Add to Home Screen" wants a PNG. No SVG rasteriser on the build machine —
      export a 180×180 from the original AI/EPS, or generate via `next/og`.
- [ ] **Logo source oddity**: the file is named `Vera_Standalone White` but its
      fill is `#000000`. If a true reversed/white variant exists, use it for the
      mark inside the dark CTA band.
- [ ] `app-screenshot.png` is 2784×1824 and unoptimised. Fine via `next/image`,
      but worth a smaller source.

---

## Known technical notes

- [ ] **`git-graph.tsx` renders statically, by design.** Framer's `whileInView`
      does not fire reliably on SVG `<path>` (IntersectionObserver on SVG
      geometry), which left every lane stuck at `pathLength: 0` — invisible.
      Animation there is now CSS-driven. Don't reintroduce `motion.path`.
- [ ] **Animating `pathLength` overwrites `stroke-dasharray`.** The discarded
      lane must stay visibly dashed, so it fades rather than draws.
- [ ] The `-z-10` gradient trick in `platform-cta.tsx` breaks if that section
      ever gets a background — white text went invisible on white once already.
- [ ] Marketing sections still use framer `whileInView` and are fine; the
      problem is specific to SVG children.

---

## Nice to have

- [ ] Real OG / social preview images per route.
- [ ] `sitemap.ts` and `robots.ts`.
- [ ] Analytics.
- [ ] Dark mode for the site itself (the desktop app has one; the site is
      light-only, and the palette is already tokenised so it's mostly a
      `:root` override).
