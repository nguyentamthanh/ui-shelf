# Lumora — AI build prompt

You are working on **Lumora**, a landing page for a fictional independent design & engineering studio. It is light and editorial, with near-black cards and one burnt-orange accent:
- **Opening:** a dark loader counts 000 → 100 and slides up.
- **Hero:** a full-bleed photo with a **liquid cursor reveal**: moving the pointer paints a soft brush trail of a second photo over the first.
- **Below the hero:** about, a We / Build / Better band, portfolio, services, stats, footer.
- **Overlays:** a fullscreen menu with a live clock, and a request modal.

## Tech stack
- Next.js 16 shell. The page itself is one file: `public/landing-pages/lumora.html` (HTML + CSS + one classic script).
- **Lenis 1.3.23** through the import map is the only library. Springs, text reveals and the canvas brush are plain JS/CSS.
- Font: Onest 400–700 (Google Fonts).

> Next.js 16 has breaking changes vs. older versions — check `node_modules/next/dist/docs/` before using unfamiliar APIs.

> **Photos are hotlinked, not bundled.** `hero/after.jpg` (shown by default) and `hero/before.jpg` (painted on the cursor trail) load from `api.getlayers.ai/.../lumora-e8b711fc68/`, as the original spec required. Each is about 2.5 MB and its licence is not stated. Before shipping, host two photos you own, compress them to roughly 300 KB, and keep the same roles. They must be the same framing, so the trail looks like a reveal.

## How the page works
| Part | Where | What it does |
|---|---|---|
| Adaptive rem grid | `html` media queries + `fitRem()` | `.833vw` ≤1920, `1.111vw` ≤1440, `1.5625vw` ≤1024, `4.444vw` ≤640; JS scales up above 1920 (`coef 0.6666`). Nearly every size is in `rem` |
| Springs | `Spring` / `Motion` / `motionOf()` | react-spring-style tension/friction, stepped at 240 Hz in one rAF loop shared with Lenis and the counters |
| Reveals | `data-iv` (spring, once), `data-lines`, `data-words` | `data-gate="ready"` waits for the loader. Hover springs: `data-hv` with an optional `trigger` (a parent selector that drives the hover) |
| Liquid reveal | `liquid()` | A canvas over the base photo. Each pointer move queues interpolated points. Every frame fades the old trail (`destination-out`), then stamps a soft radial brush masked by the cover-fitted second photo. `BRUSH 143`, `DECAY 0.016`, idle clear after 120 frames; off under reduced motion |
| Loader | end of the script | 000 → 100 in 1300 ms (easeInOutCubic), then the panel slides up and the gated reveals start |
| Stats | `countUp()` | Number = round(progress × value), where progress is 0 when the number's top meets the viewport bottom and 1 at its centre-to-centre |
| Overlays | `openOv()` / `closeOv()` | Counted scroll lock (Lenis stop + `html.locked`); Esc, backdrop click and Close; focus is moved in and restored |
| Request form | `#m-form` | **Stub**: shows "Sending…" then a thank-you; it sends nothing |

## Added on top of the spec
- **Watermark size:** `min(13rem, 24vw)`. At 13rem the word "LUMORA" is about 3.5× the screen width on phones and was cropped to a few letters.
- **Script structure:** one classic script with a dynamic `import('lenis')`. If the CDN fails, the page still reveals and scrolls natively.
- **Touch:** hover springs are off on touch (`hover: none`) and at ≤768px.
- **Debug helpers:** `?noloader` skips the loader; `window.__lumora` exposes `openModal`, `hcGo` and so on.

## Typical tasks
- **Real contact form:** replace the stub in the `submit` handler with a POST, keeping the "Sending…" and success states.
- **Content:** work items, services and stats are plain markup. Stats read `data-count`.
- **Brand:** the palette lives in `:root`. The hero photo pair is the main identity piece.

## Rules
- Keep sizes in `rem`, so the adaptive grid keeps working.
- Keep the reveal photo and the base photo the same framing.
- Test at 360, 768, 1440 and 2560 widths, with the menu and the modal open.
