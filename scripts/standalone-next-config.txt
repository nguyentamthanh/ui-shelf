import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Packaged landing pages (e.g. Kibori) run in sandboxed iframes with an opaque ("null") origin,
  // so their fonts and WebGL textures are cross-origin requests and need CORS.
  headers() {
    return [
      {
        source: "/landing-pages/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ];
  },
};

export default nextConfig;
