#!/usr/bin/env node
/**
 * Generate the images for a 3D scroll page with Gemini, then post-process them for the web.
 *
 *   node .claude/skills/web-3d-scroll/scripts/gemini-images.mjs <manifest.json> [options]
 *
 * Options
 *   --only id1,id2   process only these image ids
 *   --force          regenerate even if the output already exists
 *   --dry            print the final prompts, call nothing
 *   --from-raw       skip Gemini; re-process PNGs already in the raw folder
 *                    (use this after generating by hand in the Gemini app, or to re-tune keying/size)
 *
 * Env
 *   GEMINI_API_KEY       required unless --dry / --from-raw  (https://aistudio.google.com/apikey)
 *   GEMINI_IMAGE_MODEL   image model id; default below. Check the current list in the Gemini API docs.
 *
 * Manifest (paths are relative to the manifest file):
 * {
 *   "outDir": "public/landing-pages/<slug>-assets",
 *   "rawDir": ".gemini-raw",                       // untouched PNGs from Gemini (keep out of public/)
 *   "style": "global style bible appended to every prompt",
 *   "styleRef": "optional/anchor.png",             // image sent with every prompt for consistency
 *   "images": [
 *     { "id": "plate-1", "prompt": "...", "aspect": "16:9", "width": 1920 },
 *     { "id": "fg-pine", "prompt": "...", "aspect": "9:16", "width": 1024, "key": "#00ff00" },
 *     { "id": "cover",   "prompt": "...", "aspect": "4:3",  "width": 1200, "out": "../../cover.webp" }
 *   ]
 * }
 * Per image: aspect (1:1 2:3 3:2 3:4 4:3 4:5 5:4 9:16 16:9 21:9), width (px, never upscaled),
 * format (webp | png | jpg | avif, default webp; "key" images default to webp with alpha),
 * quality (default 82), key (chroma colour to cut out → transparent PNG/WebP),
 * keyTolerance ([inner, outer] RGB distance, default [70, 150]), out (explicit output path), noStyle (skip the style bible).
 */
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import path from "node:path";

const DEFAULT_MODEL = "gemini-2.5-flash-image";
const ASPECTS = new Set(["1:1", "2:3", "3:2", "3:4", "4:3", "4:5", "5:4", "9:16", "16:9", "21:9"]);

const args = process.argv.slice(2);
const manifestPath = args.find((a) => !a.startsWith("--"));
const flag = (name) => args.includes(`--${name}`);
const onlyArg = args.find((a) => a.startsWith("--only"));
const only = onlyArg ? (onlyArg.includes("=") ? onlyArg.split("=")[1] : args[args.indexOf(onlyArg) + 1] || "").split(",").filter(Boolean) : null;

if (!manifestPath) {
  console.error("Usage: node gemini-images.mjs <manifest.json> [--only a,b] [--force] [--dry] [--from-raw]");
  process.exit(1);
}

const manifestDir = path.dirname(path.resolve(manifestPath));
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const outDir = path.resolve(manifestDir, manifest.outDir || ".");
const rawDir = path.resolve(manifestDir, manifest.rawDir || ".gemini-raw");
const model = process.env.GEMINI_IMAGE_MODEL || manifest.model || DEFAULT_MODEL;
const apiKey = process.env.GEMINI_API_KEY;

if (!flag("dry") && !flag("from-raw") && !apiKey) {
  console.error("GEMINI_API_KEY is not set. Set it, or generate the images in the Gemini app, save them as <rawDir>/<id>.png and run with --from-raw.");
  process.exit(1);
}

let sharp = null;
try { sharp = (await import("sharp")).default; } catch { /* optional */ }
if (!sharp && !flag("dry")) console.warn("! sharp not found — images are saved as PNG without resizing or keying (npm i -D sharp).");

const exists = (p) => access(p).then(() => true, () => false);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function buildPrompt(img) {
  const parts = [img.prompt.trim()];
  if (manifest.style && !img.noStyle) parts.push(`Style: ${manifest.style.trim()}`);
  if (img.key) {
    parts.push(
      `Isolate the subject on a perfectly flat, uniform ${img.key} chroma-key background: no gradient, no floor, no cast shadow on the background, ` +
      `clean hard silhouette edges, and the subject itself must not contain that colour.`,
    );
  }
  parts.push("No text, letters, logos, watermarks, borders or frames in the image.");
  return parts.join("\n\n");
}

async function callGemini(img, refPart) {
  const body = {
    contents: [{ role: "user", parts: [...(refPart ? [refPart, { text: "Match the look of the reference image above (palette, lighting, medium, texture) — not its content." }] : []), { text: buildPrompt(img) }] }],
    generationConfig: { responseModalities: ["IMAGE"], ...(img.aspect ? { imageConfig: { aspectRatio: img.aspect } } : {}) },
  };
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey }, body: JSON.stringify(body) });
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      const wait = 2000 * 2 ** attempt;
      console.warn(`  ${res.status}, retrying in ${wait / 1000}s…`);
      await sleep(wait);
      continue;
    }
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(`Gemini ${res.status}: ${json.error?.message || res.statusText}`);
    const parts = json.candidates?.[0]?.content?.parts || [];
    const image = parts.find((p) => p.inlineData?.data);
    if (!image) {
      const why = json.candidates?.[0]?.finishReason || json.promptFeedback?.blockReason || "no image returned";
      const text = parts.map((p) => p.text).filter(Boolean).join(" ").slice(0, 300);
      throw new Error(`Gemini returned no image (${why})${text ? `: ${text}` : ""}`);
    }
    return Buffer.from(image.inlineData.data, "base64");
  }
}

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Chroma key: distance to the key colour → alpha, with despill on the edge pixels. */
async function chromaKey(buf, key, [inner, outer] = [70, 150]) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const [kr, kg, kb] = hexToRgb(key);
  const dom = [kr, kg, kb].indexOf(Math.max(kr, kg, kb));          // the key's dominant channel (g for green screen)
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const d = Math.hypot(r - kr, g - kg, b - kb);
    const a = d <= inner ? 0 : d >= outer ? 1 : (d - inner) / (outer - inner);
    data[i + 3] = Math.round(a * 255);
    if (a < 1) {                                                   // pull the key colour out of the fringe
      const c = [r, g, b], others = c.filter((_, j) => j !== dom);
      c[dom] = Math.min(c[dom], Math.max(...others));
      data[i] = c[0]; data[i + 1] = c[1]; data[i + 2] = c[2];
    }
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}

async function process1(img, refPart) {
  if (!img.id || !img.prompt) throw new Error("each image needs an id and a prompt");
  if (img.aspect && !ASPECTS.has(img.aspect)) throw new Error(`unsupported aspect ${img.aspect}`);
  const format = (img.format || "webp").toLowerCase();
  const out = img.out ? path.resolve(manifestDir, img.out) : path.join(outDir, `${img.id}.${sharp ? format : "png"}`);
  const raw = path.join(rawDir, `${img.id}.png`);

  if (flag("dry")) {
    console.log(`\n── ${img.id}  (${img.aspect || "model default"}) → ${path.relative(process.cwd(), out)}\n${buildPrompt(img)}`);
    return;
  }
  if (!flag("force") && !flag("from-raw") && (await exists(out))) { console.log(`= ${img.id} (exists, use --force to redo)`); return; }

  let buf;
  if (flag("from-raw")) {
    // images saved by hand from the Gemini app may be .png, .jpg/.jpeg or .webp
    let found = null;
    for (const ext of ["png", "jpg", "jpeg", "webp"]) {
      const p = path.join(rawDir, `${img.id}.${ext}`);
      if (await exists(p)) { found = p; break; }
    }
    if (!found) { console.warn(`! ${img.id}: no ${img.id}.png/.jpg/.webp in ${path.relative(process.cwd(), rawDir)}, skipped`); return; }
    buf = await readFile(found);
  } else {
    console.log(`… ${img.id}`);
    buf = await callGemini(img, refPart);
    await mkdir(rawDir, { recursive: true });
    await writeFile(raw, buf);
  }

  await mkdir(path.dirname(out), { recursive: true });
  if (!sharp) { await writeFile(out, buf); console.log(`✓ ${img.id} → ${path.relative(process.cwd(), out)} (png, unprocessed)`); return; }

  if (img.key) buf = await chromaKey(buf, img.key, img.keyTolerance);
  let pipe = sharp(buf);
  if (img.width) pipe = pipe.resize({ width: img.width, withoutEnlargement: true });
  const quality = img.quality ?? 82;
  pipe = format === "png" ? pipe.png({ compressionLevel: 9 })
    : format === "jpg" || format === "jpeg" ? pipe.flatten({ background: manifest.background || "#000000" }).jpeg({ quality, mozjpeg: true })
    : format === "avif" ? pipe.avif({ quality: Math.round(quality * 0.7) })
    : pipe.webp({ quality, alphaQuality: 90, effort: 5 });
  const { width, height, size } = await pipe.toFile(out);
  console.log(`✓ ${img.id} → ${path.relative(process.cwd(), out)}  ${width}×${height}  ${(size / 1024).toFixed(0)} KB`);
}

let refPart = null;
if (manifest.styleRef && !flag("dry") && !flag("from-raw")) {
  const refPath = path.resolve(manifestDir, manifest.styleRef);
  const ext = path.extname(refPath).slice(1).toLowerCase();
  refPart = { inlineData: { mimeType: `image/${ext === "jpg" ? "jpeg" : ext}`, data: (await readFile(refPath)).toString("base64") } };
}

const images = (manifest.images || []).filter((img) => !only || only.includes(img.id));
if (!flag("dry")) console.log(`${flag("from-raw") ? "Re-processing" : `Generating with ${model}`}: ${images.length} image(s)`);
let failed = 0;
for (const img of images) {
  try { await process1(img, refPart); }
  catch (err) { failed++; console.error(`✗ ${img.id}: ${err.message}`); }
}
if (failed) { console.error(`\n${failed} image(s) failed.`); process.exit(1); }
