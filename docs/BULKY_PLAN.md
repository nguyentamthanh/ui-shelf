# Task: add the "Bulky AI" calorie-tracker app UI to the gallery

Repo = Next.js 16 + React 19 + Tailwind 4 **gallery of app UIs** (read `README.md`). Each app lives in `apps/<slug>/`, is rendered at `/demo/<slug>/<screen>`, and zipped to `public/downloads/<slug>.zip` by `scripts/build-downloads.mjs`.

Create **`apps/bulky/`** by following **`apps/luma/`** exactly (newest reference; has shared `lib/store.ts`, `components/bits.tsx`, `Photo`, `Overlay`, `Toast`, `PhoneFrame`, `BottomNav`, `AuthForm`). Also skim `apps/plately` for list/checklist patterns. Read `apps/luma/{app.json,index.ts,theme.css,AI_PROMPT.md,lib/*,components/*}` first. You only add files under `apps/bulky/` and one line in `apps/registry.ts`. Do not touch `app/`, `components/gallery/`, `scripts/`, or the other apps.

> Next.js 16 has breaking changes (route `params` is a Promise). You don't need to touch routing.

## Hard rules (the zip/build breaks otherwise)
1. Inside `apps/bulky/` use **relative imports only**. Never import `@/...`.
2. All links / `router.push` go through `to("/path")` from `lib/routes.ts` (`BASE = "/demo/bulky"`). Deep links use hashes read in `useEffect`. Never hardcode `/demo/bulky`.
3. Color via token classes only (`bg-brand`, `text-ink`, `text-muted`, `border-line`, `bg-brand-soft`). **Dark mode first**: define in `theme.css`:
   `.theme-bulky { --brand:#3b82f6; --brand-dark:#2563eb; --brand-soft:#16233d; --ink:#f5f5f7; --muted:#8e8e99; --line:#26262d; }` Cyan accent `#22d3ee`, gradient `from-[#3b82f6] to-[#22d3ee]`. Surfaces: page `#0e0e12`, card `#17171d`, raised `#1f1f27` (use arbitrary hex classes). PhoneFrame root must have class `theme-bulky` and dark backgrounds (copy luma's PhoneFrame, change bg colors, keep `FULL_BLEED` logic for splash/welcome/camera, keep `useFitScale`, `overflow-hidden`, `h-dvh`).
4. Overlays (sheet/modal/toast) only via `components/Overlay.tsx` portal — never `position: fixed`.
5. Edit files with the Write/Edit tools only. **Never** rewrite source with PowerShell `Get-Content/Set-Content` (corrupts `·` `—` `…`). UTF-8 no BOM.
6. Tailwind v4: important modifier is a suffix (`absolute!`), not prefix.
7. Use `"use client"` for stateful screens. Don't nest `<button>` inside `<button>`. Don't use `scrollIntoView` (scroll `closest("main")` with `scrollTo`). Use functional `setState` updates for steppers.
8. Check a lucide icon exists before use: `Select-String -Path node_modules/lucide-react/dist/lucide-react.d.ts -Pattern "declare const Flame\b"`.
9. Photos: Unsplash hot-link `photo(id,w)` like luma. **Verify each id returns 200** before using (`Invoke-WebRequest "https://images.unsplash.com/photo-<id>?w=200" -Method Head -UseBasicParsing`). Known good food ids you may use: `1551183053-bf91a1d81141` pasta, `1504674900247-0877df9cc836` steak/herbs, `1567620905732-2d1ec7ab7445` pancakes, `1528207776546-365bb710ee93` blueberry pancakes, `1482049016688-2d3e1b311543` avocado toast, `1574071318508-1cdbab80d002` pizza, `1586190848861-99aa4a171e90` burger, `1512621776951-a57141f2eefd` bowl, `1546069901-ba9599a7e63c` salmon bowl, `1488477181946-6428a0291777` parfait, `1578985545062-69928b1d9587` cake, `1563379926898-05f4575a45d8` shrimp pasta, `1565958011703-44f9829ba187` berry cake, `1484723091739-30a097e8f929` french toast, `1544025162-d76694265947` ribs, `1467003909585-2f8a72700288` salmon, `1473093295043-cdd812d0e601` pasta salad. Find 6–8 more for shakes/snacks/eggs/rice/chicken (e.g. search ids you know, verify 200).
10. `Photo` placeholder uses `tone="dark"` by default here: copy luma's `Photo.tsx` and set a dark placeholder (`from-[#1a1a22] via-[#23232d] to-[#1e3a5f]`) for both tones.

## Files
```
apps/bulky/ app.json index.ts theme.css AI_PROMPT.md lib/{routes,data,store}.ts
  components/ PhoneFrame BottomNav Header Toast Overlay Photo ui AuthForm Logo bits(ProgressRing, Bar, Sparkline/LineChart, Toggle, StatCard)
  screens/ (one file per row below)
```
`BottomNav` tabs: Home `/home` (House), Foods `/foods` (Utensils), center **Scan** `/camera` (gradient circular button, Camera icon), Progress `/progress` (TrendingUp), Profile `/profile` (User). Show nav on home, foods, progress, profile. `ui.tsx`: Chip, PrimaryButton (blue→cyan gradient, dark text-white), SectionTitle, Google/Apple icons (copy luma's, Apple icon white). `store.ts` (useSyncExternalStore like luma): `meals[]` (id, name, kcal, protein, carbs, fat, photo, time), `water`, `tasks`, `xp`, `streak`, `profile` (targets from onboarding), `premium`; actions `addMeal`, `toggleTask`, `setProfile`, `setPremium`. Home must reflect meals added via Scan/Foods instantly (ring, protein bar, "calories remaining", XP).

## Screens (path → file → required behaviour). All interactive with mock data, no API.
| path | file | behaviour |
|---|---|---|
| `""` | Splash | dark gradient, logo (bold "bulky" wordmark + dumbbell/flame mark), tagline "Eat more. Grow stronger."; auto → `/welcome` 2.6s, tap to skip |
| `welcome` | Welcome | full-bleed dark gradient with big stat visual (e.g. rising weight line + calorie ring illustration in SVG), headline "Gain weight. Build muscle. Stay consistent.", CTAs: Get started → `/signup`, Sign in → `/signin` |
| `signin` / `signup` | SignIn/SignUp | copy luma AuthForm, dark inputs, Google/Apple → `/onboarding`, sign in → `/home`, sign up → `/onboarding`; forgot password toast |
| `onboarding` | Onboarding | one screen, 8 steps with progress bar + Back: gender (2 cards) → height (ft/in or cm toggle, big stepper/slider) → weight → goal weight (show "+X kg to gain") → activity level (4 options) → gym experience (3) → goal type (Lean bulk / Fast gain / Recomp) → **result**: computed daily calories (Mifflin-St Jeor × activity + surplus 300/500) and protein (≈1.8 g/kg) in a ring with "Your plan" card, weeks-to-goal estimate; button → `/paywall`. Save into store profile |
| `paywall` | Paywall | "Try 3 days free" hero, feature list (AI meal scan, calorie & macro tracking, weight charts, reminders, meal ideas), Monthly $9.99 / Yearly $59.99 "Save 50%" selectable cards (yearly default), CTA "Start free trial" → sets premium, → `/home`; "Maybe later" → `/home`; restore/terms links (toasts) |
| `home` | Home | greeting + streak flame chip; big **calorie ring** (consumed / target, "N kcal left"); protein bar; mini stats row (current weight, goal, XP level bar); **AI scan** gradient button → `/camera`; motivational card ("You still need 700 calories — a shake gets you 40%"); today's meals list (from store, with thumbnails); daily tasks checklist (log breakfast, 3 meals, protein shake, drink 3L water, workout) toggling XP |
| `camera` | Camera | full-bleed dark "viewfinder" (use a food photo as the preview under a corner-bracket frame + scanning line animation), shutter button; tapping runs AI analyzing state (1.8s with pulsing/rotating UI + "Analyzing your meal…"), then a **results BottomSheet**: dish name, kcal, protein/carbs/fat with bars, portion stepper (0.5×–2×) that rescales, "Log meal" (adds to store, toast, → `/home`) and "Retake". Close X → back. Gallery/flash buttons toast |
| `foods` | Foods | search + category tabs (Breakfast, Lunch, Dinner, Snacks, Shakes) with horizontally scrolling chips; ≥ 4 food cards per category (thumbnail, name, kcal label, protein label, "+" add button that logs to store with toast); "high calorie" tag on dense foods; tap card opens sheet with macros + "Add to today" |
| `progress` | Progress | weight line chart (SVG, 7/30/90d toggle, gradient fill, goal dashed line), streak calendar month grid (done days filled gradient, today ring), calorie consistency bar chart vs target line, weekly summary cards (avg kcal, avg protein, days on target, weight change), transformation section (before/after cards with placeholder photos + "Add progress photo" toast) |
| `profile` | Profile | avatar + name, subscription card (Premium trial status / Upgrade → `/paywall`), goals rows (calorie target, protein, goal weight — tapping opens an edit sheet), reminders (toggles + time), notification preferences (toggles), **Notification previews** link → `/notifications`, settings rows, red Log out → `/welcome` |
| `notifications` | Notifications | iOS-style lock-screen concept: dark wallpaper gradient, big clock, stacked notification cards: "You still need 700 calories today", "Day 14 complete 🔥 Keep the streak alive", "Time for your protein shake 🥤", "New high-calorie meal idea: peanut-butter banana smoothie"; Back |

## app.json
`slug:"bulky", name:"Bulky AI", tagline:"AI calorie tracker for gaining weight", description (2 sentences), platform:"Mobile", tags:["Mobile","Fitness","Health","AI","Dark mode"], colors:[Electric blue #3B82F6, Cyan #22D3EE, Charcoal #0E0E12, Card #17171D, Soft white #F5F5F7, Muted #8E8E99], frame:"components/PhoneFrame.tsx", previewPath:"home", screens:[one per row in order with path/title/file/description]`. No cover image is provided (the card falls back to the live preview).

Add `import bulky from "./bulky";` to `apps/registry.ts` and put it first in the `apps` array. Write `apps/bulky/AI_PROMPT.md` modelled on `apps/luma/AI_PROMPT.md` (stack, structure, tokens, screens & flows, data model, suggested API incl. `POST /meals/analyze` image→macros, rules).

## Verify (must pass before you stop; report real output)
1. `npm run build` succeeds; log shows `✓ downloads/bulky.zip`; routes include `/demo/bulky/...` (12 paths) and `/ui/bulky`.
2. Standalone: expand `public/downloads/bulky.zip` to a temp dir, `npm install --prefer-offline`, `npm run build` there → succeeds.
3. `npm run dev` (it may pick another port), open `/demo/bulky/home`: click through every flow above; no console errors (esp. hydration / nested button), no unreadable text (dark-on-dark), page itself must not scroll (only phone content), bottom nav highlights the active tab; logging a meal via Scan and via Foods updates Home.
4. `/` shows the Bulky AI card; `/ui/bulky` lists 12 screens; Download and Copy AI prompt work.
