/**
 * Where this app is mounted. In the UI gallery it lives under /demo/__SLUG__;
 * in the downloaded standalone project this is rewritten to "" (site root).
 * The 3D page itself is served from /landing-pages/__SLUG__.html in both cases.
 */
export const BASE = "/demo/__SLUG__";

export const to = (path: string) => (path === "/" ? BASE || "/" : BASE + path);
