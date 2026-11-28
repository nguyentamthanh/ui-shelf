import briefs from "./design-briefs.json" with { type: "json" };

export function clonePrompt(slug, name, tagline) {
  const brief = briefs[slug];
  const root = `public/clone-sites/${slug}/`;
  return [
    `Build a runnable reproduction of the ${name} website shown in UI Shelf (${tagline}). Deliver the interface and the instructions needed to run it in a fresh workspace.`,
    "Use the UI Shelf capture as the reference for this edition. If you can open the supplied ZIP, extract it and run its project with npm install and npm run dev. It already contains the implementation. Preserve the captured markup, CSS, fonts, media, models and animation runtime. When integrating it into another project, keep its asset URLs and document-level scroll behavior working.",
    `Opening composition\n${brief.layout}`,
    `Page content and interaction\n${brief.flow}`,
    `Phone layout\n${brief.mobile}`,
    `Source files\nThe captured entry is ${root}index.html. The standalone project's app/page.js opens /${slug}/index.html and next.config.mjs resolves its asset URLs. Key paths under ${root}\n${brief.assets.map(file => "- " + file).join("\n")}`,
    `If you only have this text, implement the described layout, content, mobile states and interactions in working code. The original site at ${brief.url} is a secondary visual reference and may have changed since the capture. If exact fonts, footage or 3D assets are unavailable, identify what you approximated and ask for ${slug}.zip to match the capture.`,
    "Verify against the UI Shelf demo at 1440×900, 820×1180 and 390×844. Wait for the opening animation to settle, compare the first viewport and subsequent sections, then exercise the controls described above. Check text wrapping, media crops, layering, menu states, scroll and touch behavior, and failed visual asset requests. Report which views and interactions you actually verified.",
  ].join("\n\n");
}
