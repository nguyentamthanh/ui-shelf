# UI Shelf

A gallery of interactive app UIs. Each UI can be previewed live, then downloaded as a standalone Next.js + Tailwind project with an `AI_PROMPT.md`, so an AI coding assistant can build the real app on top of it.

```bash
npm install
npm run dev     # also regenerates public/downloads/*.zip
```

## Routes
| Route | What |
|---|---|
| `/` | Gallery (search + tag filter) |
| `/ui/<slug>` | Detail page: live phone preview, screen list, download, copy AI prompt |
| `/demo/<slug>/<screen>` | The app itself (what the preview iframe shows) |
| `/downloads/<slug>.zip` | Generated at build time by `scripts/build-downloads.mjs` |

## Project layout
```
apps/
  registry.ts          # list of all apps in the gallery
  types.ts
  <slug>/
    app.json           # name, tagline, tags, colors, screens[]
    index.ts           # { meta, Frame, screens } for the gallery
    AI_PROMPT.md       # spec shipped in the zip
    theme.css          # .theme-<slug> { --brand, --brand-dark, --brand-soft, --ink, --muted, --line }
    components/ screens/ lib/   # copied into the zip as-is
styles/base.css        # shared Tailwind tokens + animations (also shipped in every zip)
scripts/               # zip builder + README template for downloads
components/gallery/    # gallery-only UI
lib/site.ts            # gallery name / tagline
```

## Adding a new app UI
1. Copy `apps/ecocycle` to `apps/<new-slug>`, then:
   - edit `app.json` (slug must match the folder) and `theme.css` (rename the class to `.theme-<new-slug>` and put it on your Frame's root element),
   - set `BASE = "/demo/<new-slug>"` in `lib/routes.ts`,
   - replace `screens/`, `components/`, `lib/data.ts` and `AI_PROMPT.md`.
2. Map every screen in `index.ts` (keys = `app.json` `screens[].path`).
3. Add one line to `apps/registry.ts`.
4. *(Optional)* Add a gallery cover at `apps/<slug>/cover.webp` (or `.png`/`.jpg`), ideally 4:3, around 1600×1200, with the important part at the top. Without a cover, the card shows a live mini-demo of `app.json` → `previewPath` (or the start screen). Restart `npm run dev` after adding a cover.
5. `npm run build`: the gallery card, detail page, demo routes and zip are generated automatically.

### Rules for app code (so the zip runs standalone)
- Inside `apps/<slug>/` use **relative imports only**. Never import gallery code (`@/components/gallery`, `@/apps/...`).
- Every link or `router.push` goes through `to()` from `lib/routes.ts`.
- Use the token classes (`bg-brand`, `text-ink`, `text-muted`, `border-line`, ...) instead of hard-coded theme colors.
- Overlays (sheets, modals, toasts) must render inside the Frame, not `position: fixed` on the page.

## Sign-in & pricing (UI only)
"Copy AI prompt" is a Pro feature. `components/gallery/AuthProvider.tsx` holds the flow: signed-out → Google account chooser, signed-in Free → pricing (Monthly $9 / Yearly $79), Pro → copies. State is faked in `localStorage` (`uishelf-auth`); there is no backend. To go live, replace `signIn` with Google OAuth and `upgrade` with a Stripe checkout, keeping `gate(action)` as is. Downloads stay free.

## Deploy
Static site, deployed on Vercel with zero config (`npx vercel --prod`).
