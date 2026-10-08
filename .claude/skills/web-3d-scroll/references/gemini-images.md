# Images with Gemini

The page must work with **no images at all** (plates are progressive enhancement). Images add mood; the 3D carries the page. Never put text in an image — all copy is HTML.

## Two ways to generate

**A. API (batch, repeatable)** — needs `GEMINI_API_KEY` from https://aistudio.google.com/apikey (the user sets it; never ask them to paste it into chat).
```bash
node .claude/skills/web-3d-scroll/scripts/gemini-images.mjs apps/<slug>/images.json --dry      # review prompts
node .claude/skills/web-3d-scroll/scripts/gemini-images.mjs apps/<slug>/images.json            # generate all
node .claude/skills/web-3d-scroll/scripts/gemini-images.mjs apps/<slug>/images.json --only plate-2 --force
```
Model: `GEMINI_IMAGE_MODEL` env (default `gemini-2.5-flash-image`). Newer image models may exist — check the Gemini API docs and pass the id via the env var.

**B. Gemini app (no key)** — run `--dry`, give the user the printed prompts, they generate in gemini.google.com and save each result as `apps/<slug>/.gemini-raw/<id>.png|jpg`, then:
```bash
node .claude/skills/web-3d-scroll/scripts/gemini-images.mjs apps/<slug>/images.json --from-raw
```
`--from-raw` is also how to re-tune size, quality or chroma-key tolerance without regenerating.

**C. Gemini app driven by Claude in Chrome**: the user's logged-in Chrome, with their approval to download. The practical details are in `principles.md` → "Gemini through the Chrome app". In short:
1. Note the time, then generate every image in one chat. Each prompt starts with "Create a new, separate image in a 16:9 …" and inlines the style bible.
2. Hover each image, click its download button, and wait about 15 s. Go in manifest order.
3. Import the downloads into `.gemini-raw/`:
   ```bash
   node .claude/skills/web-3d-scroll/scripts/import-downloads.mjs apps/<slug>/images.json --since <time> --ids h0,h1,…
   ```
4. Review them on a contact sheet, then run `--from-raw`:
   ```bash
   node .claude/skills/web-3d-scroll/scripts/contact-sheet.mjs sheet.jpg apps/<slug>/.gemini-raw/*.png
   ```
App images keep a small ✦ mark in the bottom-right corner. Prefer full-frame photos with them, and avoid cut-outs.

The script resizes (never upscales), encodes WebP (q82 by default), chroma-keys cut-outs to transparency and writes into `outDir`. Raw outputs stay in `.gemini-raw/` (git-ignored, not shipped).

## Step 1 — the style bible (one paragraph, goes in `"style"`)
Write it once, reuse it for every image. Cover, in this order:
1. **Medium** — editorial photography / matte 3D render / sumi-e ink / risograph print / film still.
2. **Light** — key light direction and colour temperature, how dark the shadows go (match `--bg`).
3. **Palette** — 3–5 hex values with roles, taken from the page tokens.
4. **Lens & texture** — focal length, depth of field, grain, finish (matte vs glossy).
5. **Mood & density** — calm/sparse vs rich; "lots of negative space".

Example (Kibori-like): *"Quiet Japanese craft editorial photography. One warm practical light (2700K) from the side, shadows falling to near-black #0a0806 at the edges. Palette: charred wood, hinoki #d9b98c, ember #e8692e, washi #f2ebdd. 50mm, f/2.8, fine film grain, matte. Sparse, lots of negative space."*

Example (Kage-like): *"Misty Kyoto dusk, painterly matte photography. Cool blue-grey fog with one vermilion accent #e0231c. Soft overcast light, low contrast, deep green-black shadows. 35mm, slight haze, gentle grain. Still, contemplative."*

For extra consistency, generate the hero plate first, approve it, then set `"styleRef"` to it so every later image is generated with it as a reference.

## Step 2 — the asset list (one entry per image)

| Role | Aspect / width | Prompt must say | Used as |
|---|---|---|---|
| Chapter plate | `16:9` / 1920 | what the scene is; **where the 3D object sits** (calm, dark area: centre-left or centre-right, alternating like the chapters); **bottom third near-black** for copy | `data-plate` behind the object (opacity ~0.6) |
| Hero / intro plate | `21:9` or `16:9` / 2400 | wide establishing shot, centre calm for the title | intro backdrop or `og:image` |
| Foreground cut-out (Kage) | `9:16` or `3:4` / 1024–1536, `"key": "#00ff00"` | single subject, whole subject inside frame, front-lit, crisp edges | `<img>` sliding in over the 3D (`data-fg-in`) |
| Material texture | `1:1` / 1024, `"format": "jpg"` | "seamless tileable texture, flat even lighting, no shadows, top-down" | `map` on a 3D material |
| Product / card photo | `4:5` / 1200 | product on a plain backdrop that matches `--bg` | finale catalog cards |
| Gallery cover | `4:3` / 1200, `"out": "cover.webp"` | the most striking frame of the site, centred | `apps/<slug>/cover.webp` |

Chroma-key tips: use `#00ff00` unless the subject is green (then `#ff00ff`). If edges keep a fringe, raise the inner tolerance (`"keyTolerance": [90, 170]`) and re-run `--from-raw`.

## Step 3 — the prompt formula (each image's `"prompt"`)
```
[Role + subject]. [Setting and props]. [Composition: where the empty/dark areas are and why].
[Camera: framing, angle, depth of field]. [One detail that makes it specific].
```
The script appends the style bible, the chroma-key instruction (for `key` images) and "no text, letters, logos, watermarks, borders or frames".

Good: *"Backdrop plate for a chapter about a red urushi lacquer bowl. A Wajima lacquer studio: rows of drying bowls on shelves fading into darkness, a brush and a dish of red pigment in the foreground, out of focus. Centre-left calm and dark for a 3D object; bottom third almost black."*
Weak: *"beautiful japanese lacquer bowl, 8k, masterpiece, trending"* — no composition, it fights the 3D object and the copy.

## Step 4 — review before wiring
- Open each output; reject images with text, warped hands or logos, objects where the 3D will sit, or a bright bottom third.
- Check sizes: plates ≤ ~300 KB, cut-outs ≤ ~250 KB. Lower `quality` or `width` if needed.
- Check transparency on cut-outs on both a dark and a light background.
- Then reference them: `data-plate="<slug>-assets/plate-1.webp"`, `<img src="<slug>-assets/fg-branch.webp" width=… height=…>`.

Note for the user: Gemini outputs carry an invisible SynthID watermark; check Google's current terms before commercial use.
