/**
 * Where this app is mounted. In the UI gallery it lives under /demo/gravity;
 * in the downloaded standalone project this is rewritten to "" (site root).
 * The 3D page itself is served from /landing-pages/gravity.html in both cases.
 */
export const BASE = "/demo/gravity";

export const to = (path: string) => (path === "/" ? BASE || "/" : BASE + path);
