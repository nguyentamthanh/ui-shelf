/**
 * Where this app is mounted. In the UI gallery it lives under /demo/kage;
 * in the downloaded standalone project this is rewritten to "" (site root).
 * The landing page itself is served from /landing-pages/kage.html in both cases.
 */
export const BASE = "/demo/kage";

export const to = (path: string) => (path === "/" ? BASE || "/" : BASE + path);
