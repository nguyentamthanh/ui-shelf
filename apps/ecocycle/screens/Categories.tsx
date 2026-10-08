"use client";

import { useEffect, useState } from "react";
import { Check, ChevronRight, Leaf, X } from "lucide-react";
import Header from "../components/Header";
import { BottomSheet } from "../components/Overlay";
import { categories, categoryById, type CategoryId } from "../lib/data";

export default function Categories() {
  const [openId, setOpenId] = useState<CategoryId | null>(null);
  const cat = openId ? categoryById(openId) : null;

  // Deep link from the Home grid: /categories#plastic
  useEffect(() => {
    const hash = window.location.hash.slice(1) as CategoryId;
    if (categories.some((c) => c.id === hash)) setOpenId(hash);
  }, []);

  return (
    <div className="flex min-h-full flex-col">
      <Header title="Waste Categories" />
      <div className="space-y-3 px-5 pb-8 pt-1">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setOpenId(c.id)}
            className="flex w-full items-center gap-4 rounded-2xl border border-line bg-white p-3.5 text-left shadow-sm transition hover:border-brand/40 active:scale-[0.99]"
          >
            <span className="grid size-14 place-items-center rounded-2xl text-white" style={{ backgroundColor: c.color }}>
              <c.icon size={28} fill="white" fillOpacity={0.2} />
            </span>
            <div className="flex-1">
              <p className="text-[15px] font-semibold">{c.name}</p>
              <p className="text-[12px] text-muted">{c.desc}</p>
            </div>
            <ChevronRight size={18} className="text-muted" />
          </button>
        ))}

        <div className="mt-2 flex items-center gap-3 rounded-2xl bg-brand-soft p-4">
          <Leaf size={28} className="shrink-0 text-brand" fill="currentColor" fillOpacity={0.3} />
          <div>
            <p className="text-[13px] font-semibold text-brand-dark">Sort your waste correctly</p>
            <p className="text-[12px] text-muted">Help us recycle and protect the environment.</p>
          </div>
        </div>
      </div>

      <BottomSheet open={!!cat} onClose={() => setOpenId(null)}>
        {cat && (
          <>
            <div className="flex items-center gap-4">
              <span className="grid size-14 place-items-center rounded-2xl text-white" style={{ backgroundColor: cat.color }}>
                <cat.icon size={28} />
              </span>
              <div className="flex-1">
                <p className="text-[18px] font-bold">{cat.name}</p>
                <p className="text-[12px] text-muted">{cat.desc}</p>
              </div>
            </div>

            <p className="mt-5 text-[13px] font-bold">Examples</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {cat.examples.map((e) => (
                <span key={e} className="rounded-full px-3 py-1.5 text-[12px] font-medium" style={{ backgroundColor: cat.soft, color: cat.color }}>
                  {e}
                </span>
              ))}
            </div>

            <p className="mt-5 text-[13px] font-bold">Do</p>
            <ul className="mt-2 space-y-2">
              {cat.dos.map((d) => (
                <li key={d} className="flex items-center gap-2 text-[13px]">
                  <span className="grid size-5 place-items-center rounded-full bg-brand-soft text-brand">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {d}
                </li>
              ))}
            </ul>

            <p className="mt-5 text-[13px] font-bold">Don&apos;t</p>
            <ul className="mt-2 space-y-2">
              {cat.donts.map((d) => (
                <li key={d} className="flex items-center gap-2 text-[13px]">
                  <span className="grid size-5 place-items-center rounded-full bg-red-50 text-red-500">
                    <X size={12} strokeWidth={3} />
                  </span>
                  {d}
                </li>
              ))}
            </ul>

            <button
              onClick={() => setOpenId(null)}
              className="mt-6 w-full rounded-xl bg-brand py-3 text-[14px] font-semibold text-white hover:bg-brand-dark"
            >
              Got it
            </button>
          </>
        )}
      </BottomSheet>
    </div>
  );
}
