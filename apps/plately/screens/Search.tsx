"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search as SearchIcon, TrendingUp, X } from "lucide-react";
import RecipeCard from "../components/RecipeCard";
import { Chip, PrimaryButton } from "../components/ui";
import { recipes } from "../lib/data";

const meals = ["Breakfast", "Lunch", "Dinner", "Snacks", "Desserts"];
const cuisineOpts = ["Italian", "Asian", "Mediterranean", "American", "French"];
const dietOpts = ["Vegan", "Vegetarian", "Keto", "Gluten-free"];
const times = [
  { label: "< 15 min", max: 15 },
  { label: "15–30 min", max: 30 },
  { label: "30–60 min", max: 60 },
  { label: "60+ min", max: 999 },
];
const levels = ["Easy", "Medium", "Hard"];
const trending = ["Pasta", "High protein", "Quick dinner", "Salmon", "Meal prep"];

export default function Search() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [recent, setRecent] = useState(["Pasta", "Chicken", "One pot", "Salmon"]);
  const [meal, setMeal] = useState<string | null>(null);
  const [cuisine, setCuisine] = useState<string | null>(null);
  const [diet, setDiet] = useState<string[]>([]);
  const [time, setTime] = useState<number | null>(null);
  const [level, setLevel] = useState<string | null>(null);
  const [fridgeOn, setFridgeOn] = useState(false);
  const [fridge, setFridge] = useState("garlic, cream");
  const [showResults, setShowResults] = useState(false);

  const results = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const have = fridge.toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
    return recipes.filter((r) => {
      const hay = `${r.title} ${r.cuisine} ${r.category} ${r.ingredients.map((i) => i.item).join(" ")}`.toLowerCase();
      if (words.length && !words.every((w) => hay.includes(w))) return false;
      if (meal && r.category !== meal) return false;
      if (cuisine && r.cuisine !== cuisine) return false;
      if (diet.length && !diet.every((d) => r.diet.includes(d))) return false;
      if (time !== null) {
        const idx = times.findIndex((t) => t.max === time);
        const min = idx > 0 ? times[idx - 1].max : 0;
        if (r.time > time || r.time < min) return false;
      }
      if (level && r.difficulty !== level) return false;
      if (fridgeOn && have.length && !have.some((h) => r.ingredients.some((i) => i.item.toLowerCase().includes(h)))) return false;
      return true;
    });
  }, [q, meal, cuisine, diet, time, level, fridgeOn, fridge]);

  const single = (v: string | null, set: (x: string | null) => void, opt: string) => set(v === opt ? null : opt);

  return (
    <div className="flex min-h-full flex-col bg-black/5">
      <div className="mt-3 flex flex-1 flex-col rounded-t-[28px] bg-white shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.25)]">
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-gray-200" />
        <div className="flex items-center gap-2 px-5 pt-3">
          <label className="flex flex-1 items-center gap-2.5 rounded-full bg-[#f6f2ee] px-4 py-3 focus-within:ring-2 focus-within:ring-brand/30">
            <SearchIcon size={17} className="text-muted" />
            <input
              autoFocus
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setShowResults(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && setShowResults(true)}
              placeholder="Search for recipes…"
              className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-muted"
            />
          </label>
          <button onClick={() => router.back()} className="grid size-10 place-items-center rounded-full hover:bg-gray-100" aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {showResults ? (
          <div className="animate-page px-5 pb-6 pt-4">
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-bold">{results.length} {results.length === 1 ? "recipe" : "recipes"}</p>
              <button onClick={() => setShowResults(false)} className="text-[13px] font-semibold text-brand">
                Edit filters
              </button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {results.map((r) => (
                <RecipeCard key={r.id} r={r} compact />
              ))}
            </div>
            {results.length === 0 && <p className="py-12 text-center text-[13px] text-muted">Nothing matches — try fewer filters.</p>}
          </div>
        ) : (
          <div className="px-5 pb-4 pt-4">
            {recent.length > 0 && (
              <>
                <div className="flex items-center justify-between">
                  <p className="text-[13.5px] font-semibold">Recent searches</p>
                  <button onClick={() => setRecent([])} className="text-[12px] font-semibold text-brand">
                    Clear
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {recent.map((r) => (
                    <span key={r} className="flex items-center gap-1 rounded-full bg-[#f6f2ee] py-1.5 pl-3 pr-1.5 text-[12.5px]">
                      <button onClick={() => setQ(r)}>{r}</button>
                      <button onClick={() => setRecent(recent.filter((x) => x !== r))} className="grid size-5 place-items-center rounded-full hover:bg-black/5" aria-label={`Remove ${r}`}>
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </>
            )}

            <p className="mt-5 flex items-center gap-1.5 text-[13.5px] font-semibold">
              <TrendingUp size={15} className="text-brand" /> Trending
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {trending.map((t) => (
                <button key={t} onClick={() => setQ(t === "Salmon" || t === "Pasta" ? t : "")} className="rounded-full border border-line px-3 py-1.5 text-[12.5px] hover:border-brand/40">
                  {t}
                </button>
              ))}
            </div>

            <div className="my-5 h-px bg-line" />
            <p className="text-[16px] font-bold">Filters</p>

            {[
              { title: "Meal type", opts: meals, val: meal, set: setMeal },
              { title: "Cuisine", opts: cuisineOpts, val: cuisine, set: setCuisine },
            ].map((g) => (
              <div key={g.title} className="mt-4">
                <p className="text-[12.5px] font-semibold text-muted">{g.title}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {g.opts.map((o) => (
                    <Chip key={o} active={g.val === o} onClick={() => single(g.val, g.set, o)} className="py-1.5">
                      {o}
                    </Chip>
                  ))}
                </div>
              </div>
            ))}

            <div className="mt-4">
              <p className="text-[12.5px] font-semibold text-muted">Diet</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {dietOpts.map((o) => {
                  const on = diet.includes(o);
                  return (
                    <button
                      key={o}
                      onClick={() => setDiet(on ? diet.filter((x) => x !== o) : [...diet, o])}
                      className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition ${on ? "border-[#22a861] bg-[#e8f7ee] text-[#1a8a4f]" : "border-line hover:border-[#22a861]/40"}`}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-[12.5px] font-semibold text-muted">Cook time</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {times.map((t) => (
                  <Chip key={t.label} active={time === t.max} onClick={() => setTime(time === t.max ? null : t.max)} className="py-1.5">
                    {t.label}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-[12.5px] font-semibold text-muted">Difficulty</p>
              <div className="mt-2 flex gap-2">
                {levels.map((l) => (
                  <Chip key={l} active={level === l} onClick={() => single(level, setLevel, l)} className="py-1.5">
                    {l}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-[#fff6f1] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[13.5px] font-semibold">What&apos;s in my fridge? 🧊</p>
                  <p className="text-[11.5px] text-muted">Find recipes with ingredients you have</p>
                </div>
                <button
                  onClick={() => setFridgeOn(!fridgeOn)}
                  className={`relative h-7 w-12 rounded-full transition ${fridgeOn ? "bg-brand" : "bg-gray-300"}`}
                  aria-label="Toggle fridge filter"
                >
                  <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition-all ${fridgeOn ? "left-6" : "left-1"}`} />
                </button>
              </div>
              {fridgeOn && (
                <input
                  value={fridge}
                  onChange={(e) => setFridge(e.target.value)}
                  placeholder="eggs, spinach, cheese"
                  className="animate-page mt-3 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[13px] outline-none focus:border-brand"
                />
              )}
            </div>
          </div>
        )}

        {!showResults && (
          <div className="sticky bottom-0 mt-auto border-t border-line bg-white/90 px-5 pb-5 pt-3 backdrop-blur">
            <PrimaryButton onClick={() => setShowResults(true)}>Show {results.length} {results.length === 1 ? "recipe" : "recipes"}</PrimaryButton>
          </div>
        )}
      </div>
    </div>
  );
}
