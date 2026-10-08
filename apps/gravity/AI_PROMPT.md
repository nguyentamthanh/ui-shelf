# Gravity — AI build prompt

You are working on **Gravity**, a one-page site for a fictional independent digital studio. Its centrepiece is a full-screen, real-time Three.js "gravity field" of glossy spheres. Scroll drives the field through four states:
1. it floats behind the hero;
2. it falls under gravity and bounces off the floor;
3. it reassembles into a heart;
4. it rushes past the camera.

The palette morphs cobalt → volt-lime → rose along the way. The cursor repels the spheres. A Studio Controls drawer swaps the hero palette.

## Tech stack
- Next.js 16 shell; the page itself is one file: `public/landing-pages/gravity.html` (HTML + CSS + one ES module)
- Three.js **0.160.0** via import map (unpkg). No other JS libraries: smooth scroll, reveals and the drawer are vanilla
- Fonts: Raleway (display), JetBrains Mono (labels), Space Grotesk (wordmark), Inter (body)
- Fully procedural: `SphereGeometry` + `MeshPhysicalMaterial` (glass and matte), no textures, models or env maps

> Next.js 16 has breaking changes vs. older versions — check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## How the page works
| Part | Where | What it does |
|---|---|---|
| Scroll → physics | `readProgress()` | `control.progress = scrollY / innerHeight` (0 hero, 1 drop, 2 heart, 3 release); background stage `> 1.55 → 2`, `> 0.7 → 1` |
| Smooth scroll | `glide()` / `scrollToY()` | wheel is intercepted and lerped at 0.09; anchor links glide too; native scroll elsewhere (touch, keys) |
| Field | `mountScene(ballColor)` | 96 spheres (54 under 768 px), Verlet-style collisions with 4 sub-steps, mode blends `heroF / dropF / shapeF / flyF`, heart targets by rejection sampling |
| Cursor | `mousePos` | repulsion radius 4.4, force 0.05, ×1.4 / ×1.7 while pressed, momentum boost `1 + speed × 3.2`; touch acts like the cursor while the finger is down |
| Loader | `tickLoader()` | eases to 92 % until the scene reports ready, then to 100 %, fades, sets `control.started` (fly-in) |
| Background | `.bg i.s0/.s1/.s2` | three gradient layers cross-faded by opacity (CSS cannot animate between gradients directly) |
| Drawer | `THEMES`, `selectTheme()` | rebuilds the whole scene with the new hero `ballColor` |
| Reveals | `.rv`, `.rise`, `.col` | IntersectionObserver, fade + rise + blur, 1.5 s `cubic-bezier(0.16,1,0.3,1)` |

Robustness: lost-context recovery (waits for `webglcontextrestored`, then falls back), `html.no-webgl` hides the canvas, `prefers-reduced-motion` turns off smooth scroll and reveals.

## Typical tasks
- **Real content:** replace the copy, nav targets and footer links; wire `hello@gravity.studio` to your address.
- **Other shapes:** add another implicit shape next to `inHeart` (logo, letter) and a new scroll band in the mode blends.
- **Performance:** on weak GPUs lower `ballCount`, turn off shadows or glass (`isGlass` probability).

## Rules
- Keep the physics constants and mode thresholds together. They are tuned as a set.
- Keep the canvas `pointer-events: none`; sections are `pointer-events: none` with `.pe` re-enabling text blocks so the field still gets the cursor.
- Test the full scroll at 1440 / 820 / 390, with the drawer, and with reduced motion.
