"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, ChevronRight, LogOut, Pencil, Settings, ShoppingCart, SlidersHorizontal } from "lucide-react";
import Photo from "../components/Photo";
import { useToast } from "../components/Toast";
import { recipeById, user } from "../lib/data";
import { useStore } from "../lib/store";
import { to } from "../lib/routes";

const menu = [
  { icon: SlidersHorizontal, label: "Preferences", href: "/preferences" },
  { icon: ShoppingCart, label: "Shopping list", href: "/shopping" },
  { icon: Bell, label: "Notifications" },
  { icon: Settings, label: "Settings" },
];

export default function Profile() {
  const toast = useToast();
  const [tab, setTab] = useState<"My recipes" | "Saved">("My recipes");
  const saved = useStore((s) => s.saved);
  const grid = tab === "My recipes" ? user.myRecipes : saved.map((id) => recipeById(id).image);

  return (
    <div className="px-5 pb-8">
      <div className="flex justify-end pt-2">
        <button onClick={() => toast("Settings coming soon")} className="grid size-10 place-items-center rounded-full hover:bg-black/5" aria-label="Settings">
          <Settings size={21} />
        </button>
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <Photo id={user.avatar} w={300} className="size-24 rounded-full border-4 border-white shadow-lg shadow-orange-900/10" />
          <button onClick={() => toast("Change photo")} className="absolute bottom-0 right-0 grid size-8 place-items-center rounded-full border-2 border-white bg-brand text-white" aria-label="Edit avatar">
            <Pencil size={13} />
          </button>
        </div>
        <h1 className="mt-3 font-serif text-[22px] font-bold">{user.name}</h1>
        <p className="mt-1 max-w-[260px] text-[13px] leading-relaxed text-muted">{user.bio}</p>
      </div>

      <div className="mt-5 grid grid-cols-3 text-center">
        {[
          [user.stats.recipes, "Recipes"],
          [user.stats.followers, "Followers"],
          [user.stats.following, "Following"],
        ].map(([v, l], i) => (
          <div key={l} className={i > 0 ? "border-l border-line" : ""}>
            <p className="text-[19px] font-bold">{v}</p>
            <p className="text-[11.5px] text-muted">{l}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex rounded-full bg-[#f1e9e2] p-1">
        {(["My recipes", "Saved"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`flex-1 rounded-full py-2 text-[13px] font-semibold transition ${tab === t ? "bg-brand text-white shadow" : "text-muted"}`}>
            {t}
          </button>
        ))}
      </div>
      <div key={tab} className="animate-page mt-3 grid grid-cols-3 gap-1.5">
        {grid.slice(0, 6).map((p) => (
          <Photo key={p} id={p} w={300} className="aspect-square rounded-xl" />
        ))}
      </div>
      {grid.length === 0 && <p className="py-8 text-center text-[13px] text-muted">No saved recipes yet.</p>}

      <div className="mt-6 divide-y divide-line rounded-3xl bg-white px-4 shadow-sm">
        {menu.map(({ icon: Icon, label, href }) => {
          const inner = (
            <>
              <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon size={17} />
              </span>
              <span className="flex-1 text-[14px] font-medium">{label}</span>
              <ChevronRight size={18} className="text-muted" />
            </>
          );
          return href ? (
            <Link key={label} href={to(href)} className="flex items-center gap-3 py-3">
              {inner}
            </Link>
          ) : (
            <button key={label} onClick={() => toast(`${label} — coming soon`)} className="flex w-full items-center gap-3 py-3 text-left">
              {inner}
            </button>
          );
        })}
      </div>

      <Link href={to("/welcome")} className="mt-4 flex items-center gap-3 rounded-3xl bg-white px-4 py-3 text-[14px] font-semibold text-rose-500 shadow-sm hover:bg-rose-50">
        <span className="grid size-9 place-items-center rounded-xl bg-rose-50">
          <LogOut size={17} />
        </span>
        Log out
      </Link>
    </div>
  );
}
