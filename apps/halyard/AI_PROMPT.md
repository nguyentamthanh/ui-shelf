# Halyard Freight — AI build prompt

You are working on **Halyard Freight**, a responsive 3D scroll landing page for a multimodal freight forwarder (fictional brand). A fixed Three.js stage shows one procedural scene per scroll step — ocean containers, a road pallet, an air-cargo ULD and a live-tracking globe — swapped by a barcode-scanner sweep, with HTML copy layered on top and a normal-flow finale (stats, services, quote form). Keep the page's structure and performance rules intact; edit it deliberately.

## Tech stack
- Next.js 16 (App Router) · React 19 · TypeScript — only a thin shell
- The page is one self-contained HTML document: `public/landing-pages/halyard.html` (CSS + an ES-module script)
- Three.js **0.169.0** loads through the page's import map from `unpkg.com` (keep network access, or self-host it and update the import map)
- Fonts from Google Fonts: Archivo (variable width, display), IBM Plex Mono (labels), Inter (body)
- Backdrop plates in `public/landing-pages/halyard-assets/` were generated with Gemini from `images.json` (night port, highway, cargo apron, Earth at night). All 3D objects are procedural — no model files
- `components/ScrollLanding.tsx` shows the page in a full-bleed iframe

> Next.js 16 has breaking changes vs. older versions — check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## How the page works
| Part | Where | What it does |
|---|---|---|
| Tokens | `:root` | navy `--bg`, safety-orange `--accent`, fonts, padding |
| Chapters | `<section class="chapter" data-scene data-plate>` | intro + Ocean / Road / Air / Tracking copy; `.right` alternates sides |
| Kits | `KITS.containers / pallet / uld / globe` | each returns `{ object, spin, update? }`; textures are drawn on canvases (corrugation, doors, cardboard, wood, cargo net) |
| Intro | `buildIntro` | floor grid + instanced light streaks like traffic at night |
| Globe | `KITS.globe` | fibonacci dot "continents", fresnel atmosphere, Bézier routes between ports with pulses (`ports`, `routes`) |
| Transition | `post` ShaderMaterial | banded scan line sweeps left→right revealing the next chapter; crossfade under reduced motion |
| Finale | `.finale` | stats, four services with transit times and "from" prices, quote form |
| Quote form | `#quote-form` | **UI only** — validates origin/destination and shows a demo confirmation; nothing is sent |
| Fallback | `html.no-webgl` | stacked chapters with plates when WebGL or the CDN is unavailable |

## Typical tasks
- **Connect the quote form:** POST the form to your API (route handler, CRM, email service), show real states (sending / sent / error) in `.ok`.
- **Real tracking:** replace the static `routes` with live shipments; feed positions into the pulses.
- **Rebrand:** change tokens, copy, port codes, stats and prices; regenerate plates with `images.json`.
- **Real models:** swap a kit for a `.glb` (GLTFLoader + DRACOLoader from `three/addons/`), ≤ 2 MB each.

## Rules
- One WebGLRenderer; pixel ratio clamped (≤ 2 desktop, ≤ 1.5 mobile); pause on `visibilitychange`.
- No text or logos inside images or textures — all copy is HTML.
- Respect `prefers-reduced-motion`; keep the no-WebGL fallback working.
- No horizontal scroll at any width. Test at desktop (1440), tablet (820) and mobile (390) after every change.
