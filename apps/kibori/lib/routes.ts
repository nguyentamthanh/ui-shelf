/**
 * Where this app is mounted. In the UI gallery it lives under /demo/kibori;
 * in the downloaded standalone project this is rewritten to "" (site root).
 * The landing page itself is served from /landing-pages/kibori.html in both cases.
 */
export const BASE = "/demo/kibori";

export const to = (path: string) => (path === "/" ? BASE || "/" : BASE + path);
