import type { NextConfig } from "next";
import { cloneRouting } from "./scripts/clone-sites/routing.mjs";
import catalog from "./apps/clone-sites/catalog.json";

import archives from "./apps/clone-sites/drive.json";
const clonePaths = ["/:site(" + catalog.map(([slug]) => slug).join("|") + ")/:path*", "/clone-sites/:path*"];
const previewOrigin = process.env.NEXT_PUBLIC_CLONE_PREVIEW_ORIGIN ||
  (process.env.VERCEL ? "https://ui-shelf-demo-preview.vercel.app" : "");
const previewHost = previewOrigin ? new URL(previewOrigin).hostname : "preview.localhost";

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_CLONE_PREVIEW_ORIGIN: previewOrigin },
  async redirects() {
    if (!process.env.VERCEL) return [];
    return Object.entries(archives).map(([slug, { id }]) => ({
      source: "/downloads/" + slug + ".zip",
      destination: "https://drive.usercontent.google.com/download?id=" + id + "&export=download&confirm=t",
      permanent: false,
    }));
  },
  async rewrites() {
    const routes = cloneRouting(catalog.map(([slug]) => slug));
    // Root-relative media URLs also occur inside the captured client bundles.
    routes.fallback = routes.fallback.map(route => ({
      ...route, source: "/:asset(.+\\.(?:png|webp|avif|jpe?g|gif|ico|mp4|webm|woff2?|ktx2))",
    }));
    const variants = [
      { source: "/immersive-g/webgl/home/reliefs_low_compressed.glb", destination: "/clone-sites/immersive-g/webgl/home/reliefs_high_compressed.glb" },
      { source: "/immersive-g/webgl/about/model/bg_ultralow_draco.glb", destination: "/clone-sites/immersive-g/webgl/about/model/bg_low_draco.glb" },
      { source: "/immersive-g/webgl/about/model/textures/ktx2/ultralow/:file", destination: "/clone-sites/immersive-g/webgl/about/model/textures/ktx2/low/:file" },
    ];
    return { ...routes, beforeFiles: [...variants, ...routes.beforeFiles] };
  },
  headers() {
    return [
      {
        source: "/landing-pages/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
      ...clonePaths.map(source => ({
        source,
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      })),
      ...clonePaths.map(source => ({
        source,
        missing: [{ type: "host" as const, value: previewHost.replaceAll(".", "\\.") }],
        headers: [{ key: "Content-Security-Policy", value: "sandbox allow-scripts allow-pointer-lock" }],
      })),
    ];
  },
};

export default nextConfig;
