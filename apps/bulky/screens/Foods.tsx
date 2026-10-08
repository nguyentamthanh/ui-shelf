"use client";

import { useState } from "react";
import { Flame, Plus, Search } from "lucide-react";
import { BottomSheet } from "../components/Overlay";
import Photo from "../components/Photo";
import { Bar } from "../components/bits";
import { Chip, PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { categories, foods, type Category, type Food } from "../lib/data";
import { actions } from "../lib/store";

export default function Foods() {
  const toast = useToast();
  const [cat, setCat] = useState<Category | "All">("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Food | null>(null);

  const query = q.trim().toLowerCase();
  const list = foods.filter((f) => (query ? f.name.toLowerCase().includes(query) : cat === "All" || f.category === cat));

  const log = (f: Food) => {
    actions.addMeal({ name: f.name, kcal: f.kcal, protein: f.protein, carbs: f.carbs, fat: f.fat, photo: f.photo });
    toast(`Added ${f.name} · ${f.kcal} kcal`);
  };

  return (
    <div className="pb-6">
      <div className="px-5 pt-3">
        <h1 className="text-[28px] font-extrabold tracking-tight">Foods</h1>
        <p className="text-[13px] text-muted">High-calorie, high-protein ideas to hit your target</p>
        <label className="mt-4 flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-3 focus-within:border-brand">
          <Search size={17} className="text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search foods" className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-[#b5b5b5]" />
        </label>
      </div>

      {!query && (
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto px-5">
          {(["All", ...categories] as const).map((c) => (
            <Chip key={c} active={cat === c} onClick={() => setCat(c)}>
              {c}
            </Chip>
          ))}
        </div>
      )}

      <div key={`${cat}-${query}`} className="animate-page mt-4 space-y-3 px-5">
        {list.map((f) => (
          <div key={f.id} className="flex items-center gap-3 rounded-3xl border border-line bg-white p-2.5">
            <button onClick={() => setOpen(f)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
              <Photo id={f.photo} w={250} className="size-[72px] shrink-0 rounded-2xl" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14.5px] font-semibold">{f.name}</span>
                <span className="mt-1 flex flex-wrap gap-1.5">
                  <span className="flex items-center gap-1 rounded-full bg-[#ff9f5a]/15 px-2 py-0.5 text-[11px] font-bold text-[#ea7a2f]">
                    <Flame size={10} fill="currentColor" /> {f.kcal} kcal
                  </span>
                  <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-bold text-brand">{f.protein} g protein</span>
                  {f.dense && <span className="rounded-full bg-[#ff9f0a]/15 px-2 py-0.5 text-[11px] font-bold text-[#ff9f0a]">High cal</span>}
                </span>
              </span>
            </button>
            <button onClick={() => log(f)} className="grid size-10 shrink-0 place-items-center rounded-full bg-[#111] text-white shadow-md shadow-brand/30 transition active:scale-90" aria-label={`Add ${f.name}`}>
              <Plus size={20} strokeWidth={2.6} />
            </button>
          </div>
        ))}
        {list.length === 0 && <p className="py-12 text-center text-[13px] text-muted">No foods match “{q}”.</p>}
      </div>

      <BottomSheet open={!!open} onClose={() => setOpen(null)}>
        {open && (
          <>
            <Photo id={open.photo} w={700} className="h-[170px] rounded-3xl" />
            <p className="mt-4 text-[22px] font-extrabold leading-tight">{open.name}</p>
            <p className="text-[13px] text-muted">{open.note}</p>
            <p className="mt-4 text-[38px] font-extrabold leading-none">
              {open.kcal} <span className="text-[14px] font-semibold text-muted">kcal</span>
            </p>
            <div className="mt-4 space-y-3">
              {[
                { l: "Protein", v: open.protein, max: 70, c: "#111111" },
                { l: "Carbs", v: open.carbs, max: 120, c: "#9a9a9a" },
                { l: "Fat", v: open.fat, max: 70, c: "#ff9f5a" },
              ].map((m) => (
                <div key={m.l}>
                  <div className="flex justify-between text-[13px]">
                    <span className="font-semibold">{m.l}</span>
                    <span className="text-muted">{m.v} g</span>
                  </div>
                  <Bar value={m.v} max={m.max} color={m.c} className="mt-1.5" />
                </div>
              ))}
            </div>
            <PrimaryButton
              className="mt-6"
              onClick={() => {
                log(open);
                setOpen(null);
              }}
            >
              Add to today
            </PrimaryButton>
          </>
        )}
      </BottomSheet>
    </div>
  );
}
