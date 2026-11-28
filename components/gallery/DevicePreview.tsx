"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Monitor, RotateCcw, Smartphone, Tablet } from "lucide-react";
import type { AppScreen } from "@/apps/types";

const W = 390;
const H = 844;

const VIEWPORTS = [
  { id: "desktop", label: "Desktop", icon: Monitor, w: 1440, h: 900 },
  { id: "tablet", label: "Tablet", icon: Tablet, w: 820, h: 1180 },
  { id: "mobile", label: "Mobile", icon: Smartphone, w: 390, h: 844 },
] as const;

/** Responsive web preview: a browser frame you can switch between desktop, tablet and mobile widths. */
function WebPreview({ slug, poster, children }: { slug: string; poster?: string; children?: React.ReactNode }) {
  const src = `/demo/${slug}`;
  const [started, setStarted] = useState(!poster);
  const box = useRef<HTMLDivElement>(null);
  const [vp, setVp] = useState<(typeof VIEWPORTS)[number]>(VIEWPORTS[0]);
  const [size, setSize] = useState({ w: 1100, h: 700 });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const update = () => setSize({ w: box.current?.clientWidth ?? 1100, h: Math.max(420, window.innerHeight - 230) });
    update();
    const ro = new ResizeObserver(update);
    if (box.current) ro.observe(box.current);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const s = Math.min(1, size.w / vp.w, size.h / vp.h);

  return (
    <div className="space-y-10">
      <div ref={box}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex rounded-full border border-line bg-white p-1">
            {VIEWPORTS.map((v) => (
              <button
                key={v.id}
                onClick={() => setVp(v)}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition ${vp.id === v.id ? "bg-zinc-900 text-white" : "text-muted hover:text-ink"}`}
              >
                <v.icon size={14} /> {v.label}
                <span className={`hidden font-mono text-[10.5px] sm:inline ${vp.id === v.id ? "text-white/60" : "text-zinc-400"}`}>{v.w}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-2 text-[13px]">
            <button disabled={!started} onClick={() => setReloadKey((k) => k + 1)} className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 font-medium text-muted hover:text-ink">
              <RotateCcw size={14} /> Reload
            </button>
            <a href={src} target="_blank" className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 font-medium text-muted hover:text-ink">
              <ExternalLink size={14} /> Full page
            </a>
          </div>
        </div>
        <div className="mx-auto overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-2xl shadow-zinc-900/15" style={{ width: vp.w * s }}>
          <div className="flex h-9 items-center gap-2 border-b border-zinc-200 bg-white px-3">
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
            </span>
            <span className="mx-auto truncate rounded-md bg-zinc-100 px-3 py-0.5 font-mono text-[11px] text-muted">{slug}.app · {vp.w}×{vp.h}</span>
          </div>
          <div className="relative overflow-hidden" style={{ width: vp.w * s, height: vp.h * s }}>
            {started ? (
            <iframe
              key={`${vp.id}-${reloadKey}`}
              src={src}
              title={`${slug} live preview (${vp.label})`}
              className="absolute left-0 top-0 origin-top-left bg-black"
              style={{ width: vp.w, height: vp.h, transform: `scale(${s})` }}
            />
            ) : (
              <button onClick={() => setStarted(true)} className="absolute inset-0 grid w-full place-items-center bg-zinc-900 bg-cover bg-center" style={{ backgroundImage: `url(${poster})` }}>
                <span className="rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white">Start live preview</span>
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Live, interactive phone preview of /demo/<slug> plus a clickable screen list kept in sync with it. */
export default function DevicePreview({
  slug,
  screens,
  poster,
  platform = "Mobile",
  scale = 0.82,
  children,
}: {
  slug: string;
  screens: AppScreen[];
  poster?: string;
  /** "Web" renders a responsive browser preview instead of a phone */
  platform?: string;
  scale?: number;
  /** rendered in the right column, above the screen list */
  children?: React.ReactNode;
}) {
  if (platform === "Web") return <WebPreview slug={slug} poster={poster}>{children}</WebPreview>;
  return <PhonePreview slug={slug} screens={screens} scale={scale}>{children}</PhonePreview>;
}

function PhonePreview({
  slug,
  screens,
  scale,
  children,
}: {
  slug: string;
  screens: AppScreen[];
  scale: number;
  children?: React.ReactNode;
}) {
  const base = `/demo/${slug}`;
  const iframe = useRef<HTMLIFrameElement>(null);
  const [current, setCurrent] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [fit, setFit] = useState(scale);

  // Fit the device to the window height so the preview never needs scrolling to see.
  useEffect(() => {
    const update = () => setFit(Math.max(0.5, Math.min(scale, (window.innerHeight - 220) / (H + 18))));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [scale]);

  // The demo navigates client-side, so poll the (same-origin) iframe URL to highlight the active screen.
  useEffect(() => {
    const id = setInterval(() => {
      try {
        const p = iframe.current?.contentWindow?.location.pathname;
        if (p?.startsWith(base)) setCurrent(p.slice(base.length).replace(/^\//, ""));
      } catch {
        /* cross-origin or not loaded yet */
      }
    }, 400);
    return () => clearInterval(id);
  }, [base]);

  const go = (path: string) => {
    const win = iframe.current?.contentWindow;
    const url = path ? `${base}/${path}` : base;
    if (win) win.location.href = url;
    setCurrent(path);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
      <div className="mx-auto lg:sticky lg:top-24 lg:self-start">
        <div
          className="relative overflow-hidden rounded-[44px] border-[9px] border-zinc-900 bg-zinc-900 shadow-2xl shadow-zinc-900/25"
          style={{ width: W * fit + 18, height: H * fit + 18 }}
        >
          <iframe
            key={reloadKey}
            ref={iframe}
            src={base}
            title={`${slug} live preview`}
            className="origin-top-left rounded-[35px] bg-white"
            style={{ width: W, height: H, transform: `scale(${fit})` }}
          />
        </div>
        <div className="mt-4 flex justify-center gap-2 text-[13px]">
          <button
            onClick={() => {
              setReloadKey((k) => k + 1);
              setCurrent("");
            }}
            className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 font-medium text-muted hover:text-ink"
          >
            <RotateCcw size={14} /> Restart demo
          </button>
        </div>
      </div>

      <div className="min-w-0">
        {children}
        <h2 className="mt-10 text-[15px] font-bold">Screens ({screens.length})</h2>
        <p className="mt-1 text-[13px] text-muted">Click a screen to jump there — or just use the demo, it&apos;s interactive.</p>
        <ol className="mt-4 grid auto-rows-fr gap-2 sm:grid-cols-2">
          {screens.map((s, i) => {
            const active = s.path === current;
            return (
              <li key={s.path}>
                <button
                  onClick={() => go(s.path)}
                  className={`flex h-full w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                    active ? "border-zinc-900 bg-zinc-900 text-white" : "border-line bg-white hover:border-zinc-400"
                  }`}
                >
                  <span
                    className={`grid size-6 shrink-0 place-items-center rounded-md text-[11px] font-bold ${
                      active ? "bg-white/15" : "bg-zinc-100 text-muted"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] font-semibold">{s.title}</span>
                    <span className={`block text-[12px] leading-snug ${active ? "text-white/70" : "text-muted"}`}>
                      {s.description}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
