"use client";

import { useSyncExternalStore } from "react";

// The page origin stays constant until navigation loads a new document.
const subscribe = () => () => {};
const browserOrigin = () => window.location.origin;
const serverOrigin = () => "";

export default function ClonePreview({ slug, title }: { slug: string; title: string }) {
  const origin = useSyncExternalStore(subscribe, browserOrigin, serverOrigin);
  if (!origin) return null;

  const configured = process.env.NEXT_PUBLIC_CLONE_PREVIEW_ORIGIN;
  const url = new URL(configured || origin);
  if (!configured && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
    url.hostname = "preview.localhost";
  }

  return (
    <iframe
      title={title}
      src={url.origin + "/" + slug + "/index.html"}
      sandbox={url.origin === origin ? "allow-scripts allow-pointer-lock" : "allow-scripts allow-same-origin allow-pointer-lock"}
      allow="fullscreen; accelerometer; gyroscope"
      className="block h-dvh w-full border-0"
    />
  );
}
