# DentaCare — AI build prompt

You are working on **DentaCare**, a premium dental-care app (find dentists, book, pay, video consults, records, habit tracking). This project already contains a complete, polished **UI with mock data and no backend** (24 screens). Turn it into a working product **without changing the visual design** unless asked.

## Tech stack
- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS 4 (tokens in `app/globals.css`) · lucide-react icons
- Dentist/clinic photos hot-linked from Unsplash via `photo(id, width)` in `lib/data.ts`; all "3D" glossy visuals (tooth, shield, calendar, folder, treatment icons) are hand-built SVG in `components/Art3D.tsx`
- Shared client state in `lib/store.ts` (`useStore`, `actions`): appointments, booking draft, chat threads, saved items, health tracker

> Next.js 16 has breaking changes vs. older versions (e.g. route `params` is a Promise). Check `node_modules/next/dist/docs/` before using unfamiliar APIs.
> `useStore` selectors must return stable values (state slices) — derive objects with `useMemo`.

## Project structure
| Path | Purpose |
|---|---|
| `app/<route>/page.tsx` | Thin route files that re-export a screen |
| `screens/*.tsx` | One file per screen |
| `components/PhoneFrame.tsx` | Device frame on desktop (auto-scales), full-screen on mobile; `FULL_BLEED` routes sit under the status bar |
| `components/BottomNav.tsx` | Floating glass tab bar: Home / Records / Messages / Profile (`NAV_ROUTES` lists every route that shows it) |
| `components/ui.tsx` | `Card`, `Chip`, `PrimaryButton`, `GlassButton`, `Field`, `Badge`, `SectionTitle`, Google/Apple icons |
| `components/Art3D.tsx` | `Tooth`, `ToothHero`, `Shield`, `CalendarArt`, `CheckBadge`, `TreatIcon`, `FolderArt` |
| `components/DentistCard.tsx` | Dentist card (list + compact) and `SaveHeart` |
| `components/Overlay.tsx` | `BottomSheet`, `Modal` (portal into the phone) · `components/Toast.tsx` → `useToast()` |
| `lib/data.ts` | **All mock data & types** — dentists, treatments, clinics, appointments, threads, records |
| `lib/routes.ts` | `to("/path")` — always use it for links; deep links use hashes (`/dentist#michael`, `/treatment#whitening`, `/clinic#bright`, `/messages#sarah`) |

## Design system (icy glass)
| Token | Class / value |
|---|---|
| Deep dental blue | `#075A92` (headings, selected nav) |
| Aqua → sky gradient (CTAs, selected states) | `from-[#24d4df] to-[#3ba5ff]` |
| Primary accent | `text-brand` / `bg-brand` = `#1AA7D9` |
| Powder blue surfaces | `bg-brand-soft` = `#EAF6FF`, borders `border-line` |
| Text / secondary | `text-ink` `#17324A` / `text-muted` `#72889A` |
| Glass card | `border border-white bg-white/70 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(7,90,146,0.25)]` (`Card`) |

Rounded 18–28px, pill buttons/chips/inputs, soft cyan glow on selected items, glossy 3D art on hero areas. No blood, damaged teeth or intimidating imagery.

## Screens & flows
Splash → Welcome → Sign In / Create Account → **Onboarding** → **Home**. Home → Find a Dentist (list/map) → **Dentist Profile** → **Book Appointment** (date, slot, In-Clinic/Video, treatment, notes) → **Payment & Checkout** (breakdown, promo `SMILE10`, Apple Pay/card/insurance) → **Appointment Confirmed**. Home → Treatments → Treatment Details → Book. **Appointments** (upcoming/completed/cancelled, cancel sheet, reschedule). **Video Consultation** (timer, mute/camera, notes). **Messages** (list + chat with appointment card, typing, auto-reply). **Records**, **Oral Health Tracker**, **Emergency** (24h clinics, urgent booking), **Clinic Details**, **Notifications**, **Saved**, **Profile**, **Design System**.

## Data model (see `lib/data.ts`)
`Dentist`, `Treatment` (8 kinds), `Appointment { dentistId, treatment, date, time, mode, status, price }`, `Thread/Msg`, `records[]`, `clinics[]`, booking `Draft` in the store.

## Suggested backend API
```
POST /auth/*                            GET/PATCH /me, PUT /me/preferences
GET  /dentists?q=&specialty=&lat=&lng=  GET /dentists/:id, /clinics/:id
GET  /dentists/:id/slots?date=          POST /appointments { dentistId, treatment, date, time, mode, notes }
POST /payments/intent, POST /promo/validate     PATCH /appointments/:id (cancel/reschedule)
POST /video/rooms (WebRTC/Twilio token)         GET/POST /threads/:id/messages (websocket)
GET  /records, GET /me/tracker, POST /me/tracker/log, GET /emergency/clinics
```

## Rules
- Keep the look: reuse components, tokens and `Art3D`; match neighbouring spacing and sizes.
- Replace mock data at the source (`lib/data.ts`, `lib/store.ts`); add skeletons in the same glass style and warm empty states like `Saved.tsx`.
- Mobile-first (390–430px). Links go through `to()`.
- Healthcare data is sensitive: never log PHI, require auth on records/messages, and ask the user for their auth, video, payments and storage providers before inventing them.
