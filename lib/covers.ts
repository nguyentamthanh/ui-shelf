import fs from "node:fs";
import path from "node:path";

export const COVER_EXTS = ["webp", "png", "jpg", "jpeg", "avif"];

/**
 * Public URL of an app's gallery cover, if apps/<slug>/cover.<ext> exists.
 * scripts/build-downloads.mjs copies it to public/covers/<slug>.<ext> before dev/build.
 */
export function coverUrl(slug: string) {
  if (fs.existsSync(path.join(process.cwd(), "public", "clone-covers", slug + ".webp"))) return `/clone-covers/${slug}.webp`;
  const ext = COVER_EXTS.find((e) => fs.existsSync(path.join(process.cwd(), "apps", slug, `cover.${e}`)));
  return ext ? `/covers/${slug}-thumb.webp` : undefined;
}
