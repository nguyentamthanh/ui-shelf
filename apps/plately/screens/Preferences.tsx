"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, ChevronLeft } from "lucide-react";
import Photo from "../components/Photo";
import { Chip } from "../components/ui";
import { cuisines } from "../lib/data";
import { to } from "../lib/routes";

const diets = ["Vegan", "Keto", "Gluten-free", "None"];
const skills = ["Beginner", "Home cook", "Expert"];

export default function Preferences() {
  const router = useRouter();
  const [diet, setDiet] = useState(["Vegan"]);
  const [picked, setPicked] = useState(["Italian", "Asian"]);
  const [skill, setSkill] = useState("Home cook");
  const [allergies, setAllergies] = useState("");

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  return (
    <div className="flex flex-1 flex-col px-6 pb-8">
      <div className="flex h-14 items-center gap-3">
        <button onClick={() => router.back()} className="-ml-2 grid size-10 place-items-center rounded-full hover:bg-black/5" aria-label="Back">
          <ChevronLeft size={24} />
        </button>
        <div className="flex-1">
          <p className="text-[11px] font-semibold text-muted">Step 2 of 4</p>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#f1e9e2]">
            <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ffa63d]" />
          </div>
        </div>
        <button onClick={() => router.push(to("/home"))} className="text-[13px] font-medium text-muted hover:text-ink">
          Skip
        </button>
      </div>

      <h1 className="mt-3 font-serif text-[26px] font-bold leading-tight">Tell us your tastes</h1>
      <p className="mt-1 text-[13.5px] text-muted">We&apos;ll personalize recipes for you</p>

      <h2 className="mt-6 text-[14px] font-semibold">Dietary preference</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {diets.map((d) => {
          const on = diet.includes(d);
          return (
            <button
              key={d}
              onClick={() => (d === "None" ? setDiet(["None"]) : setDiet(on ? diet.filter((x) => x !== d) : [...diet.filter((x) => x !== "None"), d]))}
              className={`flex items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-medium transition ${
                on ? "border-[#22a861] bg-[#22a861] text-white" : "border-line bg-white hover:border-[#22a861]/50"
              }`}
            >
              {on && <Check size={13} strokeWidth={3} />}
              {d}
            </button>
          );
        })}
      </div>

      <h2 className="mt-7 text-[14px] font-semibold">Favorite cuisines</h2>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {cuisines.map((c) => {
          const on = picked.includes(c.name);
          return (
            <button key={c.name} onClick={() => toggle(picked, setPicked, c.name)} className="flex flex-col items-center gap-1.5">
              <span className={`relative w-full rounded-2xl p-0.5 transition ${on ? "ring-2 ring-brand" : ""}`}>
                <Photo id={c.image} w={250} className="aspect-square w-full rounded-[14px]" />
                {on && (
                  <span className="absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-brand text-white">
                    <Check size={11} strokeWidth={3.5} />
                  </span>
                )}
              </span>
              <span className={`text-[12px] font-medium ${on ? "text-brand" : ""}`}>{c.name}</span>
            </button>
          );
        })}
      </div>

      <h2 className="mt-7 text-[14px] font-semibold">Skill level</h2>
      <div className="mt-3 flex gap-2">
        {skills.map((s) => (
          <Chip key={s} active={skill === s} onClick={() => setSkill(s)}>
            {s}
          </Chip>
        ))}
      </div>

      <h2 className="mt-7 text-[14px] font-semibold">Allergies or dislikes</h2>
      <input
        value={allergies}
        onChange={(e) => setAllergies(e.target.value)}
        placeholder="e.g. Peanuts, Shellfish…"
        className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-[14px] outline-none placeholder:text-gray-400 focus:border-brand"
      />

      <div className="mt-auto flex justify-end pt-8">
        <button
          onClick={() => router.push(to("/home"))}
          className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-[#ff6b4a] to-[#ffa63d] text-white shadow-lg shadow-brand/40 transition active:scale-95"
          aria-label="Continue"
        >
          <ArrowRight size={22} />
        </button>
      </div>
    </div>
  );
}
