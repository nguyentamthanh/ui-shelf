/**
 * Where this app is mounted. In the UI gallery it lives under /demo/ecocycle;
 * in the downloaded standalone project this is rewritten to "" (site root).
 */
export const BASE = "/demo/ecocycle";

/** Build an in-app URL: to("/home") -> "/demo/ecocycle/home" (or "/home" standalone). */
export const to = (path: string) => (path === "/" ? BASE || "/" : BASE + path);
