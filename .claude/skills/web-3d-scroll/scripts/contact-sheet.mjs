#!/usr/bin/env node
/**
 * Contact sheet: tile images into one JPEG so they can be reviewed in a single look
 * (Read the output file to see it). Prints each file's size in pixels.
 *
 *   node .claude/skills/web-3d-scroll/scripts/contact-sheet.mjs <out.jpg> <image…> [--cols 3] [--w 420]
 */
import path from "node:path";

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(`--${name}`); return i >= 0 ? Number(args[i + 1]) : def; };
const files = args.filter((a, i) => !a.startsWith("--") && !/^--(cols|w)$/.test(args[i - 1] || ""));
const out = files.shift();
const cols = opt("cols", 3), tileW = opt("w", 420), tileH = Math.round(tileW * 0.75), labelH = 22, gap = 6;

if (!out || !files.length) {
  console.error("Usage: contact-sheet.mjs <out.jpg> <image…> [--cols 3] [--w 420]");
  process.exit(1);
}
let sharp;
try { sharp = (await import("sharp")).default; } catch { console.error("sharp is required (npm i -D sharp)"); process.exit(1); }

const tiles = [];
for (const f of files) {
  const meta = await sharp(f).metadata();
  console.log(`${path.basename(f)}  ${meta.width}×${meta.height}`);
  const img = await sharp(f).resize({ width: tileW, height: tileH, fit: "contain", background: "#222" }).png().toBuffer();
  const name = path.basename(f).replace(/[<&>]/g, "");
  const label = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tileW}" height="${labelH}"><rect width="100%" height="100%" fill="#111"/><text x="6" y="16" font-family="sans-serif" font-size="13" fill="#eee">${name}</text></svg>`);
  tiles.push({ img, label });
}
const rows = Math.ceil(tiles.length / cols);
const W = cols * tileW + (cols + 1) * gap, H = rows * (tileH + labelH) + (rows + 1) * gap;
const composites = tiles.flatMap(({ img, label }, i) => {
  const left = gap + (i % cols) * (tileW + gap), top = gap + Math.floor(i / cols) * (tileH + labelH + gap);
  return [{ input: img, left, top }, { input: label, left, top: top + tileH }];
});
await sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } }).composite(composites).jpeg({ quality: 72 }).toFile(out);
console.log(`→ ${out}`);
