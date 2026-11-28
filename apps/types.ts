import type { ComponentType, ReactNode } from "react";

export type AppScreen = {
  /** URL path inside the app ("" = start screen) */
  path: string;
  title: string;
  /** source file relative to the app folder */
  file: string;
  description: string;
};

export type AppMeta = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  platform: string;
  tags: string[];
  colors: { name: string; hex: string }[];
  frame: string;
  capturedSite?: boolean;
  /** Third-party source attribution shown on the detail page (e.g. an MIT-licensed upstream). */
  credit?: { label: string; href: string; license: string };
  /** screen shown in the gallery card when the app has no cover image (default: start screen) */
  previewPath?: string;
  screens: AppScreen[];
};

export type AppUI = {
  meta: AppMeta;
  /** Wraps every screen (device frame, nav, providers) */
  Frame: ComponentType<{ children: ReactNode }>;
  /** screen path -> component; keys must match meta.screens[].path */
  screens: Record<string, ComponentType>;
};
