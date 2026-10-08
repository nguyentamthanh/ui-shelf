# Kibori — AI build prompt

You are working on **Kibori**, a responsive landing page for a Kyoto woodshop: eight interactive Three.js crafts, glowing fire transitions, Japanese typography, a workshop index and a commission finale. It is ThreeUI's `KiboriLandingPage` (Community/MIT, © Meng To — see `THREEUI_LICENSE`) mounted in a Next.js app. Keep the authored page intact; edit it deliberately.

## Tech stack
- Next.js 16 (App Router) · React 19 · TypeScript
- The page is one self-contained HTML document: `public/landing-pages/kibori.html` (≈1.1 MB of authored CSS + JavaScript, including the 3D crafts and fire shaders)
- Three.js **0.169.0** is loaded by the page itself through an import map from `unpkg.com` (keep network access, or self-host it and update the import map)
- Fonts (`*.woff2`), art (`art-*.svg`) and prints (`*.webp`) live in `public/landing-pages/kibori-assets/`
- `components/threeui/KiboriLandingPage.tsx` (ThreeUI source, unmodified) renders the page in a `sandbox="allow-scripts"` iframe and pauses it when off-screen or when the tab is hidden

> The sandboxed iframe has an opaque origin, so fonts and textures are cross-origin requests: `next.config.ts` sends `Access-Control-Allow-Origin: *` for `/landing-pages/*`. Keep that header (or the equivalent on your host).
> Next.js 16 has breaking changes vs. older versions — check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## Project structure
| Path | Purpose |
|---|---|
| `app/page.tsx` | Re-exports `screens/Landing.tsx` |
| `screens/Landing.tsx` | Configured usage: `<div className="shader-frame"><KiboriLandingPage /></div>` |
| `components/WebFrame.tsx` | Full-viewport container |
| `components/threeui/KiboriLandingPage.tsx` | ThreeUI component (unmodified) |
| `components/threeui/style.css` | Published `@designcodeio/threeui/style.css` |
| `components/threeui/threeui.css` | Raw source stylesheet, kept for reference — not imported |
| `public/landing-pages/kibori.html` | The authored page. Only change vs. ThreeUI's canonical file: its 17 CDN asset URLs point at `kibori-assets/` |
| `THREEUI_LICENSE` | MIT notice — keep it with the code |

## Typical tasks
- **Rebrand:** edit copy, craft names, prices and the commission form in `kibori.html`; replace prints in `kibori-assets/`.
- **Wire the commission finale:** point its form/CTA at your endpoint (email, CRM, Stripe payment link).
- **Port to React:** if asked, move sections into components gradually; keep each Three.js craft in its own client component and preserve the responsive breakpoints and reduced-motion handling.

## Rules
- Don't reformat or minify `kibori.html` unless the task requires it.
- Keep `THREEUI_LICENSE` and the CORS header for `/landing-pages/*`.
- Test at desktop (1440), tablet (820) and mobile (390) after any change.
