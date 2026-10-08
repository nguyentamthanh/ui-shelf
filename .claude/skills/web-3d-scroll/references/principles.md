# Principles of a 3D scroll page

Distilled from the pages built in this repo:
- **Kibori** and **Kage**: the ThreeUI references.
- **Hikari**: the skill's starter.
- **Halyard Freight**: logistics, procedural kits, scanner transition.
- **Crisp & Co.**: food, photo stage, four transitions.
- **Tideline**: logistics from a reference video, scissored views.
- **Soda**: a model-viewer product hero.
- **Gravity**: a physics field, built from a recreate spec.
- **Ascend**: a SaaS page over a WebGL planet, built from a recreate spec.
- **Baseline**: an editorial spring-motion page without WebGL, built from a recreate spec.
- **Lumora**: the same family with a canvas cursor-reveal hero, built from a recreate spec.

`builds.md` has one entry per build with its choices and bugs. Read this file before designing a new page. Read `architecture.md` for the code anatomy and `transitions.md` for the transition catalog.

## Page patterns

| Pattern | Hero | Built with | Example |
|---|---|---|---|
| **A. Stage + Track** | one 3D object per chapter | fixed canvas, `#track` spacer, a scene per chapter, transition shader | Kibori, Halyard, the starter |
| **B. Scroll story** | the place and the copy | normal sections, one backdrop scene with camera keyframes, foreground cut-outs sliding in | Kage |
| **C. Image stage** | full-bleed photography | Pattern A's engine, but each scene is a photo plane (Ken Burns + parallax), with procedural particles and floating photo cards in front | Crisp & Co. |
| **D. Scroll story with 3D inserts** | a normal page with several 3D moments | one fixed transparent canvas; each section reserves a `.view` box and the loop renders that view's scene into a scissored viewport while it is on screen; sticky sections scrub the 3D with scroll | Tideline |
| **E. Scroll-driven single scene** | one living thing behind the whole page: a simulation (spheres, particles) or a hero object (planet, product) | one fixed canvas and **one** scene that never switches. Scroll progress either blends behaviour modes (float → fall → form a shape → fly past) or moves the object through keyframes (`STOPS_X/Y/S` + smoothstep, damped). Normal glass sections scroll over it | Gravity (field), Ascend (planet) |

How to pick:
- **A** when the product has a shape: objects, crafts, hardware, freight.
- **B** for places and stories with a lot of copy.
- **C** when the product is best sold by photographs: food, drinks, fashion, interiors, travel. Also pick C when the user wants *many beautiful images*.
- **D** when the page is mostly content (services, numbers, forms) with a few 3D highlights.
- **E** for studios, agencies, tech brands, SaaS and portfolios:
  - an abstract, playful identity: particles, spheres, ribbons or fluids that react to the cursor;
  - or one iconic object (a planet for "global", a product) that the whole page orbits.

**F. Editorial motion page (no WebGL)** — Baseline:
- Photo-led sections framed as rounded cards against a thin page inset.
- Oversized type revealed through clip masks; spring-based in-view, hover and parallax motion; a loader curtain that gates the hero.
- Lenis is the only library. Optional signature effects without WebGL: a canvas cursor-reveal hero (Lumora), a counted loader.
- Choose F when the brand wants motion and polish but not 3D (clubs, studios, events, services), or for pages that must stay light on weak phones.

Not a scroll page: a **single-screen product hero** (Soda) uses `<model-viewer>` for GLB models, with GSAP for the switch choreography. It suits one product with variants (flavours, colours). Pick it only when the user wants no scrolling.

## The principles

1. **One stage.** Use a single `WebGLRenderer` for the whole page. Chapters are scenes rendered into two targets and composited by one transition shader. No canvas per section.
2. **Chapters are data.** Copy lives in `<section class="chapter" data-…>`. The script reads `data-scene`, `data-plate`, `data-transition` and similar attributes. Adding a chapter means adding markup, not code.
3. **Hold, then move.** Each scroll step holds still for about half its length (`HOLD`), then transitions. Copy fades in just after the chapter arrives (`d - 0.15`) and is gone before the next one lands.
4. **Alternate sides.** Copy left and object right, then swap (`.right`). On portrait screens the object goes up, the copy goes to the bottom, and the side rail and nav collapse.
5. **Design images for the layout.**
   - Every plate prompt names where the hero sits, the empty side, and a dark bottom third.
   - Images never contain text.
   - Review them on a contact sheet before wiring them in.
6. **Copy is HTML, always.** Headings, prices and stats stay in the DOM, so they are accessible, translatable and crisp. Use the photo or 3D only for atmosphere and product.
7. **The finale is a normal page.** After the track comes a normal-flow section: catalog or menu, CTA, form, footer. The stage fades out and stops rendering. The header turns solid (`.bar.solid`) so copy does not run under it.
8. **The user picks the transition.** Ask with AskUserQuestion (multi-select). Map each chosen transition to the chapter it suits best (`data-transition`), and point `uCenter` at the hero.
9. **Performance is part of the design.**
   - Clamp the pixel ratio: ≤ 2 on desktop, ≤ 1.5 on mobile.
   - Build scenes lazily, one ahead, and warm their shaders with `compileAsync`.
   - Pause when the tab is hidden. Skip GPU work while the finale covers the stage.
   - Use InstancedMesh for particles. Keep page assets ≤ 3–5 MB, with WebP at about q80.
10. **Fail soft.**
    - The page must still work in these cases: no WebGL, a CDN timeout (8 s safety net), lost context, no JS (`<noscript>`), reduced motion (crossfade, no idle motion, render on change).
    - Clamp `dt` to `[0, 0.05]` and clamp every index derived from scroll.
11. **Colour discipline.**
    - Object pages (A) use ACES tone mapping with an HDR accent glow.
    - Photo pages (C) use `NoToneMapping` and `toneMapped:false` on photo planes, so the food looks like the photograph.
    - On lit kits, lower `scene.environmentIntensity` (about 0.55) so the key and rim lights carve the forms.
12. **Verify like a user.** Scroll every step and screenshot mid-transition. Click every link. Check no horizontal overflow at 375 px, the fallback layout, and a clean console. Finally run `tsc` and `build`. Say what could not be checked, for example real-device smoothness or reduced motion.

## Lessons from the builds

| Problem | Fix |
|---|---|
| A procedural object looks flat, with every face the same tone | Lower `environmentIntensity`, tilt the object towards the camera, vary the tint per instance |
| A thin-line texture (net, grid) turns into a pastel haze | Draw thicker lines and use `alphaTest: 0.5` instead of `transparent` |
| The loop crashes with `els[-1]` | Clamp `dt`: rAF timestamps can be earlier than the `performance.now()` taken in `play()` |
| `step` is 0 before layout, so the index is NaN | `Math.max(1, track.offsetHeight / M)` and `scrollY / step \|\| 0` |
| The fallback layout keeps inline opacity from the loop | Use `!important` in the `html.no-webgl` rules |
| Copy runs under the fixed header in the finale | Toggle `.bar.solid` once the finale's top passes the bar |
| Template `.ts`/`.tsx` files get type-checked by Next | Name skill templates `*.tpl` |
| A section's 3D shows a stale frame from another scene | A local mesh in a view builder shadowed an outer DOM variable (`const road = new THREE.Mesh…` vs the `road` section), so `progress()` threw on every frame. Don't reuse outer names inside builders, and wrap each view's update and render in `try/catch` |
| Copy sits under the canvas in sticky sections | `position: sticky` always creates a stacking context, so give `.stick` a `z-index` above the canvas |
| "Web page caused context loss and was blocked" | After a GPU reset, Chrome blocks WebGL for the page, and eventually for the whole browser pane. On `webglcontextlost`, `preventDefault()` and wait about 2 s for `webglcontextrestored` before switching to the fallback. Test on a fresh origin (`127.0.0.x`) or in the user's real browser |
| A software GPU (SwiftShader, llvmpipe) chokes on MSAA, shadows and several views | Probe `WEBGL_debug_renderer_info` once (then `loseContext()` the probe) and use a LITE path: no MSAA, no shadows, pixel ratio 1. Skip views that are only a sliver on screen |
| Scaffold piped into `Select-Object -First` dies half-way | Fixed in `scaffold.mjs`: it prints once at the end and ignores EPIPE. Still don't truncate it. For spec-built pages use `--spec` (no starter, no `images.json`, no asset folder) |
| The melt transition looks spiky and the zoom flash washes the frame out | Smooth the drip noise (`n1*0.3 + pow(n2,3)*0.55`) and keep the flash short and weak (`pow(sin,16)*0.18`). Both are already fixed in the lab's GLSL; tune by eye in `transitions-lab.html` |
| Photos are missing after a fast scroll (Pattern C) | Warm every scene during idle time (`requestIdleCallback`), not only the next one |
| Bubbles, drops or sparks render as grey balls | Use additive sprites (a radial-gradient canvas texture, `AdditiveBlending`, `depthWrite:false`), not lit spheres |
| A badge or sticker sized in `em` overlaps the text | `em` follows the element's own (large) font size. Size decorations in px or `rem` |
| A hidden toast or drawer peeks out at the edge | Pair the `transform`/`opacity` hide with `visibility:hidden` |
| An oversized hero element (135vw can) pans the page sideways on phones | `html, body { overflow: clip }`. `overflow:hidden` on body alone still lets mobile browsers pan |
| `100vh` hero is cut off by the mobile toolbar | `height: 100vh; height: 100dvh;` |
| A pasted spec's breakpoints overflow (`nowrap` 90px h1 from 768px; a `12.5vw` nowrap headline that is 102vw wide in the real font) | Measure `scrollWidth / fontSize` in the real font (the em-width of the line). Keep the spec's value where it fits, otherwise cap it: `min(12.5vw, (100vw − paddings) / emWidth)`, or clamp + wrap. Tell the user what deviated |
| A `13rem` watermark word crops to a few letters on phones, because the adaptive rem is only 4.44vw there | Cap decorative giant type by the viewport: `font-size: min(13rem, 24vw)` (about the width of a 6-letter bold word) |
| The overlap check reports odd rects for a card wrapped in an inline `<a>` | Make link wrappers `display:block` when they wrap block content |
| Giant words in `justify-content: space-between` rows touch on phones | Add a minimum `column-gap` (≈ .25em), and check every carousel slide's word pair at 360px |
| In-view, hover, parallax and static CSS transforms on one element overwrite each other | One transform owner per element: the outer wrapper takes static/CSS transforms (centering, rotate) or parallax, the next one the in-view spring, the inner one the hover spring |
| The first frame freezes for a long time with `MeshPhysicalMaterial` transmission and soft shadows | Compile before showing: `await renderer.compileAsync(scene, camera)` while the loader holds at about 90 %. On weak GPUs (LITE probe) drop transmission, shadows ≤ 1024 and about 40 % fewer bodies |
| Swapping a theme leaks WebGL contexts | Tear the old scene down fully: `dispose()` geometries, materials and the renderer, call `forceContextLoss()`, remove the canvas, then mount the new one |
| Touch devices never "leave" the field, so the repel force sticks | On `pointerup` / `pointercancel` (non-mouse), park the pointer far off-screen. Map `touchstart` / `touchmove` to the same pointer |
| The canvas steals clicks, or the text blocks the cursor | Give the canvas `pointer-events:none` and listen on `window`. Give sections `pointer-events:none` and re-enable them on text and buttons (`.pe`) |
| Gradient backgrounds won't animate between stages | Stack one layer per stage and cross-fade them by `opacity` |
| The copy stays invisible when a CDN module fails (`[data-reveal]` starts at opacity 0) | Run the reveal observer in a classic `<script>`, separate from the Three.js/Lenis modules. Load modules with `await import()` inside `try`, and fall back on failure. A classic script can `import('lenis')` too, because bare specifiers resolve through the import map |
| Multi-composer setups (several EffectComposers on camera layers) render an object washed out, unlit, or showing through another | Lights are filtered by camera layers too, so put each light on the layers of the objects it lights. Objects that must occlude each other must share a pass, because each composer has its own depth buffer. Only the passes with a `GammaCorrectionShader` get sRGB. Write the mapping down as a `LAYER_OF` table |
| A render-target texture wired into a `ShaderPass` stays black | `ShaderPass` clones its uniforms, textures included. Assign `pass.uniforms.x.value = composer.renderTarget1.texture` after constructing the pass |
| Shader warm-up misses some materials | `renderer.compile()` / `compileAsync()` skip invisible objects. Make them visible first, then compile |

## Building from a recreate spec (a long pasted prompt)
- Follow the spec exactly: constants, thresholds, copy, fonts and library versions. Don't "improve" tuned numbers.
- **What you may add** (and list in the report), because these specs routinely skip them:
  - the missing breakpoints
  - touch input
  - lost-context handling
  - a reduced-motion path
  - a no-WebGL fallback, plus an 8 s safety timer
  - reveal code that does not depend on the CDN modules
  - shader warm-up
  - a pixel-ratio cap (most specs say `setPixelRatio(devicePixelRatio)`)
  - the debug hooks: `?nogl`, `jump(p)`, `__stage`
- **When the spec leaves a wiring detail open** (which layer an object renders in, which texture feeds which pass), choose what the spec's other hints imply. Light layers, `depthTest` flags and gamma passes are such hints. Write the choice down as a named table and mention it in the report.
- **Third-party assets the spec hotlinks** (GLB files, textures): keep them hotlinked and don't bundle them, since their licence is unknown. Note this in AI_PROMPT.md, and flag any real-brand marks for replacement.
- Still run the full verification. Specs are usually written for a single 1440px screen.

## Verification toolkit
- **Layout at many sizes:** use `templates/resp-harness.html`.
  1. Copy it to `public/_resp.html` and open `/_resp.html?src=/landing-pages/<slug>.html`.
  2. It renders the page in iframes at 8 real sizes and reports horizontal overflow and overlaps for each one.
  3. Delete it afterwards.
  4. This is more reliable than `resize_window`, whose screenshots are mis-scaled at large emulated sizes.
- **WebGL and performance:** use the user's real browser (Claude in Chrome).
  - A tab in the Claude group stays hidden, with rAF and videos paused, until the user brings it forward. Ask once, then do everything in a few batched calls.
  - Keep `javascript_tool` probes light. A heavy page can freeze the tab, and the probe then times out.
- **Browser-pane quirks:**
  - When the app window is minimised, the pane's viewport is 0×0.
  - After a context loss, the pane may block WebGL for the origin. Test on `127.0.0.x` instead.
- Expose a small debug handle (`window.__stage`, `window.__gravity = { control }`) so you can set progress and read state directly.
  - Add a `jump(p)` that snaps the scene to scroll progress `p`, skipping damping and the entrance. The pane's tab often reports `document.hidden` and runs rAF at about 1 fps, so damped motion never settles before a screenshot.
- **`?nogl` flag:** add one to every page. It forces the no-WebGL layout, so the 8-frame harness can measure layout without opening 8 WebGL contexts, which can get WebGL blocked.
  - Run the harness as `/_resp.html?src=/landing-pages/<slug>.html%3Fnogl`.
- **Spring/in-view pages in the pane:** springs barely move at ~1 fps. For screenshots, force the end state (`[data-iv]` → `opacity:1; transform:none`, add `.on` to the text reveals). Add a `?noloader` flag so the harness skips the curtain.
- **Console in the pane:** messages pile up across navigations of the same tab. To find a 404, read `read_network_requests` or `performance.getEntriesByType('resource')`, not the console count.
- **Dev-server origins:** `127.0.0.x` origins are fine for static `/landing-pages/*.html`. The Next dev server returns 404 for app routes (`/ui`, `/demo`) on non-localhost origins, so check those on `localhost`.
- Watching a reel in the user's browser: the reel URL (`facebook.com/reel/<id>`) loads where `/watch` stalls. A tab in the Claude group is "hidden" until the user brings it forward, and hidden videos never load. Once loaded, `video.currentTime = t` plus a zoomed screenshot gives one frame per second of the reel.
- Reproduce the **structure, motion and art direction**, never the reference's brand: no real company name, logo, copy, people or photos. Use a fictional brand with original copy and generated images, and say so in the footer ("Demo page — fictional company").

## Gemini through the Chrome app (no API key)

- Generate in one chat and say "Create a new, separate image in a 16:9 …" each time.
  - Wait about 20 s per image.
  - If the prompt box shows the landing page again, the prompt was not sent; send it again.
- The download button (top-right of the image) only appears on hover.
  - A full-size download takes about 10–20 s, and clicks made during a download are dropped. Hover, click, wait, then go to the next image.
- Downloads are named `Gemini_Generated_Image_*.png`.
  - Note the time before you start.
  - Download in the manifest's order, then run `scripts/import-downloads.mjs --since <time> --ids …`.
- App images carry a small ✦ mark in the bottom-right corner, plus the invisible SynthID.
  - Do not remove the ✦ unless the user explicitly asks.
  - Prefer full-frame photos over cut-outs when using app images.
  - The API (`GEMINI_API_KEY`) produces images without the ✦.
- Full-size downloads are about 2752×1536 and 6–8 MB each. `--from-raw` turns them into 60–150 KB WebPs.
