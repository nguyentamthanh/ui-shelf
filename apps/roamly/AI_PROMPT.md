# Roamly — AI build prompt

You are working on **Roamly**, an AI-powered travel planning app. This project already contains a complete, polished **UI with mock data and no backend** (14 screens). Your job is to turn it into a working product **without changing the visual design** unless asked.

## Tech stack
- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS 4 (tokens in `app/globals.css`) · lucide-react icons
- Photos are hot-linked from Unsplash via `photo(id, width)` in `lib/data.ts`
- No UI library — all components are hand-written in `components/` and `screens/`

> Next.js 16 has breaking changes vs. older versions (e.g. route `params` is a Promise). Check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## Project structure
| Path | Purpose |
|---|---|
| `app/<route>/page.tsx` | Thin route files that re-export a screen |
| `app/layout.tsx` | Wraps everything in `PhoneFrame` |
| `screens/*.tsx` | One file per screen |
| `components/PhoneFrame.tsx` | Device frame on desktop (auto-scales to the window), full-screen on mobile; status bar; `BottomNav` on tab routes; full-bleed routes list |
| `components/BottomNav.tsx` | Tabs: Explore / Trips / Planner / Memories / Profile |
| `components/ui.tsx` | `Chip`, `Meta` pill, `Rating`, `SaveButton`, `PrimaryButton`, `SectionTitle`, Google/Apple icons |
| `components/Photo.tsx` | Photo with gradient placeholder; children render on top |
| `components/AuthForm.tsx` | Shared sign-in / sign-up form |
| `components/MiniMap.tsx` | SVG map placeholder (replace with Mapbox / Google Maps) |
| `components/Overlay.tsx` | `BottomSheet` and `Modal` (portal into the phone frame) |
| `components/Toast.tsx` | `useToast()` → `toast("message")` |
| `lib/data.ts` | **All mock data and types** — start here when wiring a backend |
| `lib/routes.ts` | `to("/path")` helper — always use it for links |

## Design system
| Token | Class | Value |
|---|---|---|
| Primary (ocean blue) | `bg-brand` / `text-brand` | `#3A86FF` |
| Primary dark | `brand-dark` | `#1F6FE5` |
| Primary soft | `brand-soft` | `#EAF2FF` |
| Text (charcoal) | `text-ink` | `#1F1F1F` |
| Secondary text | `text-muted` | `#8A8A8A` |
| Borders | `border-line` | `#EFEFEC` |
| Sunset accent | arbitrary | `#FF8A3D` |
| Teal accent (AI / recommendations) | arbitrary | `#14B8A6` |
| Background | arbitrary | `#FAFAF8` |

- Photography is the hero: big image cards (`rounded-3xl`), bottom-up dark gradient overlays, white text on photos.
- Pill buttons and chips (`rounded-full`), cards `rounded-2xl`/`rounded-3xl`, soft shadows (`shadow-sm` → `shadow-xl shadow-brand/30` for CTAs).
- Frosted glass on photos: `bg-white/25 backdrop-blur-md`.
- Font: Plus Jakarta Sans; headings bold with `tracking-tight`.

## Screens & flows
1. **Splash** `/`: auto-advances to Welcome after 2.6s (or on tap).
2. **Welcome** `/welcome`: Email → Sign Up; Google / Apple → Preferences; "Sign in" link. *(TODO: real OAuth)*
3. **Sign In** `/signin` → Home. **Sign Up** `/signup` → Preferences. *(TODO: auth provider)*
4. **Preferences** `/preferences`: step 1 (styles, favorite destinations, budget slider, pace), step 2 (interests) → Home. *(TODO: persist to user profile)*
5. **Home** `/home`: search filters trending list; AI prompt → Planner; category chips filter; featured carousel (auto-rotates); cards → Trip Details via `/trip#<destinationId>`.
6. **AI Trip Planner** `/planner`: form (destination, dates, travelers, budget, interests) → fake 1.8s generation → chat reply + day cards → Itinerary. *(TODO: call an LLM, stream the result, save the trip)*
7. **Trip Details** `/trip#id`: photo carousel, weather, budget (→ Budget), map, highlights, attractions (→ Places), restaurants, Save / Plan this trip (→ Itinerary).
8. **Itinerary** `/itinerary`: tabs Itinerary / Map / Notes; collapsible days; remove activity; "Add Activity" sheet adds to a day + time slot.
9. **Explore Places** `/places`: search + type chips; "Add to trip" toggle.
10. **Budget Tracker** `/budget`: ring + category bars recompute when you add an expense via the sheet.
11. **Travel Memories** `/memories`: Memories (photo collages) / Journal tabs, share, Add Memory.
12. **Saved Trips** `/trips`: collections with counts; Favorites shows the empty state.
13. **Profile** `/profile`: stats, Trips/Saved/Memories photo grid, settings rows, Log out → Welcome.

## Data model (see `lib/data.ts`)
- `Destination { id, name, country, image, rating, reviews, budget, days, tag }`
- `Place { id, name, area, type, rating, image, price }`
- `Day { day, title, date, activities: Activity[] }`, `Activity { id, slot, title, place, time, image, transport? }`
- `budget { total, spent, categories: ExpenseCat[], recent[] }`
- `memories[] { date, place, note, photos[] }`, `savedTrips[] { id, title, image, dates, status, people }`, `user`

## Suggested backend API (adapt to the user's stack)
```
POST /auth/*                         (email, Google, Apple)
GET  /me, PATCH /me/preferences
GET  /destinations?category=&q=      GET /destinations/:id
POST /ai/itinerary  { destination, dates, travelers, budget, interests }  -> streamed Day[]
GET  /trips, POST /trips, GET /trips/:id, PATCH /trips/:id/itinerary
GET  /places?destination=&type=&q=   POST /trips/:id/places
GET  /trips/:id/expenses, POST /trips/:id/expenses
GET  /memories, POST /memories (photo upload)
```

## Rules
- Keep the existing look: reuse components and token classes; match spacing and font sizes of neighbouring code.
- Replace mock data at the source (`lib/data.ts`) with typed fetchers; add skeleton loading states (use `Photo`'s gradient look) and empty states like the one in `screens/Trips.tsx`.
- Mobile-first (390–430px wide). `PhoneFrame` handles desktop.
- Links must go through `to()` from `lib/routes.ts`.
- Ask the user for their AI provider, auth method, map provider and API base URL before inventing them.
