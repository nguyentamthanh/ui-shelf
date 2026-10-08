# Kage — AI build prompt

You are working on **Kage**, a complete responsive landing page for a hidden Kyoto temple experience. It is ThreeUI's `KageLandingPage` (MIT, © Meng To — see `THREEUI_LICENSE`), vendored from its exact source and mounted in a Next.js app. Keep the authored page intact; customise it through the component props or by editing the page deliberately.

## Tech stack
- Next.js 16 (App Router) · React 19 · TypeScript
- The page itself is a self-contained HTML document: `public/landing-pages/kage.html` with its local Three.js runtime (`three.min.js`), inline-font stylesheet (`fonts.css`) and image layers under `public/landing-pages/secret-pathways-assets/`
- React wrapper from ThreeUI in `components/threeui/`: `KageLandingPage` → `LandingPageFrame` (same-origin iframe) + `usePageTypography` (appends one override stylesheet to the frame's `<head>`; the HTML file stays byte-exact)

> Next.js 16 has breaking changes vs. older versions. Check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## Project structure
| Path | Purpose |
|---|---|
| `app/page.tsx` | Re-exports `screens/Landing.tsx` |
| `screens/Landing.tsx` | The configured usage: `<div className="shader-frame"><KageLandingPage …props /></div>` |
| `components/WebFrame.tsx` | Full-viewport container (no device chrome) |
| `components/threeui/LandingPages.tsx` | `KageLandingPage` (extracted from ThreeUI's `LandingPages.tsx`) |
| `components/threeui/LandingPageFrame.tsx`, `pageTypography.ts`, `pageRecipes.ts` | ThreeUI source, unmodified |
| `components/threeui/style.css` | Published `@designcodeio/threeui/style.css` (what the usage imports) |
| `components/threeui/threeui.css` | Raw source stylesheet, kept for reference — not imported (it points at a font file that ships separately) |
| `public/landing-pages/kage.html` | The authored page: navigation, scroll chapters, Three.js world, responsive CSS |
| `THREEUI_LICENSE` | MIT notice — keep it with the code |

## Customisation props (`KAGE_TYPOGRAPHY` in `pageRecipes.ts`)
| Prop | Default | Range / options |
|---|---|---|
| `headingFont` / `bodyFont` | `"onest"` | `onest`, `instrument-serif`, `newsreader`, `geist` (non-Onest faces load from Google Fonts) |
| `headingWeight` | `"400"` | `400 500 600 700` |
| `bodyWeight` | `"300"` | `300 400 500 600` |
| `primaryColor` | `#e0231c` (vermilion; `--ember` is retoned with it) | any hex |
| `headingSize` | `46` px (hero ceiling; section heading follows at 60/46) | 30–72 |
| `bodySize` | `17` px | 13–24 |
| `headingLetterSpacing` | `-0.012` em | −0.06–0.12 |

## Typical tasks
- **Rebrand:** change copy, chapter titles and images inside `kage.html`; swap `primaryColor`.
- **Wire CTAs:** point the page's buttons/links to your booking or newsletter endpoints (forms live in the HTML).
- **Split into React:** if asked, port sections from `kage.html` into React components incrementally, keeping the Three.js scene in its own client component and preserving the responsive breakpoints.

## Rules
- Do not reformat or "clean up" `kage.html`, `fonts.css` or `three.min.js` unless the task requires it — they are the authored source.
- Keep `THREEUI_LICENSE` and the attribution comment in `LandingPages.tsx`.
- Test at desktop (1440), tablet (820) and mobile (390) widths after any change.
