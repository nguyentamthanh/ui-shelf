# Architecture of a 3D scroll page

Distilled from the two ThreeUI pages in this repo — **Kibori** (`apps/kibori/public/landing-pages/kibori.html`) and **Kage** (`apps/kage/public/landing-pages/kage.html`) — and implemented in `templates/starter.html`.
Read the real pages for depth: grep them for `IntersectionObserver`, `visibilitychange`, `prefers-reduced-motion`, `setPixelRatio`, `data-cam`, `data-fg-in`, `class="chapter`.

## Pick a pattern

| | **A. Stage + Track** (Kibori, the starter) | **B. Scroll story** (Kage) |
|---|---|---|
| Scroll | An empty `#track` spacer (`N × 100svh`) is scrolled; the canvas stays `position: fixed` | Normal document sections (`<section data-cam="i">`) with real content height |
| 3D | One scene per chapter, swapped through a full-screen transition shader | One persistent backdrop scene; the camera moves between keyframes as sections pass |
| Copy | Fixed overlay `.chapter` blocks, opacity/translate driven by scroll position | In-flow text with reveal-on-enter (`data-rv`, masked line reveals) |
| Images | Backdrop plates behind each object | Foreground cut-outs (`data-fg-in="left|right"`) slide in over the 3D, plus card photos |
| Best for | Product/craft showcases: 4–8 hero objects, one at a time | Places, stories, brands with a lot of copy, editorial pages |
| Feel | Cinematic, slideshow-like, strong transitions | Continuous, layered, parallax depth |

Both end in a normal-flow **finale** (index/catalog, CTA, form, footer).

## Shared rules (both pages do all of these)

**Shape**
- One self-contained HTML file at `public/landing-pages/<slug>.html` + one asset folder `<slug>-assets/`. Relative asset URLs only.
- Three.js pinned through an import map (`three@0.169.0` on unpkg; Kage self-hosts `three.min.js`). Addons via `"three/addons/"`.
- A single `WebGLRenderer` for the main stage. Small extra effects (Kage's "peek" cloth, Kibori's intro worker) get their own canvas **only while on screen**.

**Performance**
- `renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2))`.
- Pause everything on `document.hidden` (`visibilitychange`) and when a canvas leaves the viewport (`IntersectionObserver`). Kage stops its rAF loop entirely when idle (`running = false` once the motion settles).
- Build scenes lazily, one step ahead; warm shaders with `renderer.compileAsync(scene, camera)` before a transition needs them.
- Images: `loading="lazy" decoding="async"` with explicit `width`/`height` for in-flow `<img>`; WebP; plates ≤ ~300 KB, total page assets ≤ ~5 MB.
- Skip GPU work when the stage is fully covered (finale), and keep the main thread free on scroll (passive listeners, read `scrollY` once per frame, write styles only when values change).

**Motion**
- Smooth the scroll value (`s += (target - s) * (1 - exp(-dt * k))`), clamp `dt` to `[0, 0.05]` (rAF timestamps can precede `performance.now()`), and clamp every index you derive from it.
- Each chapter **holds** before transitioning (`HOLD ≈ 0.5` of the step) so people can read.
- `prefers-reduced-motion: reduce` → no smoothing, no burn (plain crossfade), no idle animation, render only on change; CSS reveals become instant.

**Responsive**
- Desktop: copy on one side, object on the other (alternate with `.right`).
- Portrait/mobile (`aspect < 0.9` or `< 768px`): object up top and smaller, copy at the bottom, nav reduced to brand + CTA, rail hidden; Kage swaps to a burger drawer.
- Use `svh` for scroll lengths, `lvh` for the fixed canvas (no resize jump when the URL bar moves), `env(safe-area-inset-*)` at the edges.
- No horizontal overflow at 390 px (`overflow-x: clip` on `body`). Check `document.documentElement.scrollWidth === innerWidth`.

**Robustness**
- WebGL creation in `try/catch`; on failure (or CDN timeout, or `webglcontextlost`) switch to `html.no-webgl`: stacked chapters with their plates as backgrounds. Fallback CSS uses `!important` to beat inline styles the loop may have written.
- `<noscript>` gives the same stacked layout.
- Navigation links use `data-go` and scroll to the chapter's position in the track (`(i + 0.15) × step`), not to the fixed element.

## Pattern A in code (starter.html)

```
canvas#stage (fixed)            ← renderer, one scene per chapter
div.chapters (fixed overlay)    ← <section class="chapter" data-scene data-material data-tint data-tilt data-plate>
div#track (N × 100svh)          ← scroll length
section.finale (normal flow)    ← stage fades out as it arrives
```
Per frame: `s = scrollY / step` → `from = floor(s)`, `frac = s - from`, `mix = smoothstep(HOLD, 1, frac)` → render chapter `from` into `rtA`, chapter `from+1` into `rtB` (only while `mix > 0`) → composite shader → overlay opacity `1 - |s - i - 0.15| / 0.45`.

Transition shader options (swap the body of the `post` fragment shader):
- **Fire burn** (default): fbm noise + vertical bias as a threshold, charred edge, HDR ember colour added before tone mapping.
- **Ink bleed**: same threshold, no glow, dark edge `mix(a, ink, edge)`; slower noise.
- **Wipe/curtain**: threshold = `vUv.x` (+ small noise), soft edge.
- **Glass ripple**: sample A with UVs offset by `sin(dist * 40 - uMix * 20) * (1 - uMix) * 0.02`, then crossfade.

## Pattern B in code (Kage)

```html
<section class="sec" id="gate" data-cam="1">
  <div class="fg" data-fg="gate" aria-hidden="true">
    <span class="fg-el fg-wall" data-fg-in="left"><img src="<slug>-assets/fg/wall.webp" width="1536" height="884" loading="lazy" decoding="async" alt=""></span>
  </div>
  <h2 class="display"><span class="mask-line"><span>Line one</span></span>…</h2>
  <p data-rv="up">…</p>
</section>
```
- Camera keyframes: one `{ pos, target, fov }` per `data-cam`. Per frame, find the section pair around the viewport centre, compute `t` from their offsets, ease, and lerp camera position and target.
- Foreground cut-outs: translateX from ±40 vw to 0 as the section enters (progress from its bounding rect), slight parallax on the y axis; transparent WebP from the chroma-key pipeline.
- Reveals: `IntersectionObserver` adds `.in`; `.mask-line > span` translates from 110% to 0 with staggered `transition-delay`.

## Upgrading the placeholders
- Real models: `GLTFLoader` (+ `DRACOLoader` / `KTX2Loader`) from `three/addons/`; `.glb` ≤ 2 MB each, normalise scale/centre on load, reuse the chapter's `group`.
- Textured materials: Gemini 1:1 seamless textures → `map`, plus `roughness` from a greyscale variant; set `colorSpace = SRGBColorSpace` on colour maps only.
- Particles that rise: move them in a `ShaderMaterial` vertex shader (`mod(position.y + uTime * speed, height)`) rather than updating buffers on the CPU.
