# Soda — AI build prompt

You are working on **Soda**, a full-viewport (no-scroll) 3D product hero for a fictional "Diet Soda". A 3D can tilts toward the cursor. Cherry and leaf models float with parallax and are pushed away by the pointer. Bubbles rise from the bottom. A two-card flavour carousel switches between "Diet Classic" (teal) and "Zero Lime" (blue) with a choreographed transition.

## Tech stack
- Next.js 16 shell (App Router) · the page itself is one file: `public/landing-pages/soda.html` (HTML + CSS + a classic script)
- [`<model-viewer>`](https://modelviewer.dev) (Google) for every 3D model, loaded from unpkg
- GSAP 3.12 (cdnjs) for the flavour transition
- Fonts: Galada (headlines), Inter (body), Manrope (nav), Outfit

> **Assets are hotlinked, not bundled.** The GLB models (can, cherry, blueberry, leaves), the can textures, the card PNGs and the bubble PNG load from `api.getlayers.ai/.../soda-14ff8a788d/`. Their licence is not stated, so they are not copied into this project or the download. Before shipping, replace them with assets you own (keep the same roles: can GLB with one base-colour texture slot, two base-colour JPGs, berry/leaf GLBs, two can PNGs, one bubble PNG) and update the URLs.

## How the page works
| Part | Where | What it does |
|---|---|---|
| Theme | `:root` `--bg-inner/mid/outer`, `body.blue-theme` | radial gradient; GSAP tweens the three CSS variables on flavour change |
| Can | `#product-model` | `cameraOrbit` is set every frame from the smoothed cursor (`x*40°`, `90 + y*20°`) plus `switchSpin` |
| Flavour switch | `switchFlavor()` | background tween → spin 0→360° with blur, swap base-colour texture at the peak, 360→720° settle with `back.out` |
| Berries | `.berry`, `animate()` | per-berry float, rotation and pointer repulsion (radius 400 px, strength 80); during a switch they implode to the centre, swap `src` cherry ↔ blueberry, then burst back to new random offsets |
| Parallax | `animate()` | foreground berries ×60, background berries ×−30, leaves ×−15 |
| Bubbles | `createBubble()` | one `<img>` every 400 ms, CSS `floatUpImg`, removed when done |

## Typical tasks
- **Own assets:** swap the hotlinked URLs (see note above).
- **More flavours:** add a card with `data-flavor`, a theme block, a texture in the `load` handler and a berry model; generalise the two-way `if` in `switchFlavor()` into a lookup table.
- **Shop:** wire "Shop Now" / card prices to a cart or checkout.
- **Mobile:** the original spec only has a 1200 px breakpoint and the page does not scroll; on phones, stack the columns and allow scroll if you add content.

## Rules
- Keep the page no-scroll unless you redesign the layout.
- Keep the `isSwitching` guard; the berry loop pauses while GSAP owns their transforms.
- Test pointer repulsion and the flavour switch in both directions after any change.
