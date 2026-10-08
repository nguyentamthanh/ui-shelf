"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ChefHat, ChevronLeft, ChevronRight, Clock, Flame, Minus, Plus, Share2, ShoppingCart, Star, Users } from "lucide-react";
import Photo from "../components/Photo";
import { HeartButton } from "../components/RecipeCard";
import { useToast } from "../components/Toast";
import { creatorById, fmtAmount, recipeById, type Recipe } from "../lib/data";
import { actions } from "../lib/store";
import { to } from "../lib/routes";

export default function RecipeDetail() {
  const router = useRouter();
  const toast = useToast();
  const [r, setR] = useState<Recipe>(recipeById("garlic-pasta"));
  const [shot, setShot] = useState(0);
  const [tab, setTab] = useState<"Ingredients" | "Steps">("Ingredients");
  const [servings, setServings] = useState(r.servings);
  const [checked, setChecked] = useState<number[]>([]);
  const [following, setFollowing] = useState(false);

  // Deep link: /recipe#lemon-salmon
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) {
      const found = recipeById(id);
      setR(found);
      setServings(found.servings);
    }
  }, []);

  const c = creatorById(r.creator);
  const factor = servings / r.servings;

  const addToList = () => {
    const items = r.ingredients
      .filter((_, i) => !checked.includes(i))
      .map((i) => ({
        item: i.item,
        qty: `${fmtAmount(i.amount * factor)} ${i.unit}`.trim(),
        group: (i.group === "Protein" ? "Produce" : i.group) as "Produce" | "Dairy" | "Pantry",
      }));
    const n = actions.addShopping(items);
    toast(n ? `${n} items added to your shopping list` : "Already on your shopping list");
  };

  return (
    <div className="relative">
      <div className="relative h-[330px]">
        {r.images.map((s, i) => (
          <Photo key={s} id={s} w={900} tone="dark" className={`absolute! inset-0 transition-opacity duration-500 ${i === shot ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />
        <div className="absolute inset-x-4 top-4 flex items-center gap-2 md:top-12">
          <button onClick={() => router.back()} className="grid size-10 place-items-center rounded-full bg-white/90 shadow-sm" aria-label="Back">
            <ChevronLeft size={22} />
          </button>
          <span className="flex-1" />
          <button onClick={() => toast("Recipe link copied")} className="grid size-10 place-items-center rounded-full bg-white/90 shadow-sm" aria-label="Share">
            <Share2 size={17} />
          </button>
          <HeartButton id={r.id} className="size-10" />
        </div>
        {r.images.length > 1 && (
          <>
            <button
              onClick={() => setShot((shot + 1) % r.images.length)}
              className="absolute right-4 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/30 text-white backdrop-blur-md"
              aria-label="Next photo"
            >
              <ChevronRight size={18} />
            </button>
            <div className="absolute bottom-9 left-1/2 flex -translate-x-1/2 gap-1.5">
              {r.images.map((s, i) => (
                <button key={s} onClick={() => setShot(i)} aria-label={`Photo ${i + 1}`} className={`h-1.5 rounded-full transition-all ${i === shot ? "w-5 bg-white" : "w-1.5 bg-white/60"}`} />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="relative -mt-6 rounded-t-[28px] bg-[#fbf8f4] px-5 pb-6 pt-6">
        <h1 className="font-serif text-[27px] font-bold leading-tight">{r.title}</h1>
        <div className="mt-3 flex items-center gap-2.5">
          <Photo id={c.avatar} w={100} className="size-8 rounded-full" />
          <div className="flex-1">
            <p className="text-[13px] font-semibold">{c.name}</p>
            <p className="flex items-center gap-1 text-[11.5px] text-muted">
              <Star size={11} className="fill-amber-400 text-amber-400" /> <b className="text-ink">{r.rating}</b> ({r.reviews} reviews)
            </p>
          </div>
          <button
            onClick={() => setFollowing(!following)}
            className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition ${following ? "bg-[#f1e9e2] text-ink" : "bg-brand-soft text-brand"}`}
          >
            {following ? "Following" : "Follow"}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2">
          {[
            { icon: Clock, label: `${r.time} min` },
            { icon: Users, label: `${servings} serv` },
            { icon: Flame, label: `${r.kcal} kcal` },
            { icon: ChefHat, label: r.difficulty, green: true },
          ].map(({ icon: Icon, label, green }) => (
            <div key={label} className={`flex flex-col items-center gap-1 rounded-2xl py-2.5 text-[11.5px] font-semibold ${green ? "bg-[#e8f7ee] text-[#1a8a4f]" : "bg-white text-ink"}`}>
              <Icon size={16} className={green ? "" : "text-brand"} />
              {label}
            </div>
          ))}
        </div>

        <div className="mt-5 flex rounded-full bg-[#f1e9e2] p-1">
          {(["Ingredients", "Steps"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`flex-1 rounded-full py-2 text-[13px] font-semibold transition ${tab === t ? "bg-white text-brand shadow-sm" : "text-muted"}`}>
              {t}
            </button>
          ))}
        </div>

        {tab === "Ingredients" ? (
          <div key="ing" className="animate-page mt-4">
            <div className="flex items-center justify-between">
              <p className="text-[13px] text-muted">{r.ingredients.length} items</p>
              <div className="flex items-center gap-2 rounded-full border border-line bg-white px-1.5 py-1">
                <button onClick={() => setServings((s) => Math.max(1, s - 1))} className="grid size-6 place-items-center rounded-full bg-[#f6f2ee]" aria-label="Fewer servings">
                  <Minus size={12} />
                </button>
                <span className="text-[12.5px] font-semibold">{servings} servings</span>
                <button onClick={() => setServings((s) => Math.min(20, s + 1))} className="grid size-6 place-items-center rounded-full bg-[#f6f2ee]" aria-label="More servings">
                  <Plus size={12} />
                </button>
              </div>
            </div>
            <div className="mt-3 space-y-2">
              {r.ingredients.map((ing, i) => {
                const on = checked.includes(i);
                return (
                  <button
                    key={ing.item}
                    onClick={() => setChecked(on ? checked.filter((x) => x !== i) : [...checked, i])}
                    className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left"
                  >
                    <span className={`grid size-5 shrink-0 place-items-center rounded-md border-2 transition ${on ? "border-brand bg-brand text-white" : "border-gray-300"}`}>
                      {on && <Check size={12} strokeWidth={3.5} />}
                    </span>
                    <span className={`flex-1 text-[14px] ${on ? "text-muted line-through" : ""}`}>{ing.item}</span>
                    <span className="text-[13px] font-semibold text-muted">
                      {fmtAmount(ing.amount * factor)} {ing.unit}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[11.5px] text-muted">Tick what you already have — the rest goes to your list.</p>
          </div>
        ) : (
          <ol key="steps" className="animate-page mt-4 space-y-4">
            {r.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-[12.5px] font-bold text-white">{i + 1}</span>
                <div className="flex-1">
                  <p className="text-[14px] leading-relaxed">{s.text}</p>
                  {s.timerMin && (
                    <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand">
                      <Clock size={11} /> {s.timerMin} min
                    </span>
                  )}
                  {s.image && <Photo id={s.image} w={500} className="mt-2 h-[120px] rounded-2xl" />}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="sticky bottom-0 flex gap-3 border-t border-line bg-white/90 px-5 pb-7 pt-3 backdrop-blur-xl">
        <button onClick={addToList} className="flex items-center gap-1.5 rounded-full border border-line bg-white px-4 text-[13px] font-semibold hover:border-brand/40">
          <ShoppingCart size={16} /> Add to list
        </button>
        <Link
          href={`${to("/cook")}#${r.id}`}
          className="flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ffa63d] py-3.5 text-[14.5px] font-semibold text-white shadow-lg shadow-brand/30"
        >
          Start cooking
        </Link>
      </div>
    </div>
  );
}
