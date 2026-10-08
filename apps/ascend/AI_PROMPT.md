# Ascend — AI build prompt

You are working on **Ascend**, a SaaS landing page for a fictional revenue-operations product. Four glassmorphism sections (hero, features, showcase + stats, CTA + footer) scroll over a **fixed, full-viewport WebGL planet**. Scroll drives the planet:
- it rises from below the hero;
- it zooms out and swings left, then right;
- it settles behind the final CTA, turning as it goes.

## Tech stack
- Next.js 16 shell. The page itself is one file, `public/landing-pages/ascend.html` (HTML + CSS + ES modules).
- Three.js **0.143.0**, pinned through the import map. The planet and cloud shaders are injected with `onBeforeCompile` and rely on that version's chunk names (`#include <dithering_fragment>`) and API (`WebGL1Renderer`, `outputEncoding`, `sRGBEncoding`). Do not upgrade Three.js without porting the shaders.
- Lenis 1.3.23 for smooth scroll. Inter from Google Fonts.
- The DRACO decoder comes from gstatic.

> Next.js 16 has breaking changes vs. older versions — check `node_modules/next/dist/docs/` before using unfamiliar APIs.

> **Assets are hotlinked, not bundled.** `planet.glb` (DRACO Earth), `planet-lights.glb` (night city lights) and `planet-clouds.png` load from `api.getlayers.ai/.../ascend-d9857ad1f2/`, as the original spec required. Their licence is not stated. Before shipping, host Earth textures you are allowed to use (for example NASA Blue Marble / Black Marble, public domain) and update `ASSET_BASE_URL`.

## How the page works
| Part | Where | What it does |
|---|---|---|
| Tokens | `:root` | Deep-space palette, mint accent, glass surfaces, radii |
| Reveal | classic `<script>` after the page | IntersectionObserver adds `.in` to each `[data-reveal]`; the per-element delay is the inline `--rd`. It is a plain script, so the copy still shows if the CDN modules fail |
| Smooth scroll | first module | Lenis (`duration 1.15`); in-page links glide with `lenis.scrollTo` |
| Scene config | `CONFIG` | Every visual constant: rim, night lights, ocean, glow, clouds, stars, motes, markers |
| Composers | `torusComposer`, `bloomComposer`, `finalComposer` | Three render-to-texture chains. `FinalPass` adds background, corner flame, bloom and torus textures, and the ENTIRE layer |
| Layers | `LAYER_OF` | Which pass each object renders in. Planet, clouds, halo, stars and motes are in ENTIRE, so they share a depth buffer. The golden markers are in BLOOM |
| Choreography | `STOPS_X/Y/S`, `frame()` | Scroll progress drives damped smoothstep keyframes. `sideScale` reduces the sideways travel on narrow screens. There is a one-time float-up entrance once the GLB loads |
| Markers | `buildMarkers()` | Area-weighted sampling of land pixels on the planet texture (ocean is rejected by blue dominance) |

## Robustness added on top of the spec
- **No WebGL, a module or CDN failure, or no first frame within 8 s:** `html.no-webgl` hides the canvas and shows a static halo gradient.
- **Lost context:** waits 2 s for a restore before falling back.
- **Pixel ratio:** at most 2 on desktop, 1.5 on phones, 1 on software GPUs.
- **Shaders:** compiled once the planet loads, before the entrance.
- **Short landscape phones:** the hero drops its `-10vh` lift.
- **Debug helpers:**
  - `?nogl` skips WebGL (for layout checks).
  - `window.__ascend.jump(p)` snaps the planet to scroll progress `p`.
  - `window.__fallback()` forces the fallback.

## Typical tasks
- **Real product:** replace the copy, the logo wordmarks, the stats and the `mailto:` CTAs; wire "Start Free" to your sign-up URL.
- **Own assets:** self-host the Earth GLBs/texture, or swap the planet for another `.glb` and keep the material injection.
- **Choreography:** edit `STOPS_*` (positions in world units, scale), `ENTRY_*` and the scroll turn `curP * PI * 1.6`.
- **Performance:** on weak GPUs, lower `starCount` / `atmoCount`, or drop the torus composer (it renders an empty layer).

## Rules
- Keep the canvas `pointer-events: none` and `OrbitControls.enabled = false`, so the page scrolls normally.
- Keep all copy in HTML. Keep the reduced-motion path: no Lenis, no reveals, no bar animations, no entrance.
- Test at 1440 / 820 / 390 and on a phone in landscape; check with `?nogl` too.
