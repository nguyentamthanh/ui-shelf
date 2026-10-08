#!/usr/bin/env node
/**
 * Scaffold a new 3D scroll web app in the UI gallery.
 *
 *   node .claude/skills/web-3d-scroll/scripts/scaffold.mjs <slug> "<Name>" [--bg #0b0a09] [--accent #ff8a3d] [--spec] [--no-register]
 *
 * Creates apps/<slug>/ from templates/gallery (+ the starter page and an images.json manifest)
 * and registers it in apps/registry.ts. Refuses to touch an existing apps/<slug>.
 * --spec: for pages rebuilt from a pasted recreate spec — writes a placeholder page instead of the
 *         starter, and no images.json / asset folder.
 * Output is printed once at the end and EPIPE is ignored, so piping into `Select-Object -First` / `head`
 * can no longer kill the run half-way and leave a partial apps/<slug> behind.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

process.stdout.on("error", (e) => { if (e.code !== "EPIPE") throw e; });
const out = [];
const log = (s) => out.push(s);

const skillDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repo = path.resolve(skillDir, "../../..");
const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : def; };
const [slug, name] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.match(/^--(bg|accent)$/));
const bg = opt("bg", "#0b0a09");
const accent = opt("accent", "#ff8a3d");
const fromSpec = args.includes("--spec");

if (!slug || !/^[a-z][a-z0-9-]*$/.test(slug) || !name) {
  console.error('Usage: scaffold.mjs <slug: lowercase-kebab> "<Name>" [--bg #hex] [--accent #hex] [--no-register]');
  process.exit(1);
}
for (const [k, v] of [["bg", bg], ["accent", accent]]) {
  if (!/^#[0-9a-fA-F]{6}$/.test(v)) { console.error(`--${k} must be a #rrggbb colour`); process.exit(1); }
}

const appDir = path.join(repo, "apps", slug);
if (fs.existsSync(appDir)) { console.error(`apps/${slug} already exists — not overwriting.`); process.exit(1); }

const fill = (s) => s.replaceAll("__SLUG__", slug).replaceAll("__NAME__", name).replaceAll("__BG__", bg.toUpperCase()).replaceAll("__ACCENT__", accent.toUpperCase());
const write = (rel, content) => {
  const abs = path.join(appDir, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content);
  log(`  + apps/${slug}/${rel.replaceAll("\\", "/")}`);
};

// 1. React shell from templates/gallery/**/*.tpl
const tplDir = path.join(skillDir, "templates", "gallery");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const abs of walk(tplDir)) write(path.relative(tplDir, abs).replace(/\.tpl$/, ""), fill(fs.readFileSync(abs, "utf8")));

// 2. The page itself + its asset folder, and the Gemini manifest
if (fromSpec) {
  write(`public/landing-pages/${slug}.html`, `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><title>${name}</title></head>\n<body><!-- Replace this file with the page rebuilt from the recreate spec. --></body></html>\n`);
} else {
  const starter = fs.readFileSync(path.join(skillDir, "templates", "starter.html"), "utf8")
    .replaceAll("hikari-assets/", `${slug}-assets/`)
    .replace(/--bg:#[0-9a-fA-F]{6}/, `--bg:${bg}`)
    .replace(/--accent:#[0-9a-fA-F]{6}/, `--accent:${accent}`);
  write(`public/landing-pages/${slug}.html`, starter);
  write(`public/landing-pages/${slug}-assets/.gitkeep`, "");
  const manifest = JSON.parse(fs.readFileSync(path.join(skillDir, "templates", "images.example.json"), "utf8"));
  manifest.outDir = `public/landing-pages/${slug}-assets`;
  write("images.json", JSON.stringify(manifest, null, 2) + "\n");
}

// 3. Register in apps/registry.ts (first in the list = first in the gallery)
if (!args.includes("--no-register")) {
  const regPath = path.join(repo, "apps", "registry.ts");
  let reg = fs.readFileSync(regPath, "utf8");
  const ident = slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
  const lastImport = [...reg.matchAll(/^import .* from "\.\/[^"]+";$/gm)].pop();
  if (!lastImport || !/export const apps: AppUI\[\] = \[/.test(reg)) {
    console.warn("! Could not find the import list / apps array in apps/registry.ts — register the app by hand.");
  } else {
    const at = lastImport.index + lastImport[0].length;
    reg = reg.slice(0, at) + `\nimport ${ident} from "./${slug}";` + reg.slice(at);
    reg = reg.replace(/export const apps: AppUI\[\] = \[/, `export const apps: AppUI[] = [${ident}, `);
    fs.writeFileSync(regPath, reg);
    log(`  ~ apps/registry.ts (+ ${ident})`);
  }
}

log(fromSpec ? `
Next:
  1. Write the spec's page into apps/${slug}/public/landing-pages/${slug}.html (+ the safety nets in principles.md)
  2. Fill apps/${slug}/AI_PROMPT.md, app.json and theme.css
  3. node scripts/build-downloads.mjs  →  /landing-pages/${slug}.html, then /ui/${slug}` : `
Next:
  1. Edit apps/${slug}/public/landing-pages/${slug}.html (tokens, chapters, scenes, finale)
  2. Write apps/${slug}/images.json prompts, then generate:
       node .claude/skills/web-3d-scroll/scripts/gemini-images.mjs apps/${slug}/images.json
  3. Fill apps/${slug}/AI_PROMPT.md and app.json copy
  4. npm run dev  →  /ui/${slug}  and  /landing-pages/${slug}.html`);
process.stdout.write(out.join("\n") + "\n");
