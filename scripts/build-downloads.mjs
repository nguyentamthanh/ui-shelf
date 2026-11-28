// Packs every app in apps/<slug>/ into public/downloads/<slug>.zip as a standalone Next.js project.
// Runs automatically before `npm run dev` and `npm run build`.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { strToU8, zipSync } from "fflate";

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const rootPkg = JSON.parse(read("package.json"));
const siteName = /name:\s*"([^"]+)"/.exec(read("lib/site.ts"))?.[1] ?? "UI gallery";
const outDir = path.join(root, "public", "downloads");
fs.mkdirSync(outDir, { recursive: true });

// Fixed timestamp keeps the zips byte-identical between builds.
const MTIME = new Date("2026-01-01T00:00:00Z");

function walk(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full, base) : [path.relative(base, full).split(path.sep).join("/")];
  });
}

function pick(obj, keys) {
  return Object.fromEntries(keys.filter((k) => obj?.[k]).map((k) => [k, obj[k]]));
}

function buildApp(slug) {
  const appDir = path.join(root, "apps", slug);
  const meta = JSON.parse(fs.readFileSync(path.join(appDir, "app.json"), "utf8"));
  const files = {};
  const add = (p, content) => {
    files[`${slug}/${p}`] = [typeof content === "string" ? strToU8(content) : content, { mtime: MTIME }];
  };

  // App source: components/, screens/, lib/ (mounted at the site root)
  for (const dir of ["components", "screens", "lib"]) {
    const abs = path.join(appDir, dir);
    if (!fs.existsSync(abs)) continue;
    for (const rel of walk(abs)) {
      let content = fs.readFileSync(path.join(abs, rel));
      if (dir === "lib" && rel === "routes.ts") {
        content = content.toString("utf8").replace(/export const BASE = "[^"]*";/, 'export const BASE = "";');
      }
      add(`${dir}/${rel}`, content);
    }
  }

  // Static files the app serves itself (apps/<slug>/public -> public/), plus any upstream license files
  const pub = path.join(appDir, "public");
  if (fs.existsSync(pub)) for (const rel of walk(pub)) add(`public/${rel}`, fs.readFileSync(path.join(pub, rel)));
  for (const f of fs.readdirSync(appDir)) if (/LICENSE/i.test(f)) add(f, fs.readFileSync(path.join(appDir, f)));

  // Styles: tailwind + shared tokens/animations + this app's theme, applied at the root
  const theme = fs.readFileSync(path.join(appDir, "theme.css"), "utf8");
  add(
    "app/globals.css",
    `@import "tailwindcss";\n\n${read("styles/base.css")}\n${theme}\nhtml,\nbody {\n  background: #ffffff;\n}\n`,
  );

  const frameImport = "@/" + meta.frame.replace(/\.tsx?$/, "");
  add(
    "app/layout.tsx",
    `import type { Metadata, Viewport } from "next";
import Frame from "${frameImport}";
import "./globals.css";

export const metadata: Metadata = {
  title: ${JSON.stringify(meta.name)},
  description: ${JSON.stringify(meta.tagline)},
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: browser extensions may add attributes to <html> before hydration
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-full font-sans" suppressHydrationWarning>
        <Frame>{children}</Frame>
      </body>
    </html>
  );
}
`,
  );

  for (const s of meta.screens) {
    const route = s.path ? `app/${s.path}/page.tsx` : "app/page.tsx";
    add(route, `export { default } from "@/${s.file.replace(/\.tsx?$/, "")}";\n`);
  }

  // Project config
  add(
    "package.json",
    JSON.stringify(
      {
        name: slug,
        version: "0.1.0",
        private: true,
        scripts: { dev: "next dev", build: "next build", start: "next start" },
        dependencies: pick(rootPkg.dependencies, ["next", "react", "react-dom", "lucide-react"]),
        devDependencies: pick(rootPkg.devDependencies, [
          "@tailwindcss/postcss",
          "@types/node",
          "@types/react",
          "@types/react-dom",
          "tailwindcss",
          "typescript",
        ]),
      },
      null,
      2,
    ) + "\n",
  );
  add("tsconfig.json", read("tsconfig.json"));
  add("next.config.ts", read("scripts/standalone-next-config.txt"));
  add("postcss.config.mjs", read("postcss.config.mjs"));
  add(".gitignore", read(".gitignore"));

  // AI instructions
  add("AI_PROMPT.md", fs.readFileSync(path.join(appDir, "AI_PROMPT.md"), "utf8"));
  add("CLAUDE.md", "@AI_PROMPT.md\n");
  add("AGENTS.md", "Read and follow AI_PROMPT.md before making changes.\n");
  const screens = meta.screens
    .map((s, i) => `${i + 1}. **${s.title}** (\`/${s.path}\`): ${s.description}`)
    .join("\n");
  add(
    "README.md",
    read("scripts/zip-readme.md")
      .replaceAll("{{name}}", meta.name)
      .replaceAll("{{tagline}}", meta.tagline)
      .replaceAll("{{description}}", meta.description)
      .replaceAll("{{screenCount}}", String(meta.screens.length))
      .replaceAll("{{site}}", siteName)
      .replaceAll("{{screens}}", screens),
  );

  const zip = zipSync(files, { level: 9 });
  fs.writeFileSync(path.join(outDir, `${slug}.zip`), zip);
  console.log(`  ✓ downloads/${slug}.zip  (${Object.keys(files).length} files, ${(zip.length / 1024).toFixed(1)} KB)`);
}

// Gallery cover: apps/<slug>/cover.<ext> -> public/covers/<slug>.<ext> (see lib/covers.ts)
const COVER_EXTS = ["webp", "png", "jpg", "jpeg", "avif"];
const coverDir = path.join(root, "public", "covers");
fs.mkdirSync(coverDir, { recursive: true });

async function copyCover(slug) {
  const ext = COVER_EXTS.find((e) => fs.existsSync(path.join(root, "apps", slug, `cover.${e}`)));
  if (!ext) return;
  const source = path.join(root, "apps", slug, `cover.${ext}`);
  fs.copyFileSync(source, path.join(coverDir, `${slug}.${ext}`));
  await sharp(source).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 76 }).toFile(path.join(coverDir, `${slug}-thumb.webp`));
  console.log(`  ✓ covers/${slug}.${ext}`);
}

// App static files: apps/<slug>/public/** -> public/** so the gallery serves them at the same paths
function copyPublic(slug) {
  const pub = path.join(root, "apps", slug, "public");
  if (!fs.existsSync(pub)) return;
  const rels = walk(pub);
  for (const rel of rels) {
    const dest = path.join(root, "public", rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(pub, rel), dest);
  }
  console.log(`  ✓ public/ ← apps/${slug}/public (${rels.length} files)`);
}

console.log("Building UI downloads…");
for (const e of fs.readdirSync(path.join(root, "apps"), { withFileTypes: true })) {
  if (e.isDirectory() && fs.existsSync(path.join(root, "apps", e.name, "app.json"))) {
    buildApp(e.name);
    await copyCover(e.name);
    copyPublic(e.name);
  }
}
