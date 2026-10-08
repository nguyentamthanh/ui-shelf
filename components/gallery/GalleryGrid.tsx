"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import type { AppMeta } from "@/apps/types";

/** Card data: app meta plus the cover image URL when apps/<slug>/cover.* exists */
export type CardApp = AppMeta & { cover?: string };

function Thumbnail({ slug, accent, cover, previewPath }: { slug: string; accent: string; cover?: string; previewPath?: string }) {
  const scale = 0.48;
  if (cover) {
    return (
      <div className="relative h-[300px] overflow-hidden" style={{ backgroundColor: `${accent}12` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cover}
          alt={`${slug} UI design`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
        />
      </div>
    );
  }
  return (
    <div
      className="relative flex h-[300px] items-end justify-center overflow-hidden"
      style={{ background: `linear-gradient(160deg, ${accent}22, ${accent}0a 60%, transparent)` }}
    >
      <div
        className="relative translate-y-10 overflow-hidden rounded-[30px] border-[6px] border-zinc-900 bg-white shadow-xl transition duration-300 group-hover:translate-y-6"
        style={{ width: 390 * scale + 12, height: 844 * scale + 12 }}
      >
        <iframe
          src={previewPath ? `/demo/${slug}/${previewPath}` : `/demo/${slug}`}
          title={`${slug} preview`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden
          className="pointer-events-none origin-top-left"
          style={{ width: 390, height: 844, transform: `scale(${scale})` }}
        />
      </div>
    </div>
  );
}

export default function GalleryGrid({ apps, tags }: { apps: CardApp[]; tags: string[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const q = query.trim().toLowerCase();
  const visible = apps.filter(
    (a) =>
      (!tag || a.tags.includes(tag)) &&
      (!q || [a.name, a.tagline, a.description, ...a.tags].some((t) => t.toLowerCase().includes(q))),
  );

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <label className="flex flex-1 items-center gap-2 rounded-xl border border-line bg-white px-4 py-3 focus-within:border-zinc-400 sm:max-w-sm">
          <Search size={18} className="text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search UIs…"
            className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-muted"
          />
        </label>
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {[null, ...tags].map((t) => (
            <button
              key={t ?? "all"}
              onClick={() => setTag(t)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition ${
                tag === t ? "border-zinc-900 bg-zinc-900 text-white" : "border-line bg-white hover:border-zinc-400"
              }`}
            >
              {t ?? "All"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((a) => (
          <Link
            key={a.slug}
            href={`/ui/${a.slug}`}
            className="group overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-zinc-900/5"
          >
            <Thumbnail slug={a.slug} accent={a.colors[0]?.hex ?? "#71717a"} cover={a.cover} previewPath={a.previewPath} />
            <div className="border-t border-line p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[16px] font-bold">{a.name}</h3>
                <span className="text-[12px] text-muted">{a.screens.length} screens</span>
              </div>
              <p className="mt-0.5 text-[13px] text-muted">{a.tagline}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="rounded-md bg-zinc-900 px-2 py-0.5 text-[11px] font-medium text-white">{a.platform}</span>
                {a.tags
                  .filter((t) => t !== a.platform)
                  .slice(0, 3)
                  .map((t) => (
                    <span key={t} className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-muted">
                      {t}
                    </span>
                  ))}
              </div>
            </div>
          </Link>
        ))}

        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-line p-8 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-zinc-100 text-muted">
            <Plus size={22} />
          </span>
          <p className="mt-3 text-[14px] font-semibold">More UIs coming soon</p>
          <p className="mt-1 text-[12px] text-muted">New app designs are added regularly.</p>
        </div>
      </div>

      {visible.length === 0 && <p className="mt-6 text-center text-[14px] text-muted">No UI matches your search.</p>}
    </>
  );
}
