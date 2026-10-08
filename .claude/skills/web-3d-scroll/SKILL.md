---
name: web-3d-scroll
description: Build a cinematic, responsive 3D scroll website (Three.js chapters driven by scroll, shader transitions, physics fields, Gemini-generated plates/cut-outs, finale with CTA) as a self-contained HTML page and add it to the UI Shelf gallery. Use when the user asks for a "web 3D", "3D scroll", "scroll-driven / WebGL landing page", a site "like Kibori/Kage", pastes a recreate prompt/spec for a 3D, WebGL or animated (Lenis / spring-motion) landing page, wants a site like a reference video, wants to turn a brand or product brief into that kind of site, or wants Gemini images or a prompt template for one. Every build ends by updating this skill (step 9).
---

# Web 3D scroll

Turns a brief into a page like the two ThreeUI pages in this repo (**Kibori**: pinned 3D stage + fire transitions, **Kage**: scroll story + parallax cut-outs), but built from `templates/starter.html`. Study `kibori.html` and `kage.html` for technique; they are vendored ThreeUI files. If you lift code from them, ship `THREEUI_LICENSE` with the app and add a `credit` to its app.json (MIT requires it).

## Files in this skill
| File | Use |
|---|---|
| `templates/PROMPT_TEMPLATE.md` | The standard brief: quick (VI, 3 lines), short (VI), full (EN) and filled-in versions. Give it to the user when the brief is thin. Improved after every build (step 9) |
| `scripts/md-to-docx.cjs` | Turns `docs/BA_UI_Shelf.md` (BA doc + prompt library) into the Word file. Needs `npm i --no-save docx@9` |
| `references/principles.md` | **Read first.** Patterns A–E, the 12 principles, lessons from earlier builds, recreate specs, the verification toolkit, the Gemini-in-Chrome workflow |
| `references/builds.md` | Log of every page built so far (choices, reusable techniques, bugs → fixes). Skim the entries of the same pattern before building; append one after |
| `templates/resp-harness.html` | Renders a page at 8 sizes in iframes and reports overflow and overlapping text |
| `references/transitions.md` | Transition catalog (10 kinds, mood, best use) and how a page wires `data-transition` |
| `templates/transitions-lab.html` | Live preview of every transition, and the canonical GLSL (`#tx-lib`) |
| `templates/starter.html` | Working Pattern A page: stage + track, per-chapter `data-transition` (burn/ink), overlay copy, finale, fallbacks. Your base. |
| `templates/images.example.json` | Gemini manifest example (style bible + plates + cut-out + cover) |
| `templates/gallery/*.tpl` | React shell for `apps/<slug>` (iframe host, frame, app.json, AI_PROMPT.md…) |
| `scripts/scaffold.mjs` | Creates `apps/<slug>` from the templates and registers it |
| `scripts/gemini-images.mjs` | Generates/post-processes images (API or `--from-raw`) |
| `scripts/import-downloads.mjs` | Moves Gemini-app downloads from ~/Downloads into `.gemini-raw/<id>` by creation order |
| `scripts/contact-sheet.mjs` | Tiles images into one JPEG to review a batch at a glance |
| `references/architecture.md` | Pattern A vs B, the rules both reference pages follow, code anatomy, transition variants |
| `references/gemini-images.md` | Style bible, asset roles and sizes, prompt formula, review checklist |

## Workflow

### 0. Learn from earlier builds
Read `references/principles.md`. Then read the `references/builds.md` entries for the pattern you expect to use. Reuse their techniques and avoid their bugs from the start.

**When the user pastes a full recreate spec**, skip steps 1–2. Follow the spec exactly, then add only the safety nets it lacks. "Building from a recreate spec" in `principles.md` lists them. Then go straight to step 5, using the same app shell. Run `scaffold.mjs <slug> "<Name>" --spec` for the gallery files: it writes a placeholder page, with no starter, images or assets. Replace the placeholder with the spec's page. Non-3D motion pages (Pattern F) follow this same path.

### 1. Brief
Map the user's message onto `PROMPT_TEMPLATE.md`. What you need: brand + slug, 4–8 chapters (title, one-line lede, object), colours, CTA. If the message gives a story but no details, propose them yourself and continue. Ask (AskUserQuestion) only when it is unclear what the site is about. Copy follows the user's requested language. Subtitles in a second script are optional flavour.

### 2. Creative choices: always ask
The transition is the page's signature, so the user chooses it. Ask once, in a single `AskUserQuestion` call, before scaffolding. Skip a question only when the brief already answers it.
1. **Transitions** (`multiSelect: true`). Offer the 4 kinds from `references/transitions.md` that best fit the brand's mood. Give each a one-line description of what the viewer sees, in the user's language. Mention in the question text that the other kinds (burn, scan, ink, blinds, pixel…) can be typed under "Other". Also mention the lab (`templates/transitions-lab.html`) for previewing them. Assign each chosen kind to the chapter it suits best. Loud kinds go into hero chapters, calm ones between related chapters.
2. **Pattern**, when unclear:
   - A: 3D objects
   - B: scroll story
   - C: image stage, for photo-led products such as food, fashion or travel
   - D: a content page with 3D inserts
   - E: one scene behind the page, driven by scroll: a physics/particle field or a hero object (planet, product), for studios, agencies, SaaS and tech brands
   - F: an editorial motion page without WebGL: clip-mask type, spring reveals, parallax photos, loader curtain. For clubs, services and events, or when the page must stay light

   See `references/principles.md`.
3. **Images**, when Gemini is involved and `GEMINI_API_KEY` is not set. The choice is API key (no visible mark) or Gemini app through Chrome (✦ mark kept, roughly 20–30 s per image plus downloads the user approves).
4. Optional, for open briefs: the intro style (wordmark + particles / hero object / full-bleed photo) and the motion level (calm / lively / loud).

Then fix the art direction:
- tokens: `--bg --ink --muted --accent --line`, display and body fonts
- per chapter: content, side (`.right` alternates), `data-transition`, plate or photo idea
- the style bible paragraph for images

### 3. Scaffold
```bash
node .claude/skills/web-3d-scroll/scripts/scaffold.mjs <slug> "<Name>" --bg "#rrggbb" --accent "#rrggbb"
```
This creates `apps/<slug>/{app.json,index.ts,theme.css,AI_PROMPT.md,images.json,components/,screens/,lib/routes.ts}` plus `public/landing-pages/<slug>.html` and `<slug>-assets/`, and puts the app first in `apps/registry.ts`. It refuses to run if `apps/<slug>` already exists.

### 4. Images (Gemini)
Follow `references/gemini-images.md`. Write `apps/<slug>/images.json`: the style bible plus one entry per plate, cut-out and cover. Then:
- `GEMINI_API_KEY` set → run the script (`--dry` first to review prompts).
- No key → run `--dry` and give the user the prompts. They save the results to `apps/<slug>/.gemini-raw/<id>.png|jpg`, then run `--from-raw`.
- Never block on images. The page works without plates; wire them in when they exist. Never put text inside images. If the user wants images and has neither a key nor time, keep the page image-free (gradients, particles) and say so.

### 5. Build the page
Edit `apps/<slug>/public/landing-pages/<slug>.html`:
- `:root` tokens, the Google Fonts link, `<title>`/description
- one `<section class="chapter">` per chapter with `data-scene`, `data-material`, `data-tint`, `data-tilt`, `data-plate`, and nav links with `data-go`
- `SHAPES`/`MATERIALS`/`buildIntro`/`buildObject` for the objects. Write new procedural geometry or load `.glb` with GLTFLoader from `three/addons/`.
- transition shader variant and `HOLD`
- finale: catalog, CTA (a real link or `mailto:`, never a fake checkout), footer
- remove every leftover HIKARI placeholder (`grep -n HIKARI\|Hikari\|hikari`)

For Pattern B, keep the starter's shell (tokens, fallbacks, loop, visibility handling). Replace the track and chapters with in-flow sections, camera keyframes and foreground cut-outs as described in the architecture reference.

Keep these rules: one renderer; DPR clamp; pause on hidden; clamp `dt` and every scroll-derived index; reduced-motion path; no-WebGL fallback; no horizontal overflow; all copy in HTML.

### 6. Gallery copy
Fill in `app.json` (tagline, description, tags, colours) and `AI_PROMPT.md` (what the page is and what to change). For the gallery card, make a `cover.webp` with Gemini (`"out": "cover.webp"` in the manifest), or crop a screenshot. Add a `credit` in app.json only when the work is based on someone else's source.

### 7. Verify (always, in the browser pane)
1. `node scripts/build-downloads.mjs` copies the page to `public/` and builds the zip. The `predev` script does the same.
2. Open `http://localhost:3000/landing-pages/<slug>.html` directly. Front the tab (`tabs_select`), because a hidden tab pauses rendering.
   - Scroll to every step, using `javascript_tool` to `scrollTo(0, innerHeight * k)`. Check that copy opacity peaks on each chapter and that transitions render.
   - Click the nav and CTA links.
   - Check `read_console_messages` for errors. Missing plates show up as 404s: either generate them or remove `data-plate`.
   - Check that `document.documentElement.scrollWidth === innerWidth` on mobile.
   - Call `window.__fallback()` to check the no-WebGL layout.
3. Check every size with `templates/resp-harness.html`:
   - Copy it to `public/_resp.html` and open `/_resp.html?src=/landing-pages/<slug>.html%3Fnogl`. The `?nogl` flag (in the starter; add it to spec-built pages) avoids opening 8 WebGL contexts at once.
   - Add `&y=1.5`, `&y=3` and so on to check deeper sections.
   - Read `window.__resp` and fix anything it reports. Delete the copy when done.
   - Pane screenshots under `resize_window` can come out mis-scaled, so trust the harness's measurements.
4. **Heavy WebGL** (transmission, shadows, many bodies, several views): check the real frame rate in the user's own browser, with Claude in Chrome. Ask the user to bring the tab forward, because hidden tabs don't render. Look at the first-load time too.
5. Open `/demo/<slug>` and `/ui/<slug>`, and check that the iframe loads and `contentWindow.__stage === true`.
6. Run `npx tsc --noEmit`. Run `npm run build` before declaring it done.

### 8. Report
Tell the user, in their language:
- what was built (chapters, transition, images)
- what you verified, and what you could not verify
- whether images are still pending, with the command to run once they exist

### 9. Update this skill (required, every build)
A build is not finished until the skill has learned from it. Do this before the final report, and mention it in the report in one line.
1. **Log the build.** Append an entry to the top of `references/builds.md`, using the format at the top of that file. Record the pattern, the choices, the reusable techniques with function names, every bug with its root cause and fix, and what you could not verify.
2. **Distil the lessons.**
   - A bug that could happen again on another page becomes a row in the lessons table in `principles.md`.
   - A new page type becomes a new pattern row.
   - A new verification trick goes into the verification toolkit.
3. **Fix the source.** If a template, a shader in `transitions-lab.html`, or a script caused the bug or lacked a feature, fix it there too. Then the next build starts from the fixed version. Examples: a new transition goes into the lab and `transitions.md`; a new robustness guard goes into `starter.html`.
4. **Update and optimise the prompt templates.** Every build is a test of the prompts, so improve them each time:
   - **`templates/PROMPT_TEMPLATE.md`** (quick VI, short VI, full EN, filled example):
     - Did the user's brief leave out something you had to ask about or guess? Add it as a field, with the default you chose.
     - Did a field turn out useless? Remove it.
     - A new pattern, transition, intro style or finale type goes into the option lists.
     - If this build's brief was better than the current example, replace the example with it.
     - Keep the 3-line quick version working on its own, so the shortest prompt still gives a good page.
   - **`docs/BA_UI_Shelf.md` section 13** (the self-contained prompt library), when the build used a pattern or page type:
     - Update that type's prompt with the constants, fixes and safety nets learned in this build.
     - A new page type gets its own prompt.
     - Then regenerate the Word file:
       `npm i --no-save docx@9 && node .claude/skills/web-3d-scroll/scripts/md-to-docx.cjs docs/BA_UI_Shelf.md docs/BA_UI_Shelf.docx`
   - Note in `builds.md` which prompt fields or wording changed and why.
5. **Keep it lean.** Merge a lesson into an existing row instead of adding a duplicate. Keep project-specific details (copy, colours) in `builds.md`, not in `principles.md`.

## Gotchas learned in this repo
- **Hidden tabs:** the pane's tab can report `document.hidden === true`, and the loop is paused while it does. Front the tab before measuring.
- **Sandboxed iframes:** the browser pane blocks iframes that are sandboxed with only `allow-scripts`. The skill's `ScrollLanding` uses a plain same-origin iframe, so it renders there and needs no CORS header. A ThreeUI-style sandboxed iframe would need `Access-Control-Allow-Origin` on `/landing-pages/*`.
- **Encoding:** write files with the Write/Edit tools or `[IO.File]::WriteAllText(..., UTF8 no BOM)`, never `Set-Content`. Japanese and other non-ASCII text is mangled otherwise.
- **Templates are `.tpl`:** the root tsconfig includes `**/*.ts(x)`, and `.tpl` keeps the templates out of type-checking.
