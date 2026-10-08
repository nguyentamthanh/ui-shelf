# Chapter transitions

The transition is the signature of a 3D scroll page, so **the user chooses it** (SKILL.md → step 2). The canonical GLSL lives in `templates/transitions-lab.html` (`<script id="tx-lib">`). Open the lab to preview every transition on two sample images, or on the page's own plates:
```
cp .claude/skills/web-3d-scroll/templates/transitions-lab.html public/transitions-lab.html
→ http://localhost:3000/transitions-lab.html?kind=melt&a=landing-pages/<slug>-assets/h1.webp&b=landing-pages/<slug>-assets/h2.webp
```
Click the image to move `uCenter`. Delete the copy from `public/` afterwards.

## Catalog

| name | mood | good for | intensity | notes |
|---|---|---|---|---|
| `crossfade` | neutral, safe | anything | ● | always the reduced-motion path |
| `burn` | warm, crafted, dramatic | craft, BBQ, whisky, editorial | ●●● | Kibori; fbm fire front from the bottom, ember glow |
| `scan` | precise, technical | logistics, SaaS, hardware, fintech | ●● | Halyard; banded scanner line left → right |
| `ink` | calm, editorial, artistic | tea, books, galleries, wellness | ●● | dark ink blooms from `uCenter` |
| `melt` | indulgent, saucy, playful | burgers, desserts, honey, cosmetics | ●●● | B pours from the top with drips and a glossy rim |
| `iris` | pop, cheerful, focused | food menus, kids, events, product reveals | ●● | wobbly circle opens from `uCenter`, glowing ring |
| `ripple` | fresh, cool, liquid | drinks, salads, skincare, spas | ●● | water ring refracts A, reveals B |
| `zoom` | energetic, punchy | sports, gaming, fast food, launches | ●●● | radial-blur punch-in, flash at the cut |
| `blinds` | graphic, rhythmic | fashion, architecture, portfolios | ●● | vertical slats flip left → right |
| `pixel` | digital, retro, glitchy | gaming, crypto, tech events | ●● | blocks flip to B in random order |

Ideas for new ones (add them to the lab first, then to this table): page tear (noise edge + shadow), smoke (fbm alpha + upward drift), shatter (Voronoi cells that fall), CRT turn-off, liquid metal (normal-mapped displacement), split-flap.

## How a page uses them
1. Copy the **COMMON** block and the `tx_<name>` functions you chose from `#tx-lib` into the page's post shader.
2. Build the dispatcher from the chosen list (index = `uKind`):
   ```js
   const TX = ['zoom', 'melt', 'ripple', 'iris'];            // the user's choice, in order of first use
   const run = TX.map((n, i) => `if (uKind == ${i}) return tx_${n}(uv, t);`).join('\n');
   // fragment: COMMON + functions + `vec3 run(vec2 uv, float t){ ${run} return tx_crossfade(uv, t); }`
   ```
3. Each chapter says how it arrives: `<section class="chapter" data-transition="melt">`. When the page moves from chapter `i` to `i + 1`, it sets `uKind = TX.indexOf(els[i + 1].dataset.transition)` (falling back to 0).
4. Set `uCenter` to where the hero sits in the arriving chapter (e.g. `0.7, 0.55` when the object is on the right) so iris, ripple, zoom and ink start from the food or product, not from the middle of the copy.
5. Reduced motion: force `tx_crossfade` (`uKind = -1` → the `return tx_crossfade` fallback).
6. Photos as the hero (Pattern C): keep `renderer.toneMapping = NoToneMapping` and skip the `tonemapping_fragment` include, so food and product colours stay exact.

## Choosing well
- One page can mix 2–4 kinds. Vary the intensity: a loud one (zoom, melt, burn) into the hero chapter, calmer ones (ripple, iris, ink) between related chapters.
- Match the content. Melt suits anything that pours: sauce, honey, chocolate, paint. Ripple suits liquids and freshness. Scan suits data and precision. Burn suits fire, wood and heat.
- `HOLD` (≈ 0.5) is how long each chapter stays still before its transition starts. Keep it ≥ 0.4 so the copy can be read.
