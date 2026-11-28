import type { NextConfig } from "next";
import { cloneRouting } from "./scripts/clone-sites/routing.mjs";
import catalog from "./apps/clone-sites/catalog.json";

const clonePaths = ["/:site(" + catalog.map(([slug]) => slug).join("|") + ")/:path*", "/clone-sites/:path*"];
const previewHost = process.env.NEXT_PUBLIC_CLONE_PREVIEW_ORIGIN
  ? new URL(process.env.NEXT_PUBLIC_CLONE_PREVIEW_ORIGIN).hostname
  : "preview.localhost";

const nextConfig: NextConfig = {
  async rewrites() {
    const routes = cloneRouting(catalog.map(([slug]) => slug));
    // Root-relative media URLs also occur inside the captured client bundles.
    routes.fallback = routes.fallback.map(route => ({
      ...route, source: "/:asset(.+\\.(?:png|webp|avif|jpe?g|gif|ico|mp4|webm|woff2?|ktx2))",
    }));
    return routes;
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
