# __NAME__ — AI build prompt

You are working on **__NAME__**, a responsive 3D scroll landing page: a fixed Three.js stage, one scroll step per chapter, a shader transition between chapters, HTML copy layered on top, and a normal-flow finale with the call to action. It is mounted in a small Next.js app. Keep the page's structure and performance rules intact; edit it deliberately.

## Tech stack
- Next.js 16 (App Router) · React 19 · TypeScript — only a thin shell
- The page is one self-contained HTML document: `public/landing-pages/__SLUG__.html` (CSS + an ES-module script)
- Three.js **0.169.0** loads through the page's import map from `unpkg.com` (keep network access, or self-host it and update the import map)
- Images (plates, cut-outs) live in `public/landing-pages/__SLUG__-assets/`; they were generated with Gemini from `images.json`
- `components/ScrollLanding.tsx` shows the page in a full-bleed iframe

> Next.js 16 has breaking changes vs. older versions — check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## How the page works
| Part | Where | What it does |
|---|---|---|
| Tokens | `:root` in the `<style>` | colours, fonts, padding — change the look here first |
| Chapters | `<section class="chapter">` | copy for each scroll step; `data-scene`, `data-material`, `data-tint`, `data-tilt`, `data-plate` choose the 3D content |
| Track | `#track` | empty spacer, `chapters × 100svh` tall — it gives the scroll its length |
| Scene kit | `SHAPES`, `MATERIALS`, `buildIntro`, `buildObject` | what each chapter renders; scenes are built lazily, one step ahead |
| Transition | `post` ShaderMaterial | burns chapter A into B with an ember edge (`HOLD` = how long each chapter holds still); crossfade under reduced motion |
| Finale | `.finale` | normal document flow; the stage fades out as it scrolls in |
| Fallback | `html.no-webgl` | stacked chapters with plates when WebGL or the CDN is unavailable |

## Typical tasks
- **Rebrand:** edit tokens, copy, chapter data attributes and the finale; regenerate plates (`images.json`).
- **Real 3D models:** add `"three/addons/"` loaders (GLTFLoader + DRACOLoader), load `.glb` files from the assets folder inside `buildObject`, keep each under ~2 MB.
- **Wire the call to action:** point the finale buttons/form at your endpoint (email, CRM, Stripe payment link, booking tool).
- **Port to React:** if asked, keep the stage in one client component with a single renderer, and keep chapters as data.

## Rules
- One WebGLRenderer for the whole page; pixel ratio clamped (≤ 2 desktop, ≤ 1.5 mobile); pause on `visibilitychange`.
- Never put text inside images — all copy is HTML.
- Respect `prefers-reduced-motion`; keep the no-WebGL fallback working.
- No horizontal scroll at any width. Test at desktop (1440), tablet (820) and mobile (390) after every change.
