# Crisp & Co. — AI build prompt

You are working on **Crisp & Co.**, a responsive, photo-led 3D scroll landing page for a fictional fast-casual restaurant (burgers, fried chicken, salads, sides). It follows **Pattern C — image stage**: each scroll step is a full-bleed food photograph rendered in Three.js (Ken Burns push-in, pointer parallax) with procedural particles and floating photo cards in front, and chapters are swapped by four different transition shaders. After the scroll comes a normal page: photo marquee, filterable menu with a UI-only cart, ordering band and footer.

## Tech stack
- Next.js 16 (App Router) · React 19 · TypeScript — only a thin shell
- The page is one self-contained HTML document: `public/landing-pages/crisp.html` (CSS + an ES-module script)
- Three.js **0.169.0** loads through the page's import map from `unpkg.com`
- Fonts from Google Fonts: Bricolage Grotesque (display) and DM Sans (body)
- Photos in `public/landing-pages/crisp-assets/` were generated with Gemini from `images.json`: 5 heroes (`h0`–`h4`, 16:9), 6 detail cards (4:5), 8 menu shots (`m-*`, 1:1). They carry Gemini's small ✦ mark
- `components/ScrollLanding.tsx` shows the page in a full-bleed iframe

> Next.js 16 has breaking changes vs. older versions — check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## How the page works
| Part | Where | What it does |
|---|---|---|
| Chapters | `<section class="chapter" data-plate data-focus data-particles data-cards data-transition>` | intro, SMASH, CRUNCH, FRESH, SIP — copy, price sticker, meta |
| Photo stage | `buildPhoto()` | cover-fit photo at z = -4 kept centred on `data-focus`, Ken Burns, parallax; `NoToneMapping` keeps colours exact |
| Particles | `PARTICLES` | instanced sesame / crumbs / leaves / drops / bubbles / ice, falling or rising, pushed by scroll |
| Photo cards | `card()` | cream-framed detail photos floating in depth; one on phones |
| Transitions | `TX = ['zoom','melt','ripple','iris']` | GLSL from the skill's transitions lab; each chapter picks one with `data-transition`, starting at the food (`uCenter`) |
| Menu | `.dish[data-cat][data-name][data-price]` | filter chips, "Add +" increments the header cart, toast feedback |
| Order | `[data-order]` | **demo only** — shows a toast with the cart total; nothing is sent |
| Fallback | `html.no-webgl` | stacked chapters with their photos when WebGL or the CDN is unavailable |

## Typical tasks
- **Real ordering:** replace the in-memory `cart` with your store (or a commerce backend), add a cart drawer, and send `[data-order]` to checkout (Stripe, Shopify, or the POS your restaurant uses).
- **Menu from a CMS/API:** render `.dish` cards from data; keep `data-cat`, `data-name`, `data-price` so filtering and the cart keep working.
- **New dish chapter:** add a `.chapter` with its photo, particles, cards and a transition from the skill's catalog (paste the `tx_*` function and add it to `TX`).
- **Rebrand:** change tokens, copy and prices; regenerate photos with `images.json`.

## Rules
- One WebGLRenderer; pixel ratio clamped (≤ 2 desktop, ≤ 1.5 mobile); pause on `visibilitychange`.
- Never put text in photos — prices and names are HTML.
- Respect `prefers-reduced-motion` (crossfade, static marquee) and keep the no-WebGL fallback.
- No horizontal scroll at any width. Test at desktop (1440), tablet (820) and mobile (390).
