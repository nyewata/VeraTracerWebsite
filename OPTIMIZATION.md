# VeraTracer site — performance backlog

Remaining places to squeeze performance, ranked by measured impact. Every
number here came from actually making the change, building, and diffing the
output — not from estimation. Delete lines as they land.

Measured 25 Aug 2026 against a production build (`next build`), Next 16.3.2.

---

## How to reproduce the numbers

"First-load JS" below means the gzipped total of every `<script src>` in a
page's prerendered HTML. To re-measure after a change:

```bash
npx next build && python3 - <<'PY'
import re, gzip, os
for page in ['index', 'desktop', 'pricing', 'docs']:
    f = f'.next/server/app/{page}.html'
    if not os.path.exists(f): continue
    h = open(f).read(); total = 0
    for s in dict.fromkeys(re.findall(r'<script[^>]+src="([^"]+)"', h)):
        q = '.next' + s.replace('/_next', '')
        if os.path.exists(q):
            total += len(gzip.compress(open(q, 'rb').read()))
    print(f'{page:<10}{total // 1024}K')
PY
```

Current baseline: `/` 205K · `/desktop` 218K · `/pricing` 201K · `/docs` 200K.

---

## Worth doing

- [ ] **Lazy-load the mobile nav Sheet.** Radix Dialog ships on every marketing
      page purely for the hamburger menu most visitors never open. Measured by
      stubbing the `<Sheet>` out of `nav.tsx`: `/` 205K → **182K**, `/desktop`
      218K → **195K**, `/pricing` 201K → **178K** — about **−23K gzipped
      (−11%) per page**. `/docs` is unaffected (it has its own nav). Load it
      with `dynamic()` on first tap; keep the trigger button server-rendered so
      it stays tappable immediately. Cost is a short delay the first time the
      menu opens.

- [ ] **Delete 9 stale `"use client"` directives.** `hero`, `speed-section`,
      `verascript-section`, `interface-section`, `platform-surfaces`,
      `checkpoints-section`, `cta-section`, `platform-cta` and `notify-section`
      are all marked client but contain no hooks, no handlers and no event
      listeners — leftovers from the framer-motion removal. Measured: `/` 205K
      → **202K**, `/desktop` 218K → **211K**. `footer.tsx` genuinely needs the
      directive (`useT()`), so leave it alone.

- [ ] **Gate `checkpoint-demo` on visibility.** `CHAR_MS = 20`, so the typing
      demo re-renders **50×/second for roughly 18 seconds** (~927 scripted
      characters), and it starts at mount with no `IntersectionObserver` —
      while the visitor is still reading the hero far above it. It competes
      with hydration and the first scroll on a phone. No bundle change; this is
      the biggest remaining *responsiveness* win on `/desktop`.

- [ ] **Gate `reversing-word`.** `setInterval` every 30s (`intervalMs = 30000`,
      first fire at 6s), forever, driving `setRunId`/`setAnimating` on the hero
      headline regardless of scroll position or whether the tab is
      backgrounded. Small, but free.

- [ ] **Fix the apex → `www` redirect.** `veratracer.com` 308s to
      `www.veratracer.com` on a *different IP* (`216.198.79.1` →
      `64.29.17.1`), so every cold load pays two complete DNS + TCP + TLS
      setups. At mobile latency the TLS handshake alone is ~3 round trips.
      This is a Vercel domain setting, not code — make `www` primary so the
      apex resolves straight through.

- [ ] **Pause the ambient drift below `md`.** Post-blur-fix these are two
      1340px `fixed` elements running `transform: scale()` on 22s/26s infinite
      loops (`animate-drift-slow` / `-slower` in `globals.css`). Far cheaper
      than they were, but still continuous compositor work on a phone. Capping
      them to `md:` and up costs nothing visually on small screens.

- [ ] **Consider dropping IBM Plex Mono 600.** 12K and one preload round trip,
      for 5 usages site-wide. Weight would be synthesized instead — a real if
      minor design change, so this is a judgement call rather than a clear win.

---

## Already optimal — don't re-investigate

Checked on the date above; each was a dead end.

- **Images.** `next/image` throughout, with correct `width`/`height`/`sizes`
  and `priority={false}`. Nothing to gain.
- **Static asset caching.** `public, max-age=31536000, immutable`,
  `x-vercel-cache: HIT`, Brotli negotiated.
- **CSS.** 84K raw but **14K gzipped**; `.docs-prose` is only 2% of it, so
  splitting it per-route is not worth the complexity.
- **Locale dictionaries.** `en-US` + `sw-TZ` together are 3.1KB. Non-issue.
- **HTML.** 13K gzipped, fully prerendered, edge-cached.
- **`radix-ui` umbrella import.** Adding it to `optimizePackageImports` changed
  the output by zero bytes — Turbopack already tree-shakes it. `lucide-react`
  is optimized by Next by default.

---

## Already fixed — context, so it doesn't get undone

- **Huge CSS blurs were the cause of a 10–20s first paint on iPhone.** Two
  `fixed`, full-viewport ambient glows at `blur-[130px]`/`blur-[140px]` plus a
  `blur-3xl` hero halo measured **~169MB of GPU texture at DPR 3**, and the two
  ambient ones sat on infinite `scale()` animations so the buffers could not be
  cached. Replaced with wide `radial-gradient`s, which look the same and cost
  nothing. Confirmed by the user as the actual fix.

  Device generation is *not* the variable to reason about here — this happened
  on an iPhone 16 Pro Max. iOS Safari's per-tab memory ceiling barely moves
  between generations, and the real cost was per-frame re-rasterization, which
  a faster GPU does not help with. **Do not reintroduce large `blur()` on
  `fixed`/`sticky` or animated elements.** A `blur()` sitting on top of a
  `radial-gradient(..., transparent)` is close to redundant anyway.

- **`backdrop-filter` is now desktop-only on the docs header.** It re-blurs on
  every scroll frame, on the pages people scroll most.

- **The hero used to render at `opacity:0` in the prerendered HTML**, waiting
  on framer-motion to animate it in — 23 elements on `/`, 47 on `/desktop`.
  Entrances are now CSS keyframes and scroll reveals are CSS scroll-driven
  timelines, visible by default. Removing framer-motion took `/` from 247K to
  205K gzipped.

  Scroll reveals deliberately use `animation-fill-mode: forwards`, never
  `both`: with `both` the backwards fill paints the hidden from-state whenever
  the timeline is inactive (background tab, unresolvable scroll container) and
  the section renders blank. They are also deliberately *not* driven by an
  `IntersectionObserver` — observers are throttled while a tab is hidden, which
  reproduced the same blank-section bug.
