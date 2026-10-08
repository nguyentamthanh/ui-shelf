#!/usr/bin/env node
/**
 * Move images downloaded from the Gemini app into a manifest's raw folder, named by id.
 * Files are matched by creation time, oldest first, so download them in the same order as --ids.
 *
 *   node .claude/skills/web-3d-scroll/scripts/import-downloads.mjs <manifest.json> --since <ISO time> --ids h0,h1,h2 [--dir <Downloads>] [--dry]
 *
 * --since   only files created after this moment (note the time before you start downloading)
 * --ids     image ids from the manifest, in download order
 * --dir     folder to read from (default: ~/Downloads)
 * --dry     print the mapping without moving anything
 * Only files named like Gemini's downloads (Gemini_Generated_Image_*.png|jpg|jpeg|webp) are considered.
 * Refuses to run when the number of files and ids differ, so nothing is mislabelled.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
const manifestPath = args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"));
const since = opt("since") ? new Date(opt("since")) : null;
const ids = (opt("ids") || "").split(",").map((s) => s.trim()).filter(Boolean);
const dir = opt("dir") || path.join(os.homedir(), "Downloads");

if (!manifestPath || !since || isNaN(since) || !ids.length) {
  console.error("Usage: import-downloads.mjs <manifest.json> --since <ISO> --ids a,b,c [--dir <folder>] [--dry]");
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const known = new Set((manifest.images || []).map((i) => i.id));
const unknown = ids.filter((id) => !known.has(id));
if (unknown.length) { console.error(`Not in the manifest: ${unknown.join(", ")}`); process.exit(1); }
const rawDir = path.resolve(path.dirname(path.resolve(manifestPath)), manifest.rawDir || ".gemini-raw");

const files = fs.readdirSync(dir)
  .filter((f) => /^Gemini_Generated_Image_.*\.(png|jpe?g|webp)$/i.test(f))
  .map((f) => ({ f, t: fs.statSync(path.join(dir, f)).birthtime }))
  .filter(({ t }) => t > since)
  .sort((a, b) => a.t - b.t);

if (files.length !== ids.length) {
  console.error(`Found ${files.length} Gemini download(s) since ${since.toISOString()} but ${ids.length} id(s) were given:`);
  for (const { f, t } of files) console.error(`  ${t.toISOString()}  ${f}`);
  process.exit(1);
}

fs.mkdirSync(rawDir, { recursive: true });
files.forEach(({ f }, i) => {
  const src = path.join(dir, f), dest = path.join(rawDir, `${ids[i]}${path.extname(f).toLowerCase()}`);
  console.log(`${args.includes("--dry") ? "would move" : "→"} ${f}  ⇒  ${path.relative(process.cwd(), dest)}`);
  if (args.includes("--dry")) return;
  try { fs.renameSync(src, dest); }
  catch { fs.copyFileSync(src, dest); fs.unlinkSync(src); }   // different drive
});
