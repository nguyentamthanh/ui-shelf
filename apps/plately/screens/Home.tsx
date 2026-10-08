"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, Search, ShoppingCart, SlidersHorizontal } from "lucide-react";
import Photo from "../components/Photo";
import RecipeCard, { HeartButton } from "../components/RecipeCard";
import { SectionTitle } from "../components/ui";
import { categories, recipeById, recipes, user, type Category } from "../lib/data";
import { useStore } from "../lib/store";
import { to } from "../lib/routes";

export default function Home() {
  const [cat, setCat] = useState<Category | null>(null);
  const cartCount = useStore((s) => s.shopping.filter((i) => !i.checked).length);
  const featured = recipeById("lemon-salmon");
  const feed = recipes.filter((r) => !cat || r.category === cat);

  return (
    <div className="px-5 pb-6">
      <div className="flex items-center gap-3 pt-2">
        <div className="flex-1">
          <p className="text-[12px] text-muted">Hi {user.name.split(" ")[0]} 👋</p>
          <p className="font-serif text-[22px] font-bold leading-tight">What&apos;s cooking today?</p>
        </div>
        <Link href={to("/shopping")} className="relative grid size-11 place-items-center rounded-full border border-line bg-white" aria-label="Shopping list">
          <ShoppingCart size={19} />
          {cartCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-brand text-[10px] font-bold text-white">{cartCount}</span>
          )}
        </Link>
      </div>

      <Link href={to("/search")} className="mt-4 flex items-center gap-3 rounded-full border border-line bg-white px-4 py-3.5 text-[14px] text-muted shadow-sm">
        <Search size={18} />
        <span className="flex-1">Search recipes</span>
        <SlidersHorizontal size={18} className="text-ink" />
      </Link>

      <div className="no-scrollbar -mx-5 mt-5 flex gap-4 overflow-x-auto px-5">
        {categories.map((c) => {
          const on = cat === c.name;
          return (
            <button key={c.name} onClick={() => setCat(on ? null : c.name)} className="flex shrink-0 flex-col items-center gap-1.5">
              <span className={`grid size-14 place-items-center rounded-full text-[24px] transition ${on ? "bg-brand shadow-lg shadow-brand/30" : "bg-[#fff1ec]"}`}>
                {c.emoji}
              </span>
              <span className={`text-[11.5px] font-medium ${on ? "text-brand" : ""}`}>{c.name}</span>
            </button>
          );
        })}
      </div>

      {!cat && (
        <Link href={`${to("/recipe")}#${featured.id}`} className="mt-6 block">
          <Photo id={featured.image} w={900} tone="dark" className="h-[220px] rounded-3xl shadow-xl shadow-orange-900/15">
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full bg-white/25 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
              Recipe of the day
            </span>
            <HeartButton id={featured.id} className="absolute right-4 top-4" />
            <div className="absolute inset-x-4 bottom-4 text-white">
              <p className="font-serif text-[26px] font-bold leading-tight">{featured.title}</p>
              <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-white/85">
                <Clock size={13} /> {featured.time} min · {featured.difficulty} · {featured.kcal} kcal
              </p>
            </div>
          </Photo>
        </Link>
      )}

      <div className="mt-6">
        <SectionTitle title={cat ? `${cat} recipes` : "Trending recipes"} action="See all" onAction={() => setCat(null)} />
      </div>
      <div className="mt-3 space-y-5">
        {feed.map((r) => (
          <RecipeCard key={r.id} r={r} />
        ))}
        {feed.length === 0 && <p className="py-10 text-center text-[13px] text-muted">No {cat?.toLowerCase()} recipes yet.</p>}
      </div>
    </div>
  );
}
