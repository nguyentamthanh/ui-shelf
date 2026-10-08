"use client";

// Configured usage from ThreeUI (`import { KiboriLandingPage } from "@designcodeio/threeui"` +
// "@designcodeio/threeui/style.css"), wired to the vendored MIT source in components/threeui.
// style.css is the published package stylesheet (@designcodeio/threeui 1.2.0, lib-dist/style.css).
import { useSyncExternalStore } from "react";
import { KiboriLandingPage } from "../components/threeui/KiboriLandingPage";
import "../components/threeui/style.css";

// KiboriLandingPage reads `document.hidden` in its initial state, so it is a client-only component.
// Rendering it after hydration (instead of during SSR) avoids a server/client mismatch when the tab
// starts hidden, without modifying the vendored source.
const noop = () => () => {};
const useIsClient = () => useSyncExternalStore(noop, () => true, () => false);

export default function Scene() {
  const isClient = useIsClient();
  return <div className="shader-frame">{isClient ? <KiboriLandingPage /> : null}</div>;
}
