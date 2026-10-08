# Plately — AI build prompt

You are working on **Plately**, a community recipe & meal-sharing app. This project already contains a complete, polished **UI with mock data and no backend** (13 screens). Turn it into a working product **without changing the visual design** unless asked.

## Tech stack
- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS 4 (tokens in `app/globals.css`) · lucide-react icons
- Food photos hot-linked from Unsplash via `photo(id, width)` in `lib/data.ts`
- Shared client state in `lib/store.ts` (`useStore`, `actions`) — saved recipes + shopping list

> Next.js 16 has breaking changes vs. older versions (e.g. route `params` is a Promise). Check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## Project structure
| Path | Purpose |
|---|---|
| `app/<route>/page.tsx` | Thin route files that re-export a screen |
| `screens/*.tsx` | One file per screen |
| `components/PhoneFrame.tsx` | Device frame on desktop (auto-scales), full-screen on mobile; status bar; `BottomNav` on tab routes |
| `components/BottomNav.tsx` | Home / Search / Add (+) / Saved / Profile |
| `components/RecipeCard.tsx` | Feed card, `HeartButton` (synced with the store), `Pills` |
| `components/ui.tsx` | `Chip`, `Meta`, `Rating`, `PrimaryButton` (coral→amber gradient), `SectionTitle`, Google/Apple icons |
| `components/Photo.tsx` | Photo with warm gradient placeholder (`tone="dark"` under white text) |
| `components/Overlay.tsx` | `BottomSheet`, `Modal` (portal into the phone) · `components/Toast.tsx` → `useToast()` |
| `lib/data.ts` | **All mock data & types** — recipes, creators, collections, shopping list, user |
| `lib/store.ts` | In-memory store — replace with server state (React Query / server actions) |
| `lib/routes.ts` | `to("/path")` — always use it for links |

## Design system
| Token | Class | Value |
|---|---|---|
| Coral (primary) | `bg-brand` / `text-brand` | `#FF6B4A` |
| Coral dark | `brand-dark` | `#E8542F` |
| Coral soft | `brand-soft` | `#FFF1EC` |
| Charcoal text | `text-ink` | `#1F1F1F` |
| Secondary text | `text-muted` | `#8A8A8A` |
| Borders | `border-line` | `#F0EBE5` |
| CTA gradient | arbitrary | `from-[#ff6b4a] to-[#ffa63d]` |
| Fresh green (diet/difficulty tags) | arbitrary | `#22A861` / soft `#E8F7EE` |
| Background | arbitrary | `#FBF8F4` |

- Recipe titles and headlines use `font-serif`; UI text uses the sans font (Plus Jakarta Sans).
- Food photography is the hero; cards `rounded-3xl` with warm soft shadows; pills & chips `rounded-full`.

## Screens & flows
1. **Splash** `/` → Welcome after 2.6s. 2. **Welcome** `/welcome`: email → Sign Up, Google/Apple → Preferences.
3. **Sign In** `/signin` → Home; **Sign Up** `/signup` → Preferences. *(TODO: auth)*
4. **Preferences** `/preferences`: diets, cuisines, skill, allergies → Home. *(TODO: persist)*
5. **Home** `/home`: search pill → Search; category row filters feed; recipe of the day; cards → `/recipe#<id>`; cart icon → Shopping list with live count.
6. **Search** `/search`: live filtering by text, meal, cuisine, diet, time, difficulty, fridge ingredients; "Show N recipes" shows results.
7. **Recipe Detail** `/recipe#id`: carousel, follow, servings stepper scales amounts, tick what you have, "Add to list" pushes the rest to the shopping list, steps with timers → Cooking mode.
8. **Cooking Mode** `/cook#id`: one step at a time, timer chips start a live countdown, finish → rate.
9. **Shopping List** `/shopping`: grouped (Produce/Dairy/Pantry), toggle, clear checked, add item sheet, empty state.
10. **Create Recipe** `/create`: 3 steps (photos+title, ingredients+steps builders, category/cuisine/time/servings) → publish modal → Profile.
11. **Saved** `/saved`: collections → saved grid (hearts synced), new collection sheet, empty state.
12. **Profile** `/profile`: avatar edit badge, stats, My recipes / Saved tabs, menu, Log out → Welcome.

## Suggested backend API
```
POST /auth/*                      GET /me, PATCH /me/preferences
GET  /recipes?q=&category=&cuisine=&diet=&maxTime=&difficulty=&ingredients=
GET  /recipes/:id                 POST /recipes (multipart photos)   POST /recipes/:id/ratings
POST /creators/:id/follow         GET/POST/DELETE /me/saved, /me/collections
GET/POST/PATCH/DELETE /me/shopping-list
```

## Rules
- Keep the look: reuse components and token classes; match neighbouring spacing and font sizes.
- Replace mock data at the source (`lib/data.ts`, `lib/store.ts`) with typed fetchers; add skeletons using `Photo`'s gradient look and empty states like the existing ones.
- Mobile-first (390–430px). Links go through `to()`.
- Ask the user for their auth method, image storage and API base URL before inventing them.
