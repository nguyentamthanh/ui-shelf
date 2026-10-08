# Bulky AI — AI build prompt

You are working on **Bulky AI**, a dark-mode calorie tracker for people who want to gain weight and build muscle. This project already contains a complete, polished **UI with mock data and no backend** (12 screens). Turn it into a working product **without changing the visual design** unless asked.

## Tech stack
- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS 4 (tokens in `app/globals.css`) · lucide-react icons
- Food photos hot-linked from Unsplash via `photo(id, width)` in `lib/data.ts`
- Shared client state in `lib/store.ts` (`useStore`, `useTotals`, `actions`): meals, daily tasks, plan, premium, reminders

> Next.js 16 has breaking changes vs. older versions (e.g. route `params` is a Promise). Check `node_modules/next/dist/docs/` before using unfamiliar APIs.
> `useStore` selectors must return stable values (state slices); derive objects with `useMemo` like `useTotals` does.

## Project structure
| Path | Purpose |
|---|---|
| `app/<route>/page.tsx` | Thin route files that re-export a screen |
| `screens/*.tsx` | One file per screen |
| `components/PhoneFrame.tsx` | Device frame on desktop (auto-scales), full-screen on mobile; `BottomNav` on tab routes; full-bleed routes list |
| `components/BottomNav.tsx` | Home / Foods / **Scan** (center) / Progress / Profile |
| `components/bits.tsx` | `ProgressRing`, `Bar`, `Toggle`, SVG `LineChart` |
| `components/ui.tsx` | `Chip`, `PrimaryButton` (blue→cyan), `GhostButton`, `SectionTitle`, Google/Apple icons |
| `components/Overlay.tsx` | `BottomSheet`, `Modal` (portal into the phone) · `components/Toast.tsx` → `useToast()` |
| `lib/data.ts` | **All mock data** (foods, meals, tasks, charts) and `computePlan()` |
| `lib/store.ts` | In-memory store — replace with server state |
| `lib/routes.ts` | `to("/path")` — always use it for links |

## Design system (dark first)
| Token | Class | Value |
|---|---|---|
| Electric blue | `bg-brand` / `text-brand` | `#3B82F6` |
| Blue soft (tinted surface) | `bg-brand-soft` | `#16233D` |
| Cyan accent | arbitrary | `#22D3EE` |
| Text / secondary | `text-ink` / `text-muted` | `#F5F5F7` / `#8E8E99` |
| Borders | `border-line` | `#26262D` |
| Page / card / raised | arbitrary | `#0E0E12` / `#17171D` / `#1F1F27` |
| CTA gradient | arbitrary | `from-[#3b82f6] to-[#22d3ee]` |
| Streak orange / fat | arbitrary | `#FF9F0A` |

Cards `rounded-3xl` with `border-white/5`, pills `rounded-full`, big bold numerals, subtle gradients. Never use pure white surfaces.

## Screens & flows
1. **Splash** → Welcome → Sign Up → **Onboarding** (gender, height, weight, goal weight, activity, experience, goal type, result) → **Paywall** → Home. Sign In → Home.
2. **Onboarding** result uses `computePlan()` (Mifflin-St Jeor × activity + surplus 150/300/500 kcal, protein 1.8 g/kg) and saves it with `actions.setPlan`.
3. **Home**: calorie ring + remaining, protein bar, streak chip, AI scan CTA, motivational message (changes with remaining calories), weight/goal/level, today's meals, daily tasks (toggle = XP).
4. **Camera**: scan → 1.8s analyzing → result sheet (macros, portion 0.5×–2×) → "Log meal" adds to the store and returns Home. *(TODO: real camera + vision model)*
5. **Foods**: categories, search, "+" logs instantly, tap opens detail sheet. 6. **Progress**: weight chart (7/30/90d), streak calendar, calorie consistency, weekly summary, transformation photos.
7. **Profile**: subscription, editable goals (sheet), reminders & notification toggles, notification preview → **Notifications** (lock-screen concept), log out.

## Suggested backend API
```
POST /auth/*                    GET/PATCH /me, PUT /me/plan
POST /meals/analyze  (image -> { name, kcal, protein, carbs, fat, confidence })   POST/GET/DELETE /meals
GET  /foods?category=&q=        GET /progress/weight?range=   POST /progress/photos
GET  /streak, GET/PATCH /tasks  PUT /me/reminders (+ push tokens), POST /billing/trial
```

## Rules
- Keep the look: reuse components and token classes; match spacing and sizes of neighbouring code.
- Replace mock data at the source (`lib/data.ts`, `lib/store.ts`); add skeleton/empty states in the same dark style.
- Mobile-first (390–430px). Links go through `to()`.
- Nutrition numbers are estimates — keep a short disclaimer in any production health UI, and ask the user for their auth, vision model, storage and payments providers before inventing them.
