import { clonePrompt } from "../../apps/clone-sites/prompt.mjs";
import fs from "node:fs";
import { promises as io } from "node:fs";
import path from "node:path";
import { once } from "node:events";
import { finished } from "node:stream/promises";
import { Zip, ZipDeflate, ZipPassThrough, strToU8 } from "fflate";
import sharp from "sharp";
import catalog from "../../apps/clone-sites/catalog.json" with { type: "json" };
import { rewriteBody } from "./rewrite.mjs";

const root = process.cwd();
const missingOnly = process.argv.includes("--if-missing");
const selectedSite = process.argv.find(arg => arg.startsWith("--site="))?.slice("--site=".length);
const source = path.resolve(process.argv.slice(2).find(arg => !arg.startsWith("--")) || process.env.CLONEHTML_DIR || "../clonehtml");
const publicDir = path.join(root, "public");
const supplementsDir = path.join(root, "apps", "clone-sites", "assets");
const dependencies = JSON.parse(await io.readFile("package.json", "utf8")).dependencies;
const routing = await io.readFile(new URL("./routing.mjs", import.meta.url), "utf8");
const archiveInputsUpdatedAt = Math.max(
  fs.statSync(new URL("./routing.mjs", import.meta.url)).mtimeMs,
  ...["catalog.json", "design-briefs.json", "drive.json", "prompt.mjs"].map(file =>
    fs.statSync(path.join(root, "apps", "clone-sites", file)).mtimeMs
  ),
);

async function* walk(dir, prefix = "") {
  for (const entry of await io.readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ["_rea_scripts", "server.js"].includes(entry.name) && !prefix) continue;
    const rel = prefix + entry.name;
    if (entry.isDirectory()) yield* walk(path.join(dir, entry.name), rel + "/");
    else if (entry.isFile()) yield [rel, path.join(dir, entry.name)];
  }
}

async function* sourceFiles(slug) {
  if (slug === "peachweb") {
    yield ["index.html", path.join(source, "index.html")];
    yield* walk(path.join(source, "src"), "src/");
    yield* walk(path.join(source, "public"));
  } else {
    const captured = path.join(source, slug, slug === "persepolis" ? "" : "site");
    for await (const [rel, file] of walk(captured)) {
      const htmlPage = slug === "animejs" && ["documentation", "documentation-demos", "easing-editor", "learn"].includes(rel);
      yield [htmlPage ? rel + ".html" : rel, file];
    }
    const extra = path.join(supplementsDir, slug);
    if (fs.existsSync(extra)) {
      for await (const [rel, file] of walk(extra)) {
        if (!fs.existsSync(path.join(captured, rel))) yield [rel, file];
      }
    }
    if (slug === "metamask" && fs.existsSync(path.join(source, "public-metamask/api/price"))) {
      yield ["api/price", path.join(source, "public-metamask/api/price")];
    }
  }
}

async function prepare([slug, name, tagline, , cover], reuseSite) {
  const site = path.join(publicDir, "clone-sites", slug);
  const download = path.join(publicDir, "downloads", slug + ".zip");
  const tempZip = download + "." + process.pid + ".tmp";
  const stream = fs.createWriteStream(tempZip);
  const zip = new Zip((err, chunk, final) => {
    if (err) throw err;
    stream.write(chunk);
    if (final) stream.end();
  });
  function entry(rel, compress) {
    const file = compress ? new ZipDeflate(rel, {level: 3}) : new ZipPassThrough(rel);
    zip.add(file);
    return file;
  }
  function addText(rel, value) {
    entry(rel, true).push(strToU8(value), true);
  }
  for await (const [rel, file] of reuseSite ? walk(site) : sourceFiles(slug)) {
    const target = path.join(site, rel);
    const ext = path.extname(rel).toLowerCase();
    const isText = [".html", ".css", ".svg", ".js", ".mjs", ".rsc", ".json"].includes(ext);
    if (!reuseSite) {
      await io.mkdir(path.dirname(target), { recursive: true });
      if (isText && !(slug === "noomo" && rel.startsWith("_prismic/"))) {
        const original = await io.readFile(file, "utf8");
        await io.writeFile(target, rewriteBody(original, ext, slug));
      } else {
        await io.copyFile(file, target);
      }
    }
    const item = entry("public/clone-sites/" + slug + "/" + rel, isText);
    for await (const chunk of fs.createReadStream(target, {highWaterMark: 256 * 1024})) {
      item.push(chunk);
      if (stream.writableNeedDrain) await once(stream, "drain");
    }
    item.push(new Uint8Array(), true);
  }
  const prompt = clonePrompt(slug, name, tagline);
  addText("AI_PROMPT.md", prompt);
  addText("package.json", JSON.stringify({name: slug, private: true, scripts: {dev: "next dev", build: "next build", start: "next start"}, dependencies: {next: dependencies.next, react: dependencies.react, "react-dom": dependencies["react-dom"]}}, null, 2));
  addText("app/layout.js", "export default function Layout({children}) { return <html><body style={{margin:0}}>{children}</body></html>; }");
  addText("app/page.js", 'import { redirect } from "next/navigation";\nexport default function Page() { redirect("/' + slug + '/index.html"); }');
  addText("next.config.mjs", routing + "\nexport default { async rewrites() { return cloneRouting([" + JSON.stringify(slug) + "]); } };\n");
  zip.end();
  await finished(stream);
  await io.rename(tempZip, download);
  if (!reuseSite) await sharp(path.join(source, cover)).resize({width: 800, withoutEnlargement: true}).webp({quality: 82}).toFile(path.join(publicDir, "clone-covers", slug + ".webp"));
  console.log(name);
}

await io.mkdir(path.join(publicDir, "downloads"), {recursive: true});
await io.mkdir(path.join(publicDir, "clone-covers"), {recursive: true});
for (const record of catalog) {
  const [slug] = record;
  if (selectedSite && slug !== selectedSite) continue;
  const extra = path.join(supplementsDir, slug);
  let needsSupplement = false;
  let supplementUpdatedAt = 0;
  if (missingOnly && fs.existsSync(extra)) {
    for await (const [rel, file] of walk(extra)) {
      const target = path.join(publicDir, "clone-sites", slug, rel);
      const modifiedAt = fs.statSync(file).mtimeMs;
      supplementUpdatedAt = Math.max(supplementUpdatedAt, modifiedAt);
      if (!fs.existsSync(target) || fs.statSync(target).mtimeMs < modifiedAt) {
        needsSupplement = true;
      }
    }
  }
  const reuseSite = missingOnly && !needsSupplement && [
    path.join(publicDir, "clone-sites", slug, "index.html"),
    path.join(publicDir, "clone-covers", slug + ".webp"),
  ].every(file => fs.existsSync(file));
  const archive = fs.statSync(path.join(publicDir, "downloads", slug + ".zip"), { throwIfNoEntry: false });
  if (reuseSite && archive && archive.mtimeMs >= Math.max(archiveInputsUpdatedAt, supplementUpdatedAt)) continue;
  if (missingOnly && !reuseSite && !fs.existsSync(source)) continue;
  await prepare(record, reuseSite);
}
