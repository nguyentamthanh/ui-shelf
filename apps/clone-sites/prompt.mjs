import briefs from "./design-briefs.json" with { type: "json" };
import archives from "./drive.json" with { type: "json" };

export function clonePrompt(slug, name, tagline) {
  const brief = briefs[slug];
  const archive = archives[slug];
  const fallback = archive
    ? ` The published archive fallback is:\nhttps://drive.usercontent.google.com/download?id=${archive.id}&export=download&confirm=t\n`
    : "\n";

  return [
    `# Reproduce the UI Shelf capture of ${name}\n${tagline}. Build a standalone project from the captured code and media. Use the UI Shelf demo as the visual and motion reference for this edition.`,
    `## Source archive\nUse the gallery download below when reachable.${fallback}Extract into a clean project folder. Run npm install and npm run dev. Serve the captured entry at /${slug}/index.html and keep the redirect from /. Save each captured asset under its original relative path inside public/clone-sites/${slug}/. The capture root below can supply files or repairs missing from the ZIP. Save the actual responses locally, including images, posters, video, fonts, audio, 3D models, textures, shaders, and decoders as applicable. Preserve responsive sources, local fixtures and framework URL rewrites. When the gallery download is inaccessible, use the published archive or an attached ZIP.`,
    `## Desktop opening\n${brief.layout}`,
    `## Phone opening\n${brief.mobile}`,
    `## Scroll, animation and controls\n${brief.flow}\nKeep the captured JavaScript and CSS in their existing order. Reuse the site’s own scroll container, scene anchors, camera, layout breakpoints and timing. Play through the loading and entry states before judging the hero. Exercise one named action and, where scroll drives the scene, compare forward and reverse at the same position.`,
    `## Asset checklist\nUse the shipped files at these paths relative to the capture root:\n${brief.assets.map(file => "- " + file).join("\n")}`,
    ...(brief.captureUpdate ? [`## Capture updates\n${brief.captureUpdate}`] : []),
    `## Missing assets\nCheck for the requested path in the ZIP and capture first. For an asset missing from both, try the same asset at its original URL on ${brief.url} and check that it matches the captured scene or responsive variant. Keep the asset with the project. List remaining missing assets by path and identify where they affect the result. Use the captured content for services and transactions in this local demo.`,
    "## Verify and deliver\nRun the project on a separate local origin. Compare with the UI Shelf demo at 1440×900 and 390×844. Wait for the same loader, gate, or visible scene. Capture the opening and the next reachable state on both. Compare fonts, responsive crops and the named controls. For moving scenes, compare the same camera or video point, check failed visual requests, and report what you verified and what still differs.",
  ].join("\n\n");
}
