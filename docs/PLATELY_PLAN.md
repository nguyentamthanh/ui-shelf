# Task: add the "Plately" recipe app UI to the gallery

You are working in a Next.js 16 + React 19 + Tailwind CSS 4 repo that is a **gallery of app UIs** (see `README.md`).
Each app lives in `apps/<slug>/` and is rendered live at `/demo/<slug>/<screen>`, shown on `/ui/<slug>`, and zipped
into `public/downloads/<slug>.zip` by `scripts/build-downloads.mjs`.

Build a new app **`apps/plately/`** by following the existing **`apps/roamly/`** app exactly (same structure, same
conventions, same component patterns). Roamly is the reference implementation — read it first:
`apps/roamly/{app.json,index.ts,theme.css,AI_PROMPT.md,lib/*,components/*,screens/*}`.

Design reference image: `docs/plately-design.webp` (open it and match it). It is also the gallery cover —
copy it to `apps/plately/cover.webp`.

> Next.js 16 has breaking changes. Do not touch routing code in `app/`; you only add files under `apps/plately/` and one line in `apps/registry.ts`.

---

## 1. Hard rules (the build/zip breaks if you ignore these)

1. Inside `apps/plately/` use **relative imports only** (`../components/X`, `../lib/data`). Never import `@/...` or anything outside the folder (except `apps/plately/index.ts` may import `type { AppUI } from "../types"`).
2. Every link / `router.push` uses `to("/path")` from `apps/plately/lib/routes.ts` with `export const BASE = "/demo/plately";` (copy roamly's routes.ts and change the slug). Deep links use a hash: `` `${to("/recipe")}#${id}` `` and are read in a `useEffect` from `window.location.hash` (see `apps/roamly/screens/TripDetails.tsx`).
3. Colors via token classes only: `bg-brand`, `text-brand`, `bg-brand-soft`, `brand-dark`, `text-ink`, `text-muted`, `border-line`. Define them in `apps/plately/theme.css` as `.theme-plately { --brand: #ff6b4a; --brand-dark: #e8542f; --brand-soft: #fff1ec; --ink: #1f1f1f; --muted: #8a8a8a; --line: #f0ebe5; }`. The Frame root element must have class `theme-plately`. Green accent for tags: arbitrary `#22a861` / soft `#e8f7ee`. Amber for gradient CTAs: `from-[#ff6b4a] to-[#ffa63d]`.
4. Overlays (sheets, modals, toasts) must render inside the phone via the portal in `components/Overlay.tsx` (copy from roamly) — never `position: fixed`.
5. Save every file as **UTF-8 without BOM**. Do not use PowerShell `Get-Content`/`Set-Content` to rewrite source files (it corrupts characters like `·` `—` `…`). Use your file edit tools.
6. `Photo` component: copy `apps/roamly/components/Photo.tsx` as is (it handles `absolute` classes and the `tone="dark"` placeholder; use `tone="dark"` whenever white text sits on a photo).
7. Use `"use client"` on any screen/component with state, effects, or event handlers.
8. Icons: `lucide-react` (v1). Check a name exists before using it: `Select-String -Path node_modules/lucide-react/dist/lucide-react.d.ts -Pattern "declare const ChefHat\b"`. Note: use `HistoryIcon` not `History`, `CircleQuestionMark` not `HelpCircle`.

## 2. Files to create

```
apps/plately/
  app.json           # meta (see §4)
  index.ts           # like roamly/index.ts: import meta, "./theme.css", Frame, screens map
  theme.css          # §1 rule 3
  cover.webp         # copy of docs/plately-design.webp
  AI_PROMPT.md       # like roamly/AI_PROMPT.md but for Plately (stack, structure, tokens, screens & flows, data model, suggested API, rules)
  lib/routes.ts      # BASE = "/demo/plately"
  lib/data.ts        # photos, recipes, creators, categories, shopping list, collections, user
  components/
    PhoneFrame.tsx   # copy roamly's; class theme-plately; bg #FBF8F4; FULL_BLEED = [to("/welcome"), to("/recipe"), to("/cook")]
    BottomNav.tsx    # tabs: Home(/home, House) Search(/search, Search) Add(/create, Plus in coral circle) Saved(/saved, Heart) Profile(/profile, User)
    Header.tsx       # copy roamly's
    Toast.tsx, Overlay.tsx, Photo.tsx  # copy roamly's
    ui.tsx           # copy roamly's (Chip, Meta, Rating, SaveButton, PrimaryButton, SectionTitle, GoogleIcon, AppleIcon) and restyle PrimaryButton with the coral→amber gradient
    Logo.tsx         # chef-hat mark (lucide ChefHat or inline SVG) + "Plately" wordmark in a serif (font-serif / Georgia) coral, tagline "Cook. Share. Love."
    AuthForm.tsx     # copy roamly's, change copy
    RecipeCard.tsx   # big rounded photo card: heart top-right, title, creator avatar+name, rating, pills "25 min · 4 servings · Easy"
  screens/  (one file per screen, see §3)
```

Then add to `apps/registry.ts`: `import plately from "./plately";` and put it first in the `apps` array.

## 3. Screens (path → file → behaviour). All must be interactive with mock data, no API.

| # | path | file | Content & interactions |
|---|---|---|---|
| 1 | `""` | Splash.tsx | Warm white→peach gradient bg, centered Logo, subtle herb/food photo at bottom; auto `router.push(to("/welcome"))` after 2.6s, tap to skip |
| 2 | `welcome` | Welcome.tsx | Full-bleed pasta photo (`tone="dark"`), bottom gradient, serif headline "Cook something amazing tonight", sub "Join thousands of home cooks sharing recipes & love", buttons: Continue with email (→signup), Google, Apple (→preferences), terms text, "Sign in" link |
| 3 | `signin` | SignIn.tsx | AuthForm mode signin → /home |
| 4 | `signup` | SignUp.tsx | AuthForm mode signup → /preferences |
| 5 | `preferences` | Preferences.tsx | Progress "Step 2 of 4" bar; Dietary chips (Vegan, Keto, Gluten-free, None); Favorite cuisines 3-col photo grid selectable (Italian, Asian, Mexican, Mediterranean, Indian, Thai); Skill level chips (Beginner, Home cook, Expert); Allergies text input; round coral "→" button → /home |
| 6 | `home` | Home.tsx | Search pill (tap → /search) + filter icon; category row with emoji/icon circles (Breakfast, Lunch, Dinner, Snacks, Desserts, Drinks) that filter the feed; "Recipe of the day" hero card (Lemon Herb Salmon); "Trending recipes" vertical feed of RecipeCards (→ /recipe#id) |
| 7 | `search` | Search.tsx | Looks like a modal sheet (rounded top, grabber, close X → back). Search input filters recipes live; Recent searches (removable chips, "Clear"); Trending chips; Filters: Meal type, Cuisine, Diet, Cook time (<15, 15-30, 30-60, 60+), Difficulty (Easy/Medium/Hard) as single/multi-select chips; toggle "What's in my fridge?" with ingredient input; sticky gradient button "Show N recipes" where N = live count of matching recipes → shows results list in the same screen |
| 8 | `recipe` | RecipeDetail.tsx | Image carousel (dots, next) with floating glass back/share/heart; serif title; creator row (avatar, name, Follow toggle); rating + reviews; pills (time, servings, kcal, difficulty in green); segmented tabs Ingredients / Steps; ingredients with checkboxes + servings stepper that scales amounts + "Add to shopping list" (toast); steps numbered with optional photos; sticky bottom "Start cooking" → /cook#id |
| 9 | `cook` | CookingMode.tsx | Full-screen, one step at a time: top progress bar "Step 2 of 6", big step number, large instruction text, step photo, timer chips (1 min / 5 min / 10 min) — tapping starts a live countdown (setInterval) with pause; Prev / big coral "Next step" buttons; last step shows "Done! 🎉" + "Rate this recipe" stars → /home; close X → back |
| 10 | `shopping` | ShoppingList.tsx | "Shopping list · 12 items"; groups Produce / Dairy / Pantry with checkable rounded rows + quantity labels; checked rows strike-through and move down; "Clear checked"; "+ Add item" sheet (name, qty, group); when list empty show warm empty-state SVG illustration ("Your list is empty") |
| 11 | `create` | CreateRecipe.tsx | Multi-step form "Step 1 of 3" with progress: (1) Photos grid with "+ Add photo" tile (adds a random food photo) + title + description; (2) Ingredients builder rows (amount, item, remove) + "+ Add ingredient", Steps builder (numbered textareas, add/remove); (3) Category, Cuisine chips, Time & Servings steppers; "Publish recipe" → success modal → /profile |
| 12 | `saved` | Saved.tsx | "My collections" + "New" button (sheet to name a collection, adds it); collection cards with photo & count (Weeknight dinners 24, Desserts 18, To try 12); tap a collection → grid of saved recipe cards with filled hearts (unheart removes); empty collection shows warm empty state |
| 13 | `profile` | Profile.tsx | Avatar with coral edit badge, name "Emma Johnson", bio "Home cook & recipe creator · Lover of pasta, coffee & sunny days", stats (Recipes 128, Followers 2.4K, Following 320); tabs My recipes / Saved → 3-col photo grid; menu rows Preferences (→/preferences), Shopping list (→/shopping), Notifications, Settings; red "Log out" → /welcome |

Bottom nav visible on: home, search, saved, profile, create (NAV_ROUTES in BottomNav). Shopping list is reached from Profile menu and Recipe Detail ("View list" in the toast area or a cart icon in the Home header).

## 4. app.json

```json
{
  "slug": "plately",
  "name": "Plately",
  "tagline": "Recipe discovery & meal-sharing app",
  "description": "A warm, food-magazine style cooking app: discover recipes in a photo-led feed, filter by diet and cuisine, cook hands-free step by step with timers, build shopping lists, save collections and share your own recipes.",
  "platform": "Mobile",
  "tags": ["Mobile", "Food", "Social", "Lifestyle"],
  "colors": [
    { "name": "Coral", "hex": "#FF6B4A" }, { "name": "Amber", "hex": "#FFA63D" },
    { "name": "Fresh green", "hex": "#22A861" }, { "name": "Charcoal", "hex": "#1F1F1F" },
    { "name": "Gray", "hex": "#8A8A8A" }, { "name": "Warm white", "hex": "#FBF8F4" }
  ],
  "frame": "components/PhoneFrame.tsx",
  "previewPath": "home",
  "screens": [ /* one entry per row of §3: { "path", "title", "file", "description" } in that order */ ]
}
```

## 5. Photos (lib/data.ts)

Hot-link Unsplash like roamly: `photo(id, w)` → `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`.
Candidate food photo IDs — **verify each before use** (drop any that fail) with:
`Invoke-WebRequest "https://images.unsplash.com/photo-<id>?w=200" -Method Head -UseBasicParsing` (status 200 = ok):

```
1414235077428-338989a2e8c0  plated fine dining      1504674900247-0877df9cc836  meat & herbs flatlay
1565299624946-b28f40a0ae38  pizza                   1546069901-ba9599a7e63c     salad bowl
1540189549336-e6e99c3679fe  salad                   1567620905732-2d1ec7ab7445  pancakes
1512621776951-a57141f2eefd  healthy bowl            1473093295043-cdd812d0e601  pasta
1563379926898-05f4575a45d8  creamy pasta            1482049016688-2d3e1b311543  avocado toast
1499028344343-cd173ffc68a9  burger                  1488477181946-6428a0291777  yogurt bowl
1606787366850-de6330128bfc  cooking/kitchen         1556909114-f6e7ad7d3136     kitchen
1578985545062-69928b1d9587  cake                    1563729784474-d77dbb933a9e  chocolate cake
1467003909585-2f8a72700288  salmon                  1519708227418-c8fd9a32b7a2  salmon fillet
1544025162-d76694265947     steak                   1555939594-58d7cb561ad1     grill
1494790108377-be9c29b29330  avatar (woman, Emma)    1500648767791-00dcc994a43e  avatar (man)
1438761681033-6461ffad8d80  avatar (woman 2)
```

Mock data to define (typed): `recipes[]` (id, title, creator, image, images[], rating, reviews, time, servings, kcal, difficulty, category, cuisine, diet[], ingredients[{amount, unit, item, group}], steps[{text, image?, timerMin?}]) — at least 8 recipes incl. "Creamy Garlic Pasta", "Lemon Herb Salmon", "Chocolate Lava Cake", "Avocado Toast", "Margherita Pizza", "Buddha Bowl", "Fluffy Pancakes", "Grilled Steak"; `creators[]`, `categories[]`, `shoppingList[]`, `collections[]`, `user`.

## 6. Verify (must pass before you finish)

1. `npm run build` → succeeds; output lists `/demo/plately/...` (13 paths) and `/ui/plately`; log shows `✓ downloads/plately.zip` and `✓ covers/plately.webp`.
2. Standalone zip check: expand `public/downloads/plately.zip` to a temp folder, `npm install --prefer-offline` and `npm run build` there → succeeds.
3. `npm run dev`, open `http://localhost:3000/demo/plately/home` and click through every flow in §3 (no console errors, no white-on-white text, bottom nav highlights the active tab, page does not scroll — only the phone content scrolls).
4. `http://localhost:3000/` shows the Plately card with the cover image; `/ui/plately` lists 13 screens and the Download / Copy AI prompt buttons work.

Do NOT modify `apps/ecocycle`, `apps/roamly`, `app/`, `components/gallery/`, or `scripts/` — if you think one needs a change, stop and report it instead.
