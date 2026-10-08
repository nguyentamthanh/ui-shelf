/**
 * Where this app is mounted. In the UI gallery it lives under /demo/tideline;
 * in the downloaded standalone project this is rewritten to "" (site root).
 * The 3D page itself is served from /landing-pages/tideline.html in both cases.
 */
export const BASE = "/demo/tideline";

export const to = (path: string) => (path === "/" ? BASE || "/" : BASE + path);
