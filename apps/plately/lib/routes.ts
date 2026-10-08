/**
 * Where this app is mounted. In the UI gallery it lives under /demo/plately;
 * in the downloaded standalone project this is rewritten to "" (site root).
 */
export const BASE = "/demo/plately";

/** Build an in-app URL: to("/home") -> "/demo/plately/home" (or "/home" standalone). */
export const to = (path: string) => (path === "/" ? BASE || "/" : BASE + path);
