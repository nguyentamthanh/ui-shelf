# Baseline — AI build prompt

You are working on **Baseline**, a marketing landing page for a fictional members' tennis club & academy. It is editorial and confident:
- **Opening:** a navy loader curtain slides up. Behind it is a rounded navy hero with a parallax court photo and an oversized uppercase headline that rises word by word from behind a mask.
- **Below the hero:** light and dark sections, in this order:
  - a coach carousel over giant ghost words;
  - numbered programs;
  - tilted court cards;
  - a stats band;
  - testimonials;
  - a navy footer.
- **Overlays:** a fullscreen menu and a booking modal.

## Tech stack
- Next.js 16 shell. The page itself is one file: `public/landing-pages/baseline.html` (HTML + CSS + one classic script).
- **Lenis 1.1.18** (smooth scroll) through the import map; it is the only library. Every spring and text animation is plain JS/CSS.
- Font: Onest 400/500 (Google Fonts).

> Next.js 16 has breaking changes vs. older versions — check `node_modules/next/dist/docs/` before using unfamiliar APIs.

> **Photos are hotlinked, not bundled.** The six photos load from `api.getlayers.ai/.../baseline-88535e4000/`, as the original spec required. Their licence is not stated, and the hero racket shows a real manufacturer's logo. Replace them with photos you own before shipping, and keep the same roles: hero plate, 3:4 portraits, square thumbnails.

## How the page works
| Part | Where | What it does |
|---|---|---|
| Adaptive rem grid | `html` media queries + `fitRem()` | `font-size` follows the viewport: `.833vw` ≤1920, `1.111vw` ≤1440, `1.5625vw` ≤1024, `4.444vw` ≤640; above 1920, JS scales it up (`COEF 0.6666`). Nearly every size is in `rem` |
| Springs | `Spring`, `Motion`, `motionOf()` | react-spring–style `{tension, friction}` springs (mass 1), stepped at 240 Hz inside one rAF loop that also drives Lenis and the parallax |
| In-view reveals | `data-iv='{"from","to","delay","cfg"}'` | play once on entering the viewport; `data-gate="ready"` waits for the loader |
| Hover springs | `data-hv='{"from","to","cfg","target"}'` | pointer enter/leave; off at ≤768px |
| Text reveals | `data-words`, `data-stack`, `data-fade` | clip-mask word / stacked-line slide-ups and a word fade; CSS transitions with easeOutExpo/Quart. `replay()` re-fires them (ghost words on slide change, modal title) |
| Loader | end of the script | curtain shows 1400ms after `load` (2600ms max), then slides up in 850ms; then `ready` releases the gated hero reveals and the collection autoplay |
| Carousels | `collGo()` (hero, autoplay 3800ms), `trustGo()` (coaches) | spring cross-fades; the dots are built by `buildDots()` |
| Overlays | `openMenu/closeMenu`, `openModal/closeModal` | lock scroll (Lenis stop + `html.locked`); Esc closes; focus is moved in and restored |
| Booking form | `#visit-form` | **stub**: shows "Sending…" then a thank-you; it never sends anything |

## Added on top of the spec
- **Hero headline:** `min(12.5vw, fit)`. In Onest the headline is 8.16em wide, so 12.5vw alone clipped the last letter.
- **Ghost rows:** `column-gap: .25em`, so long word pairs don't touch on phones.
- **Script structure:** one classic script with a dynamic `import('lenis')`. If the CDN fails, the page still reveals and scrolls natively.
- **Debug helpers:**
  - `?noloader` skips the curtain.
  - `window.__baseline` exposes `trustGo`, `openModal` and similar.

## Typical tasks
- **Real booking:** replace the stub in the `submit` handler with a POST to your API or form service, and keep the "Sending…" and success states.
- **Content:** programs, coaches (`SLIDES`), collections (`COLLECTIONS`), stats and testimonials are plain markup or arrays near the top of their blocks.
- **Brand:** change the palette in `:root`. Radii and the page inset (`main` padding) define the rounded "card" framing.

## Rules
- Keep sizes in `rem`, so the adaptive grid keeps working.
- Keep hover effects off on touch widths (≤768px), and keep the reduced-motion path.
- Test at 360, 768, 1440 and 2560 widths, with the menu and the modal open.
