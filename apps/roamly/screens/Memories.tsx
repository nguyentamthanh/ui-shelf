"use client";

import { useState } from "react";
import { MapPin, Plus, Share2, SlidersHorizontal } from "lucide-react";
import Header from "../components/Header";
import Photo from "../components/Photo";
import { useToast } from "../components/Toast";
import { memories } from "../lib/data";

export default function Memories() {
  const toast = useToast();
  const [tab, setTab] = useState<"Memories" | "Journal">("Memories");

  return (
    <div className="relative flex min-h-full flex-col">
      <Header
        title="My Journey"
        back={false}
        right={
          <button onClick={() => toast("Filter by trip — coming soon")} className="grid size-10 place-items-center rounded-full hover:bg-gray-100" aria-label="Filter">
            <SlidersHorizontal size={19} />
          </button>
        }
      />
      <div className="mx-5 flex rounded-full bg-[#f0f1f3] p-1">
        {(["Memories", "Journal"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-full py-2 text-[13px] font-semibold transition ${tab === t ? "bg-brand text-white shadow" : "text-muted"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div key={tab} className="animate-page px-5 pb-28 pt-5">
        {memories.map((m) => (
          <div key={m.date + m.place} className="relative pb-6 pl-6">
            <span className="absolute left-[5px] top-5 h-full w-0.5 bg-line" />
            <span className="absolute left-0 top-1.5 size-3 rounded-full border-2 border-white bg-brand ring-2 ring-brand/20" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11.5px] font-semibold text-brand">{m.date}</p>
                <p className="flex items-center gap-1 text-[14.5px] font-bold">
                  <MapPin size={13} className="text-[#ff6b3d]" /> {m.place}
                </p>
              </div>
              <button onClick={() => toast("Memory link copied")} className="grid size-8 place-items-center rounded-full text-muted hover:bg-gray-100 hover:text-ink" aria-label="Share">
                <Share2 size={15} />
              </button>
            </div>

            {tab === "Memories" ? (
              <div className="mt-3 grid h-[180px] grid-cols-3 grid-rows-2 gap-1.5">
                {m.photos.map((p, i) => (
                  <Photo
                    key={p}
                    id={p}
                    w={i === 0 ? 500 : 300}
                    className={`rounded-xl ${i === 0 ? "col-span-2 row-span-2" : m.photos.length === 2 ? "row-span-2" : ""}`}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-3 flex gap-3 rounded-2xl border border-line bg-white p-3 shadow-sm">
                <Photo id={m.photos[0]} w={200} className="size-16 shrink-0 rounded-xl" />
                <p className="text-[13px] italic leading-relaxed text-ink/80">“{m.note}”</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="pointer-events-none sticky bottom-6 mt-auto flex justify-center">
        <button
          onClick={() => toast("Choose photos from your camera roll")}
          className="pointer-events-auto flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[14px] font-semibold text-white shadow-xl shadow-brand/40 hover:bg-brand-dark active:scale-95"
        >
          <Plus size={18} /> Add Memory
        </button>
      </div>
    </div>
  );
}
