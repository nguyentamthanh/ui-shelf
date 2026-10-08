"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import Header from "../components/Header";
import { BottomSheet } from "../components/Overlay";
import { Chip, PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { actions, useStore } from "../lib/store";
import { to } from "../lib/routes";

const groups = [
  { name: "Produce", emoji: "🥬" },
  { name: "Dairy", emoji: "🧀" },
  { name: "Pantry", emoji: "🫙" },
] as const;

function EmptyBasket() {
  return (
    <svg width="180" height="140" viewBox="0 0 180 140" aria-hidden>
      <circle cx="90" cy="74" r="58" fill="#fff1ec" />
      <path d="M48 62 H132 L122 112 Q121 118 115 118 H65 Q59 118 58 112 Z" fill="#ff6b4a" />
      <path d="M48 62 H132" stroke="#e8542f" strokeWidth="6" strokeLinecap="round" />
      <path d="M68 62 L82 34 M112 62 L98 34" stroke="#1f1f1f" strokeWidth="4" strokeLinecap="round" />
      <path d="M76 78 V102 M90 78 V102 M104 78 V102" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
      <circle cx="140" cy="40" r="10" fill="#22a861" />
      <path d="M140 30 q 6 -8 12 -6" stroke="#22a861" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="44" r="7" fill="#ffa63d" />
    </svg>
  );
}

export default function ShoppingList() {
  const toast = useToast();
  const list = useStore((s) => s.shopping);
  const [adding, setAdding] = useState(false);
  const [item, setItem] = useState("");
  const [qty, setQty] = useState("");
  const [group, setGroup] = useState<"Produce" | "Dairy" | "Pantry">("Produce");

  const remaining = list.filter((i) => !i.checked).length;
  const checkedCount = list.length - remaining;

  const add = () => {
    if (!item.trim()) return;
    actions.addShopping([{ item: item.trim(), qty: qty.trim() || "1", group }]);
    setItem("");
    setQty("");
    setAdding(false);
    toast("Item added");
  };

  return (
    <div className="flex min-h-full flex-col">
      <Header title="Shopping list" subtitle={`${remaining} of ${list.length} items left`} />

      {list.length === 0 ? (
        <div className="animate-page flex flex-1 flex-col items-center px-10 pt-16 text-center">
          <EmptyBasket />
          <p className="mt-4 font-serif text-[20px] font-bold">Your list is empty</p>
          <p className="mt-1 text-[13px] leading-relaxed text-muted">Add ingredients from any recipe and they&apos;ll show up here, sorted by aisle.</p>
          <Link href={to("/home")} className="mt-6 rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ffa63d] px-6 py-3 text-[14px] font-semibold text-white shadow-lg shadow-brand/30">
            Find recipes
          </Link>
        </div>
      ) : (
        <div className="flex-1 px-5 pb-6">
          {groups.map((g) => {
            const items = list.filter((i) => i.group === g.name).sort((a, b) => Number(a.checked) - Number(b.checked));
            if (!items.length) return null;
            return (
              <div key={g.name} className="mt-4">
                <p className="mb-2 text-[13px] font-bold">
                  {g.emoji} {g.name} <span className="font-normal text-muted">· {items.length}</span>
                </p>
                <div className="space-y-2">
                  {items.map((i) => (
                    <button
                      key={i.id}
                      onClick={() => actions.toggleShopping(i.id)}
                      className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition ${i.checked ? "border-transparent bg-[#f6f2ee]" : "border-line bg-white shadow-sm"}`}
                    >
                      <span className={`grid size-6 shrink-0 place-items-center rounded-full border-2 transition ${i.checked ? "border-brand bg-brand text-white" : "border-gray-300"}`}>
                        {i.checked && <Check size={13} strokeWidth={3.5} />}
                      </span>
                      <span className={`flex-1 text-[14px] ${i.checked ? "text-muted line-through" : "font-medium"}`}>{i.item}</span>
                      <span className="text-[12px] text-muted">{i.qty}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {list.length > 0 && (
        <div className="sticky bottom-0 flex gap-3 border-t border-line bg-white/90 px-5 pb-7 pt-3 backdrop-blur-xl">
          <button
            onClick={() => {
              actions.clearChecked();
              toast(`Cleared ${checkedCount} items`);
            }}
            disabled={!checkedCount}
            className="rounded-full border border-line bg-white px-5 text-[13.5px] font-semibold disabled:opacity-40"
          >
            Clear checked
          </button>
          <PrimaryButton onClick={() => setAdding(true)} className="flex-1 py-3.5">
            <Plus size={17} /> Add item
          </PrimaryButton>
        </div>
      )}

      <BottomSheet open={adding} onClose={() => setAdding(false)}>
        <h3 className="text-[18px] font-bold">Add item</h3>
        <div className="mt-4 flex gap-2">
          <input
            autoFocus
            value={item}
            onChange={(e) => setItem(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder="e.g. Cherry tomatoes"
            className="flex-1 rounded-2xl border border-line px-4 py-3.5 text-[14px] outline-none focus:border-brand"
          />
          <input
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            placeholder="Qty"
            className="w-20 rounded-2xl border border-line px-3 py-3.5 text-[14px] outline-none focus:border-brand"
          />
        </div>
        <div className="mt-4 flex gap-2">
          {groups.map((g) => (
            <Chip key={g.name} active={group === g.name} onClick={() => setGroup(g.name)}>
              {g.emoji} {g.name}
            </Chip>
          ))}
        </div>
        <PrimaryButton onClick={add} className="mt-6">
          Add to list
        </PrimaryButton>
      </BottomSheet>
    </div>
  );
}
