# EcoCycle — AI build prompt

You are working on **EcoCycle**, a mobile-first waste management & recycling app. This project already contains a complete, pixel-polished **UI with mock data and no backend**. Your job is to turn it into a working product **without changing the visual design** unless asked.

## Tech stack
- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS 4 (tokens in `app/globals.css`) · lucide-react icons
- No UI library — all components are hand-written in `components/` and `screens/`

> Next.js 16 has breaking changes vs. older versions (e.g. route `params` is a Promise). Check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## Project structure
| Path | Purpose |
|---|---|
| `app/<route>/page.tsx` | Thin route files that re-export a screen |
| `app/layout.tsx` | Wraps everything in `PhoneFrame` |
| `screens/*.tsx` | One file per screen (all UI lives here) |
| `components/PhoneFrame.tsx` | Device frame on desktop, full-screen on mobile; shows `BottomNav` on tab routes; hosts toasts |
| `components/BottomNav.tsx` | Tabs: Home / History / Map / Profile |
| `components/Header.tsx` | Back button + title |
| `components/Overlay.tsx` | `BottomSheet` and `Modal` (portal into the phone frame) |
| `components/Toast.tsx` | `useToast()` → `toast("message")` |
| `components/FakeMap.tsx` | SVG placeholder map + `Pin` (replace with a real map SDK) |
| `lib/data.ts` | **All mock data and types** — start here when wiring a backend |
| `lib/routes.ts` | `to("/path")` helper — always use it for links |

## Design tokens
Use Tailwind classes, never hard-coded hex values for these:

| Token | Class | Value |
|---|---|---|
| Brand | `bg-brand` / `text-brand` | `#2E7D32` |
| Brand dark | `brand-dark` | `#1B5E20` |
| Brand soft | `brand-soft` | `#E8F5E9` |
| Ink (text) | `text-ink` | `#1F2A24` |
| Muted | `text-muted` | `#7A857F` |
| Line (borders) | `border-line` | `#E8ECE9` |

Category colors live in `lib/data.ts` (`color` + `soft` for each category). Font: Plus Jakarta Sans. Radius: cards `rounded-2xl`, primary buttons `rounded-2xl`/`rounded-xl`, pills `rounded-full`.

## Screens & flows
1. **Welcome** `/`: Get Started or "I already have an account" → Home. *(TODO: real sign-up / sign-in)*
2. **Home** `/home`: monthly total (kg, % change), quick actions (Schedule, Pickup → Track, Drop Off → Map, Tutorial → Categories), category grid (deep link `/categories#<id>`), next-collection card → Track.
3. **Schedule Pickup** `/schedule`: week date picker, 4 time slots, address card, notes, Confirm → success modal → Track. *(TODO: POST a pickup request)*
4. **Waste Categories** `/categories`: list → bottom sheet with examples / do / don't.
5. **Track Pickup** `/track`: map with route + animated truck, ETA bubble, driver card (chat / call), stepper Assigned → On the way → Arrived. *(TODO: live location via polling / websocket)*
6. **History** `/history`: tabs All / Pickup / Drop Off, totals. *(TODO: paginated API)*
7. **Drop-off Locations** `/map`: search, type chips, selectable pins, location card + Get Directions. *(TODO: real map + geolocation)*
8. **Profile** `/profile`: user info, Green Points, menu (Address, Notification, Payment, Help, About), Log Out → Welcome.

## Data model (see `lib/data.ts`)
- `Category { id, name, desc, icon, color, soft, examples[], dos[], donts[] }`
- `HistoryItem { id, category, weight, date, time, type: "pickup" | "dropoff" }`
- `DropLocation { id, name, type: "recycling" | "tps" | "ewaste", distance, minutes, address, hours, x, y }`
- `user { name, email, address, points }`, `timeSlots[]`

## Suggested backend API (adapt to the user's real API)
```
POST /auth/login, POST /auth/register, GET /me
GET  /stats/monthly                -> { totalKg, changePct }
GET  /pickups/next                 -> next scheduled pickup
POST /pickups                      { date, slot, addressId, notes }
GET  /pickups/:id/tracking         -> { status, driver, eta, location }
GET  /history?type=&page=          -> HistoryItem[]
GET  /locations?type=&q=&lat=&lng= -> DropLocation[]
GET  /addresses, POST /addresses
```

## Rules
- Keep the existing look: reuse the components and token classes; match spacing and font sizes of neighbouring code.
- Replace mock data at the source (`lib/data.ts`) with typed fetchers; add loading and empty states that match the current style.
- Keep every screen mobile-first (max width 390–430px). `PhoneFrame` handles the desktop frame.
- Links must go through `to()` from `lib/routes.ts`.
- Ask the user for API base URLs, auth method and map provider before inventing them.
