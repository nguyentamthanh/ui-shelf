import { existsSync } from "node:fs";
import path from "node:path";
import { Fragment } from "react";
import type { AppUI } from "../types";
import catalog from "./catalog.json";
import ClonePreview from "./ClonePreview";

export const cloneApps: AppUI[] = catalog.flatMap(([slug, name, tagline, category]) => {
  if ((!process.env.VERCEL && !existsSync(path.join(process.cwd(), "public", "downloads", slug + ".zip"))) ||
      !existsSync(path.join(process.cwd(), "public", "clone-sites", slug, "index.html"))) return [];
  const entry = { path: "", title: name, file: "public/clone-sites/" + slug + "/index.html", description: tagline };
  return [{
    Frame: Fragment,
    screens: { "": () => <ClonePreview slug={slug} title={name} /> },
    meta: {
      slug, name, tagline, platform: "Web", description: "", tags: ["Web", category],
      colors: [], frame: "app/layout.js", screens: [entry],
      capturedSite: true,
    },
  }];
});
