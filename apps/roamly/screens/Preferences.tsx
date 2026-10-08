"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Camera,
  Check,
  ChevronLeft,
  Gauge,
  Landmark,
  Mountain,
  Music,
  Palmtree,
  ShoppingBag,
  Snail,
  Tent,
  Utensils,
  Waves,
  Wine,
  Zap,
} from "lucide-react";
import Photo from "../components/Photo";
import { Chip, PrimaryButton } from "../components/ui";
import { P, tripStyles } from "../lib/data";
import { to } from "../lib/routes";

const favorites = [
  { name: "Bali", image: P.baliTemple },
  { name: "Paris", image: P.paris },
  { name: "Iceland", image: P.icelandCanyon },
  { name: "Japan", image: P.kyoto },
  { name: "Greece", image: P.santorini },
  { name: "Italy", image: P.cinqueTerre },
];

const paces = [
  { id: "Relaxed", icon: Snail },
  { id: "Balanced", icon: Gauge },
  { id: "Fast-paced", icon: Zap },
];

const interests = [
  { name: "Beaches", icon: Waves },
  { name: "Hiking", icon: Mountain },
  { name: "Food tours", icon: Utensils },
  { name: "Museums", icon: Landmark },
  { name: "Nightlife", icon: Music },
  { name: "Photography", icon: Camera },
  { name: "Shopping", icon: ShoppingBag },
  { name: "Wine", icon: Wine },
  { name: "Camping", icon: Tent },
  { name: "Islands", icon: Palmtree },
];

const STEPS = 2;

export default function Preferences() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [styles, setStyles] = useState(["Adventure", "Nature"]);
  const [favs, setFavs] = useState(["Bali", "Japan"]);
  const [budget, setBudget] = useState(2500);
  const [pace, setPace] = useState("Balanced");
  const [picked, setPicked] = useState(["Beaches", "Food tours", "Photography"]);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  return (
    <div className="flex flex-1 flex-col px-6 pb-8">
      <div className="flex h-14 items-center gap-3">
        <button
          onClick={() => (step > 1 ? setStep(step - 1) : router.back())}
          className="-ml-2 grid size-10 place-items-center rounded-full hover:bg-gray-100"
          aria-label="Back"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex-1">
          <p className="text-[11px] font-semibold text-muted">
            Step {step} of {STEPS}
          </p>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full rounded-full bg-brand transition-all duration-500" style={{ width: `${(step / STEPS) * 100}%` }} />
          </div>
        </div>
        <button onClick={() => router.push(to("/home"))} className="text-[13px] font-medium text-muted hover:text-ink">
          Skip
        </button>
      </div>

      {step === 1 ? (
        <div key="s1" className="animate-page">
          <h1 className="mt-4 text-[26px] font-bold tracking-tight">Tell us your travel style</h1>
          <p className="mt-1 text-[13.5px] text-muted">We&apos;ll personalize every trip for you</p>

          <h2 className="mt-6 text-[14px] font-semibold">I love to travel for</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {tripStyles.map((s) => (
              <Chip key={s} active={styles.includes(s)} onClick={() => toggle(styles, setStyles, s)}>
                {styles.includes(s) && <Check size={13} strokeWidth={3} />}
                {s}
              </Chip>
            ))}
          </div>

          <h2 className="mt-7 text-[14px] font-semibold">Favorite destinations</h2>
          <div className="no-scrollbar -mx-6 mt-3 flex gap-3 overflow-x-auto px-6">
            {favorites.map((f) => {
              const on = favs.includes(f.name);
              return (
                <button key={f.name} onClick={() => toggle(favs, setFavs, f.name)} className="flex shrink-0 flex-col items-center gap-1.5">
                  <span className={`relative rounded-2xl p-0.5 transition ${on ? "ring-2 ring-brand" : ""}`}>
                    <Photo id={f.image} w={200} className="size-[66px] rounded-[14px]" />
                    {on && (
                      <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full border-2 border-white bg-brand text-white">
                        <Check size={11} strokeWidth={3.5} />
                      </span>
                    )}
                  </span>
                  <span className="text-[12px] font-medium">{f.name}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex items-end justify-between">
            <h2 className="text-[14px] font-semibold">
              Budget range <span className="font-normal text-muted">(per person)</span>
            </h2>
            <span className="text-[15px] font-bold text-brand">${budget.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={500}
            max={5000}
            step={100}
            value={budget}
            onChange={(e) => setBudget(+e.target.value)}
            className="mt-3 w-full accent-[var(--brand)]"
          />
          <div className="flex justify-between text-[11px] text-muted">
            <span>$500</span>
            <span>$5,000+</span>
          </div>

          <h2 className="mt-7 text-[14px] font-semibold">Travel pace</h2>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {paces.map(({ id, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setPace(id)}
                className={`flex flex-col items-center gap-1.5 rounded-2xl border py-3 text-[12.5px] font-medium transition ${
                  pace === id ? "border-brand bg-brand-soft text-brand" : "border-line bg-white hover:border-brand/40"
                }`}
              >
                <Icon size={19} />
                {id}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div key="s2" className="animate-page">
          <h1 className="mt-4 text-[26px] font-bold tracking-tight">What are you into?</h1>
          <p className="mt-1 text-[13.5px] text-muted">Pick a few interests — you can change them later</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {interests.map(({ name, icon: Icon }) => {
              const on = picked.includes(name);
              return (
                <button
                  key={name}
                  onClick={() => toggle(picked, setPicked, name)}
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left text-[13.5px] font-semibold transition ${
                    on ? "border-brand bg-brand-soft text-brand" : "border-line bg-white hover:border-brand/40"
                  }`}
                >
                  <span className={`grid size-9 place-items-center rounded-xl ${on ? "bg-brand text-white" : "bg-gray-100 text-ink"}`}>
                    <Icon size={18} />
                  </span>
                  {name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-auto pt-8">
        <PrimaryButton onClick={() => (step < STEPS ? setStep(step + 1) : router.push(to("/home")))}>
          {step < STEPS ? "Next" : "Start exploring"}
        </PrimaryButton>
      </div>
    </div>
  );
}
