"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Plus } from "lucide-react";
import Header from "../components/Header";
import { BottomSheet } from "../components/Overlay";
import Photo from "../components/Photo";
import RecipeCard from "../components/RecipeCard";
import { PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { collections as initial, recipeById, type Collection } from "../lib/data";
import { useStore } from "../lib/store";
import { to } from "../lib/routes";

function EmptyPlate() {
  return (
    <svg width="170" height="130" viewBox="0 0 170 130" aria-hidden>
      <circle cx="85" cy="68" r="54" fill="#fff1ec" />
      <circle cx="85" cy="70" r="36" fill="white" stroke="#f0ebe5" strokeWidth="4" />
      <circle cx="85" cy="70" r="24" fill="none" stroke="#ffd9cc" strokeWidth="3" strokeDasharray="4 5" />
      <path d="M38 40 V 70 M32 40 V 54 Q 38 60 44 54 V 40" stroke="#1f1f1f" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M132 40 Q 142 56 132 70 V 100" stroke="#1f1f1f" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M85 64 c -6 -8 -16 -2 -10 6 l 10 9 l 10 -9 c 6 -8 -4 -14 -10 -6z" fill="#ff6b4a" />
    </svg>
  );
}

export default function Saved() {
  const toast = useToast();
  const saved = useStore((s) => s.saved);
  const [cols, setCols] = useState<Collection[]>(initial);
  const [open, setOpen] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");

  const current = cols.find((c) => c.id === open);

  if (current) {
    const items = current.recipeIds.filter((id) => saved.includes(id)).map(recipeById);
    return (
      <div className="animate-page pb-6">
        <div className="flex h-14 items-center gap-2 px-4">
          <button onClick={() => setOpen(null)} className="grid size-10 place-items-center rounded-full hover:bg-black/5" aria-label="Back">
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="font-serif text-[19px] font-bold leading-tight">{current.name}</h1>
            <p className="text-[11.5px] text-muted">{items.length} recipes</p>
          </div>
        </div>
        {items.length ? (
          <div className="grid grid-cols-2 gap-3 px-5">
            {items.map((r) => (
              <RecipeCard key={r.id} r={r} compact />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center px-10 pt-14 text-center">
            <EmptyPlate />
            <p className="mt-4 font-serif text-[20px] font-bold">Nothing saved yet</p>
            <p className="mt-1 text-[13px] leading-relaxed text-muted">Tap the heart on any recipe to save it to this collection.</p>
            <Link href={to("/home")} className="mt-6 rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ffa63d] px-6 py-3 text-[14px] font-semibold text-white shadow-lg shadow-brand/30">
              Discover recipes
            </Link>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="pb-6">
      <Header
        title="My collections"
        back={false}
        right={
          <button onClick={() => setCreating(true)} className="flex items-center gap-0.5 text-[13px] font-semibold text-brand">
            <Plus size={16} /> New
          </button>
        }
      />
      <div className="space-y-4 px-5">
        {cols.map((c) => {
          const n = c.recipeIds.filter((id) => saved.includes(id)).length;
          return (
            <button key={c.id} onClick={() => setOpen(c.id)} className="block w-full text-left">
              <Photo id={c.cover} w={800} tone="dark" className="h-[150px] rounded-3xl shadow-lg shadow-orange-900/10">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 text-white">
                  <p className="font-serif text-[21px] font-bold leading-tight">{c.name}</p>
                  <p className="text-[12px] text-white/85">{c.count ? `${Math.max(n, c.count - (c.recipeIds.length - n))} recipes` : `${n} recipes`}</p>
                </div>
              </Photo>
            </button>
          );
        })}
      </div>

      <BottomSheet open={creating} onClose={() => setCreating(false)}>
        <h3 className="text-[18px] font-bold">New collection</h3>
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Sunday brunch"
          className="mt-4 w-full rounded-2xl border border-line px-4 py-3.5 text-[14px] outline-none focus:border-brand"
        />
        <PrimaryButton
          className="mt-5"
          onClick={() => {
            if (!name.trim()) return;
            setCols([...cols, { id: `c${Date.now()}`, name: name.trim(), cover: "1484723091739-30a097e8f929", recipeIds: [], count: 0 }]);
            setName("");
            setCreating(false);
            toast("Collection created");
          }}
        >
          Create collection
        </PrimaryButton>
      </BottomSheet>
    </div>
  );
}
