# Luma — AI build prompt

You are working on **Luma**, a premium dating app. This project already contains a complete, polished **UI with mock data and no backend** (17 screens). Turn it into a working product **without changing the visual design** unless asked.

## Tech stack
- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS 4 (tokens in `app/globals.css`) · lucide-react icons
- Portraits hot-linked from Unsplash via `photo(id, width)` in `lib/data.ts`
- Shared client state in `lib/store.ts` (`useStore`, `actions`): matches, chat threads, likes/passes, premium flag

> Next.js 16 has breaking changes vs. older versions (e.g. route `params` is a Promise). Check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## Project structure
| Path | Purpose |
|---|---|
| `app/<route>/page.tsx` | Thin route files that re-export a screen |
| `screens/*.tsx` | One file per screen |
| `components/PhoneFrame.tsx` | Device frame on desktop (auto-scales), full-screen on mobile; `BottomNav` on tab routes; full-bleed routes list |
| `components/BottomNav.tsx` | Discover / Likes / Matches (unread badge) / Profile |
| `components/bits.tsx` | `Verified`, `MatchPill`, `ActiveDot`, `Toggle`, two-handle `RangeSlider` |
| `components/ui.tsx` | `Chip`, `Meta`, `PrimaryButton` (rose→lavender gradient), Google/Apple icons |
| `components/Photo.tsx` | Photo with rose gradient placeholder (`tone="dark"` under white text) |
| `components/Overlay.tsx` | `BottomSheet`, `Modal` (portal into the phone) · `components/Toast.tsx` → `useToast()` |
| `lib/data.ts` | **All mock data & types** — people, threads, prompts, notifications, current user |
| `lib/store.ts` | In-memory store — replace with server state + realtime |
| `lib/routes.ts` | `to("/path")` — always use it for links; deep links use a hash (`/person#olivia`, `/chat#olivia`) |

## Design system
| Token | Class | Value |
|---|---|---|
| Rose (primary) | `bg-brand` / `text-brand` | `#FF5F7E` |
| Rose dark | `brand-dark` | `#E8446A` |
| Rose soft | `brand-soft` | `#FFF0F3` |
| Lavender (secondary) | arbitrary | `#8E7CFF` / soft `#F1EEFF` |
| Text / secondary | `text-ink` / `text-muted` | `#1F1F1F` / `#8A8A8A` |
| Borders | `border-line` | `#F2EAEA` |
| CTA gradient | arbitrary | `from-[#ff5f7e] to-[#8e7cff]` |
| Verified / active / safety | arbitrary | `#22A861` (badge `sky-500`) |
| Background | arbitrary | `#FBF7F4` |

Serif (`font-serif`) for names and romantic headlines; sans for UI. Cards `rounded-3xl`, pills `rounded-full`, big portrait photography with dark bottom gradients and white text.

## Screens & flows
1. **Splash** `/` → Welcome. 2. **Welcome**: email → Sign Up; Google/Apple → Setup. 3. **Sign In** → Discover; **Sign Up** → Setup. *(TODO: auth, account recovery)*
4. **Setup** `/setup` (4 steps: photos, basics+intention, interests max 6, prompt) → Preferences.
5. **Preferences** `/preferences`: age range, distance, show me, goals, lifestyle, interests → Discover. *(TODO: persist)*
6. **Discover** `/discover`: drag the top card (or use buttons) to pass/like/super-like; mutual likes (`likesYou`) open the match modal; message button opens Chat; tap card → Profile Detail.
7. **Profile Detail** `/person#id`: tap-through photos, compatibility card (shared interests), prompts, lifestyle, like + message, flag → Safety.
8. **Matches** `/matches`: new matches row, daily pick, thread list (search), empty state. 9. **Chat** `/chat#id`: text, voice-note player, photo, emoji reactions (tap bubble / double-tap), typing indicator + auto reply, date-prompt chips.
10. **Date Prompts** `/prompts#id`: category cards → "Send prompt" posts into the chat.
11. **Likes You** `/likes`: locked/blurred grid vs. unlocked (Premium); filters; upgrade card → Premium.
12. **Safety** `/safety`: verification flow, privacy toggles, block/report, tips. 13. **Notifications** `/notifications`: grouped, unread, "Read all".
14. **Edit Profile** `/edit`: tap two photos to swap order, bio, prompt, interests, goal. 15. **Account** `/account`: completion meter, menu, log out.
16. **Premium** `/premium`: monthly/yearly plans → upgrade flips `premium` in the store and unlocks Likes You.

## Data model (see `lib/data.ts`)
- `Person { id, name, age, city, km, match, verified, active, job, bio, goal, photos[], interests[], lifestyle[], prompts[], likesYou }`
- `MatchThread { personId, unread, last, time, messages: Message[] }`, `Message { id, from, text?, voice?, photo?, reaction?, time }`
- `datePrompts: Record<Category, string[]>`, `notifications` grouped by Today / This week / Earlier, `me`

## Suggested backend API
```
POST /auth/*, POST /auth/recover        GET/PATCH /me, PUT /me/photos (order), PUT /me/prompts
GET  /discover?cursor=                  POST /swipes { personId, action: like|pass|super } -> { matched }
GET  /people/:id                        GET /likes-you (premium)
GET  /matches                           GET/POST /matches/:id/messages (websocket for realtime, voice/photo uploads)
GET/PUT /me/preferences                 POST /verification, POST /reports, POST /blocks
POST /billing/subscribe, GET /notifications
```

## Rules
- Keep the look: reuse components and token classes; match neighbouring spacing and sizes.
- Replace mock data at the source (`lib/data.ts`, `lib/store.ts`); add skeletons using `Photo`'s gradient look and empty states like `Matches.tsx`.
- Mobile-first (390–430px). Links go through `to()`.
- Safety first: never ship real photos/PII in mock data, keep report/block one tap away, and ask the user for their auth, media storage, realtime and payments providers before inventing them.
