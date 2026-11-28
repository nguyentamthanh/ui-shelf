import fs from "node:fs";
import path from "node:path";

// Every captured site owns its original URL space, including framework asset paths.
/** @param {string[]} slugs */
export function cloneRouting(slugs) {
  const aliases = [];
  for (const slug of slugs) {
    const dir = path.join(process.cwd(), "public", "clone-sites", slug);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir, { recursive: true })) {
      const rel = String(file).split(path.sep).join("/");
      if (!rel.endsWith(".html")) continue;
      const pretty = ("/" + slug + "/" + rel).replace(/(?:\/index)?\.html$/, "").replace(/\/$/, "");
      aliases.push({ source: pretty, destination: "/clone-sites/" + slug + "/" + rel });
    }
  }

  const site = "/:site(" + slugs.join("|") + ")";
  return {
    beforeFiles: [
      { source: "/noomo/_vercel/image", has: [{ type: /** @type {const} */ ("query"), key: "url", value: "/(?<image>[^?]+)(?:\\?.*)?" }], destination: "/clone-sites/noomo/:image*" },
      { source: "/apechain/:page+", has: [{ type: /** @type {const} */ ("query"), key: "_rsc" }], destination: "/clone-sites/apechain/:page+.rsc" },
    ],
    afterFiles: [
      ...aliases,
      ...slugs.filter(s => ["noomo", "immersive-g", "primland", "hubtown"].includes(s)).map(s => ({
        source: "/" + s + "/:page((?!_)[^.]*)", destination: "/clone-sites/" + s + "/index.html",
      })),
      { source: site + "/:asset+", destination: "/clone-sites/:site/:asset+" },
    ],
    fallback: slugs.map(slug => ({
      source: "/:asset+",
      has: [{ type: /** @type {const} */ ("header"), key: "referer", value: "https?://[^/]+/" + slug + "/.*" }],
      destination: "/clone-sites/" + slug + "/:asset+",
    })),
  };
}
