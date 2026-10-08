/**
 * Where this app is mounted. In the UI gallery it lives under /demo/luma;
 * in the downloaded standalone project this is rewritten to "" (site root).
 */
export const BASE = "/demo/luma";

/** Build an in-app URL: to("/home") -> "/demo/luma/home" (or "/home" standalone). */
export const to = (path: string) => (path === "/" ? BASE || "/" : BASE + path);
