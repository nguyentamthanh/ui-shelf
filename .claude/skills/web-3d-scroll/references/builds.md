# Build log

One entry per 3D page built in this repo, newest first. **Append an entry after every new build** (SKILL.md step 9). Each entry records what was chosen, the technique worth reusing, and what went wrong. Distil anything general into `principles.md` (patterns, principles, lessons table) so the next build starts better.

Entry format:
```
## <Name> (`apps/<slug>`) — <date>, Pattern <A–E>
- Brief: <industry, source: own brief / reference video / recreate spec>
- Choices: <transitions, intro, motion level, images>
- Reusable: <techniques worth copying, with file + function names>
- Went wrong → fix: <bug → root cause → fix>
- Not verified: <what the report said could not be checked>
```

## Lumora (`apps/lumora`), 2026-10, Pattern F (editorial motion page + canvas hero)
- **Brief:** a recreate spec for a design studio. Same stack as Baseline (Lenis, hand-written springs, adaptive rem grid), plus a **liquid cursor-reveal hero**: a 2D canvas paints a second photo along the pointer trail.
- **Choices:** none asked, because the spec fixed everything. The scaffold ran with `--spec` and the piped output was fine.
- **Reusable:**
  - **`liquid()`:**
    - Cover-fit the second photo into an offscreen canvas.
    - Per pointer move: interpolate points (step = 0.3 × radius, at most 60).
    - Per frame: fade the old trail with `destination-out`, then stamp a radial brush with `source-in` against the cover canvas.
    - Stop the rAF loop after 120 idle frames. `ResizeObserver` re-measures.
  - **Declarative motion:** the Baseline attributes carry over. New:
    - `data-hv` accepts `trigger` (a parent selector drives the hover, e.g. a card rotating its badge);
    - extra spring keys (`bg`, `pl`, `pr`) animate a row's fill and padding;
    - `Motion.set()` jumps without animating (carousel swap).
  - **Counters:** `countUp()` maps the element's position to 0..1 (top at viewport bottom → centre at viewport centre) with no ScrollTrigger.
  - **Overlays:** a fullscreen menu and a modal share one `openOv/closeOv` pair with a counted scroll lock.
- **Went wrong → fix:**
  - **Watermark:** `13rem` "LUMORA" is about 3.5× the screen width on phones (rem is 4.44vw there). Now `min(13rem, 24vw)`.
  - **Overlap report on the cards:** the card link was an inline `<a>`, which gave odd rects. Now `display:block`.
- **Prompt changes:** BA doc §13 Kiểu 15 gains a liquid-reveal variant note, and the "Loader" field in `PROMPT_TEMPLATE.md` gains a counter style.
- **Asset note:** each of the two hero photos is about 2.5 MB. Compress them or the first load is heavy.
- **Verified:**
  - 9 sizes × 11 scroll positions (up to 2560×1440): no overflow or overlap.
  - Pointer moves paint the canvas.
  - Menu, modal, form stub, scroll lock, Esc, hero card carousel, `/ui/lumora`.
- **Not verified:** real-device smoothness of the brush, the reduced-motion path, and the final counter values (they depend on scroll position; the formula was checked by reading partial values).

## Baseline (`apps/baseline`), 2026-10, Pattern F (editorial motion page, no WebGL)
- **Brief:** a recreate spec the user pasted for a tennis club & academy.
  - **Libraries:** Lenis only, through the import map. All other motion is a hand-written spring helper plus CSS clip-mask text reveals.
  - **Adaptive rem grid:** the root font-size follows the viewport (vw media queries ≤1920, JS scale-up above).
  - **Photos:** six, hotlinked from the spec's bucket.
- **Choices:** none asked, because the spec fixed everything.
- **Reusable** (all in one classic script):
  - **Springs:** `Spring` / `Motion` / `motionOf()`, react-spring style (tension/friction, mass 1), stepped at 240 Hz inside the single rAF loop that also calls `lenis.raf`.
  - **Declarative attributes:**
    - `data-iv` (in-view spring, once; `data-gate="ready"` waits for the loader);
    - `data-hv` (hover spring on a `target`; off ≤768px);
    - `data-words` / `data-stack` / `data-fade` (CSS-transition text reveals);
    - `replay()` re-fires a reveal (carousel slide change, modal title).
  - **Loader:** shown for at least 1400ms after `load`, at most 2600ms, then the curtain slides up and a `ready` gate releases the hero reveals and the autoplay.
  - **Overlays and scroll lock:** a counted lock (`lock()`/`unlock()` → `lenis.stop/start` + `html.locked`). Esc closes, and focus moves in and back out.
  - **Carousels:** spring cross-fades; the outgoing card is cached and removed after 650–700ms.
- **Went wrong → fix:**
  - **Scaffold killed half-way:** piping it into `Select-Object -First` stopped it again. **Fixed in the source:** `scaffold.mjs` now prints once at the end and ignores EPIPE. New `--spec` flag: no starter, no `images.json`, no asset folder.
  - **Hero headline clipped:** the spec's `12.5vw` nowrap headline is 8.16em wide in Onest, about 102vw, so the last letter was always clipped. Now `min(12.5vw, (100vw − paddings) / 8.3)`.
  - **Ghost words touching:** `justify-between` rows of 8.2vw ghost words touched on phones ("FUTURECHAMPIONS"). Added `column-gap: .25em`.
  - **Clashing transforms:** the in-view, hover, parallax and static CSS transforms (rotate, centering) on the same element would overwrite each other. Each one lives on its own wrapper.
- **Asset note:** the hotlinked hero photo shows a real racket maker's logo; flagged in AI_PROMPT.md.
- **Verified:**
  - 8 sizes × 10 scroll positions, plus 2560px (root font 19.56px): no overflow.
  - Menu, modal, form stub, scroll lock, Esc, carousels (wrap), `/ui/baseline`.
- **Not verified:** real-device smoothness (the pane runs at ~1 fps) and the reduced-motion path.
- **Prompt changes:**
  - `PROMPT_TEMPLATE.md`: "Loại trang" now offers a non-WebGL editorial motion page; new loader field.
  - BA doc §13: new Kiểu 15 prompt (editorial spring-motion landing).

## Ascend (`apps/ascend`), 2026-10, Pattern E (single 3D object behind a SaaS page)
- **Asset note** (seen later in the console): the hotlinked planet textures are 6000×6000 and three.js downsizes them to 4096 on every load. That is part of the slow first load; self-host 4K (or 2K) textures.
- **Brief:** a recreate spec the user pasted for a SaaS landing page. Four glass sections scroll over a fixed WebGL Earth.
  - **Pinned stack:** three r0.143 (`WebGL1Renderer`, `onBeforeCompile` shader injection), three EffectComposers, Lenis.
  - **Assets:** DRACO GLBs hotlinked from the spec's bucket.
- **Choices:** none asked, because the spec fixed everything.
- **Reusable:**
  - **Planet shader:** day/night, city lights, ocean glint, terrain bump from the albedo via `dFdx`. It is injected at `#include <dithering_fragment>`.
  - **Cloud shells:** noise-modulated alpha.
  - **Atmosphere:** an additive billboard halo.
  - **Land markers:** area-weighted triangle sampling, then a pixel test on the albedo that rejects ocean (`buildMarkers`).
  - **Scroll choreography:** keyframe `STOPS_X/Y/S` with smoothstep `sample()`, damped per frame. `sideScale` shortens the lateral travel on narrow screens. The planet floats up once, after the GLB loads.
- **Went wrong → fix:**
  - **Layers:** the spec named the layers but did not say which object goes on which, and the first guess (planet in TORUS) came out washed out and over-lit.
    - Lights sit on ENTIRE, and stars/markers depth-test against the globe, so the globe and everything it must occlude now share ENTIRE. ENTIRE is not gamma-corrected, which gives the intended dark, rich look.
    - The mapping is a `LAYER_OF` table.
  - **Final-pass textures:** `ShaderPass` clones its uniforms, textures included. The render-target textures are assigned after construction.
  - **Shader warm-up:** `renderer.compile()` skips invisible objects, so the clouds are made visible first and compiled after.
  - **Debug flags for verification:**
    - The pane's tab runs at about 1 fps, so `window.__ascend.jump(p)` snaps the planet to a scroll position for screenshots.
    - `?nogl` lets the 8-frame harness run without opening 8 WebGL contexts.
- **Safety nets added:**
  - The reveal runs in a classic `<script>`. If the CDN modules fail, the copy is not stuck at opacity 0.
  - An 8 s safety timer, then `html.no-webgl` with a static halo gradient.
  - Lost-context recovery.
  - Pixel ratio capped at 2 (desktop), 1.5 (phones), 1 (software GPUs).
  - Short-landscape hero without the `-10vh` lift.
- **Prompt changes:**
  - `PROMPT_TEMPLATE.md`: Pattern E broadened to "one scene behind the page, driven by scroll" (field *or* hero object). New fields: hero object and asset source.
  - BA doc §13: new prompt type 14 (SaaS over a 3D planet). Khối S now requires reveal code that does not depend on the CDN modules.
- **Not verified:** real frame rate and first-load time. The pane renders at about 1 fps and the user's browser was not used.

## Gravity (`apps/gravity`), 2026-10, Pattern E
- **Brief:** a digital studio site, built from a detailed recreate spec the user pasted. Single HTML file, Three.js 0.160, exact constants.
- **Choices:** none asked, because the spec fixed everything. The palette morphs cobalt → lime → rose, and a drawer swaps between 4 hero palettes.
- **Reusable:**
  - **Physics field:** ~100 spheres with O(n²) collisions over 4 sub-steps. The modes (hero float / drop / heart / fly-through) are blended by scroll progress. Shape targets come from rejection sampling of an implicit function (`inHeart`).
  - **Cursor and touch:**
    - Cursor repulsion gets a momentum boost (`1 + speed × 3.2`).
    - Touch acts like the cursor while the finger is down. On `pointerup` / `pointercancel` the pointer is parked far away (`mousePos = 99`).
  - **Smooth scroll without a library:**
    - Wheel input is intercepted (`preventDefault`) and lerped (`glide()` / `scrollToY()`); anchor links glide too.
    - Touch and keys stay native. Scrolling is `locked` while the drawer is open.
  - **Animated backgrounds:** CSS cannot animate between gradients, so three stacked layers (`.bg i.s0/s1/s2`) are cross-faded by opacity.
  - **Pointer events:** the canvas has `pointer-events:none`; so do the sections, and `.pe` turns them back on for text blocks. This way the field gets the cursor everywhere else.
  - **Theme swap:** `mountScene()` disposes everything, calls `renderer.forceContextLoss()`, removes the canvas and mounts a new one, so there is never more than one live context.
- **Went wrong → fix:** the spec's hero `h1` was `nowrap` at 90px from 768px up, which overflowed at 768, 1024 and 844 landscape. It now uses `clamp(3.75rem, 7vw, 90px)` with wrapping, and is nowrap only from 1280px. The deviation was reported to the user.
- **Performance:** in the user's Brave, the first load froze for about 45 s. The likely cause is shader compilation for transmission glass and PCFSoft 2048 shadows on the first frame. The page does not warm its shaders, so the next time, call `compileAsync` before the loader reaches 100 %, and consider a LITE path (see principles).
- **Not verified:** fly-in, drop/bounce and fly-through frames, and real FPS. The tab went hidden again.

## Soda (`apps/soda`), 2026-10, single-screen 3D product hero (not scroll)
- **Brief:** a recreate prompt for a soda hero.
  - Built with `<model-viewer>` for the can, cherry and leaf GLBs, plus GSAP 3.12 for the flavour switch.
  - The page does not scroll. Assets are hotlinked from the spec's CDN.
- **Reusable:**
  - **Tilt without Three.js boilerplate:** `<model-viewer>` with `cameraOrbit` set every frame from the smoothed cursor.
  - **Texture swap:** the material's base-colour texture is swapped at the peak of a GSAP spin.
  - **Berries:** they repel the pointer; during the transition they implode to the centre and burst back out.
- **Went wrong → fix:**
  - The spec had only one breakpoint, so the page was not responsive. The fix added:
    - a `.menu-toggle` and breakpoints at 1200 / 900 / 600, plus short-desktop and landscape rules;
    - `100dvh`;
    - touch → mouse mapping.
  - The 135vw can panned the page sideways on phones, which `body{overflow:hidden}` alone did not stop. `html, body { overflow: clip }` fixed it.
- **Licensing:** assets whose licence is unknown are hotlinked, not bundled, and AI_PROMPT.md says so. The can texture shows a real brand, so it was flagged for replacement.

## Tideline (`apps/tideline`), 2026-09, Pattern D
- **Brief:** "make a web identical to this Facebook video" of a real logistics company. Built the same structure and motion under a fictional brand.
- **Reusable:** one fixed canvas with scissored views (`globeView`, `stackerView`, `truckView`), and sticky sections that scrub the 3D. Also:
  - `?views=` / `?drop=` debug flags
  - a LITE probe for software GPUs
  - per-view `try/catch`
  - context-restore handling
- **Went wrong → fix:**
  - A builder-local `const road` shadowed the `road` section element, so `progress()` threw every frame. That froze the views and eventually got WebGL blocked. The mesh was renamed to `asphalt`.
  - Sticky copy sat under the canvas; fixed with a `z-index` on `.stick`.
  - The stacker was cut off; fixed with `camera.filmOffset`.
  - On short screens the hero h1 overflowed; fixed with `clamp(46px, min(7.2vw, 12vh), 124px)`.

## Crisp & Co. (`apps/crisp`), 2026-09, Pattern C
- **Brief:** fast food (burger, fried chicken, salad), with many beautiful images from Gemini in Chrome (✦ kept).
- **Choices:**
  - Transitions: zoom (burger), melt (chicken), ripple (salad), iris (drinks).
  - Scenes: photo planes with Ken Burns, plus particles and floating photo cards.
- **Went wrong → fix:**
  - **Melt looked spiky:** smoother drip noise (`n1*0.3 + pow(n2,3)*0.55`).
  - **Zoom flash washed the frame out:** `pow(sin, 16) * 0.18`.
  - **The price sticker overlapped text,** because its `em` sizes followed its own font size. Fixed with px values.
  - **The toast peeked out when hidden:** added `visibility`.
  - **Photos were missing after a fast scroll:** scenes are now warmed during idle time.
  - **Bubble particles were grey balls:** they are now additive sprites.
  - **Overlaps on short screens:** a `max-height` media query.

## Halyard Freight (`apps/halyard`), 2026-09, Pattern A
- **Brief:** multimodal freight, with images from Gemini in Chrome.
- **Choices:** scan wipe transition, procedural kits (pallet, ULD, container), quote form in the finale.
- **Went wrong → fix:**
  - Kits looked flat; fixed with lower `environmentIntensity` and a tilt.
  - A net texture turned to haze; fixed with `alphaTest`.
  - Gemini downloads were dropped; fixed by hovering first and waiting about 15 s each.
