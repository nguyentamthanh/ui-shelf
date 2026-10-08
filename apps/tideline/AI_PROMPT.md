# Tideline — AI build prompt

You are working on **Tideline**, a responsive, high-end scroll website for a fictional Southeast Asian freight forwarder. It moves from a dark hero to light content sections and back to a dark call to action. Three procedural 3D scenes appear along the way. All copy, brand and people are fictional.

## Tech stack
- Next.js 16 (App Router) · React 19 · TypeScript — only a thin shell; the page is `public/landing-pages/tideline.html`
- Three.js **0.169.0** through the page's import map (unpkg)
- Fonts: Archivo (variable width, display) and Inter (body), from Google Fonts
- Photos in `public/landing-pages/tideline-assets/` were generated with Gemini (`images.json`): aerial container ship, highway interchange, a fictional customer portrait

> Next.js 16 has breaking changes vs. older versions — check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## How the page works
| Part | Where | What it does |
|---|---|---|
| One canvas, many views | `#gl` + `.view[data-view]` | a single fixed WebGL canvas; each frame, every visible `.view` gets a scissored viewport and its own scene/camera (`views` in `start()`) |
| Globe hero | `globeView()`, `.hero` (230vh, sticky) | dotted continents, blue fresnel atmosphere, orange rim, routes with pulses; scroll swings it to the centre and grows it, then a blue wash and a white-out hand over to the light sections |
| Statement + numbers | `.intro` | two-tone headline, image card, counters (`data-count`) |
| Yard | `stackerView()`, `.yard` (260vh, sticky) | procedural reach stacker lifts a container onto the stack as you scroll; steps 01–03 highlight in sync |
| Road | `truckView()`, `.road` | a truck with a 40′ box drives across the dark band, wheels rolling with distance |
| Proof | `.proof` | three columns; the middle panel is a shipment timeline that fills as you scroll |
| Ocean | `.ocean` | full-bleed aerial photo with a scroll push-in |
| Voice / CTA | `.voice`, `.cta` | testimonial and a UI-only quote form (toast, nothing is sent) |

Robustness: a software-GPU path (`LITE`: no MSAA, no shadows, pixel ratio 1), lost-context recovery (waits for `webglcontextrestored` before falling back), per-view `try/catch`, `html.no-webgl` fallback, reduced-motion support. Debug: `?views=globe,truck` renders only those views.

## Typical tasks
- **Real quotes:** post `#quote` to your API or CRM and show real states.
- **Real tracking:** feed the timeline (`.tl li`) and the globe routes (`P`, `routes`) from your shipment data.
- **Real models:** swap `stackerView` / `truckView` geometry for `.glb` files (GLTFLoader + DRACOLoader), keep the scroll mapping.
- **Rebrand:** tokens in `:root`, copy, ports, stats; regenerate photos from `images.json`.

## Rules
- Keep one renderer; add new 3D sections as another `.view` + view object, not another canvas.
- Never shadow outer variables inside view builders (a local `road` mesh once broke the road section's progress).
- Copy stays in HTML, no text in images. Test at 1440 / 820 / 390, with reduced motion, and without WebGL.
