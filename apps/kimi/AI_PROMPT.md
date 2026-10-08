# KIMI — AI build prompt

You are working on **KIMI**, a one-page driver site. The page is one file, `public/landing-pages/kimi.html` (HTML + CSS + one ES module). It uses three.js 0.185 and Lenis 1.3.26 through an import map; everything else is hand-written.

## Structure
- **Hero:** a WebGL scene (depth-parallax portrait, a Draco GLB helmet that burns away, a cursor-trail reveal mask, a contour backdrop) behind the masthead, name, two bracket panels and a footer row. A loading veil lifts when the scene has compiled.
- **Sticky stack:** hero, season and timeline pin in turn; the covered block recedes (scale 0.9, shade 55%).
- **Season:** a 2560×1440 map: 8,004-dot halftone, crawling grid, hub ping, the track ribbon and a 6-second lap on a canvas. The cursor becomes a chequer reticle over the dots.
- **Timeline:** seven plates with three parallax layers per row and a rail marker that turns five times.
- **Paddock and footer:** a marching-squares contour canvas, panels with corner brackets, a five-round calendar strip, a parallax figure.

## Rules and notes
- Springs (`Spr`, `Motion`), text reveals (`data-tx`), in-view reveals (`data-iv`) and scroll triggers are plain JS near the top of the module.
- The rem grid scales with the viewport (`html` media queries; JS above 1920px). The lower blocks use `--u` (one design pixel in `cqw`).
- A failed load shows an orange banner naming the URL. Without WebGL, `html.no-gl` shows the static portrait and the veil lifts at once. `?nogl` forces that, and `?noloader` skips the wait.
- **Assets are hotlinked** from `storage.getlayers.ai/assets/kimi-04a9449ab2/`. The photos show a real person and the helmet and suit carry a real team's marks; the copy (stats, results, quotes) is placeholder. Replace the photos, marks and copy before any real use.
- Internal links (`/driver`, `/season`…) are placeholders and are ignored in this demo.
- Next.js 16 has breaking changes; check `node_modules/next/dist/docs/` before using unfamiliar APIs.
