"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Flame, Image as ImageIcon, Loader2, Minus, Plus, RotateCcw, X, Zap } from "lucide-react";
import { BottomSheet } from "../components/Overlay";
import Photo from "../components/Photo";
import { Bar } from "../components/bits";
import { PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { scanResults, type Food } from "../lib/data";
import { actions } from "../lib/store";
import { to } from "../lib/routes";

type Phase = "ready" | "analyzing" | "done";

function Corner({ cls }: { cls: string }) {
  return <span className={`absolute size-8 border-white ${cls}`} />;
}

export default function Camera() {
  const router = useRouter();
  const toast = useToast();
  const [phase, setPhase] = useState<Phase>("ready");
  const [idx, setIdx] = useState(0);
  const [portion, setPortion] = useState(1);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  // The viewfinder shows the next dish the "AI" is going to recognise
  const food: Food = scanResults[idx % scanResults.length];

  const scan = () => {
    setPhase("analyzing");
    setPortion(1);
    timer.current = setTimeout(() => setPhase("done"), 1800);
  };
  const retake = () => {
    setIdx((i) => i + 1);
    setPhase("ready");
  };

  const k = (n: number) => Math.round(n * portion);

  return (
    <div className="relative flex min-h-full flex-1 flex-col bg-black">
      <Photo id={food.photo} w={900} className="absolute! inset-0">
        <div className="absolute inset-0 bg-black/35" />
      </Photo>

      <div className="relative flex items-center justify-between px-4 pt-4 md:pt-14">
        <button onClick={() => router.back()} className="grid size-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur-md" aria-label="Close">
          <X size={20} />
        </button>
        <span className="rounded-full bg-black/40 px-3.5 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur-md">AI meal scan</span>
        <button onClick={() => toast("Flash on")} className="grid size-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur-md" aria-label="Flash">
          <Zap size={18} />
        </button>
      </div>

      {/* viewfinder */}
      <div className="relative mx-auto mt-6 aspect-square w-[78%]">
        <Corner cls="left-0 top-0 rounded-tl-2xl border-l-4 border-t-4" />
        <Corner cls="right-0 top-0 rounded-tr-2xl border-r-4 border-t-4" />
        <Corner cls="bottom-0 left-0 rounded-bl-2xl border-b-4 border-l-4" />
        <Corner cls="bottom-0 right-0 rounded-br-2xl border-b-4 border-r-4" />
        {phase === "analyzing" && <span className="scan-line absolute inset-x-2 h-0.5 rounded-full bg-white shadow-[0_0_16px_4px_rgba(255,255,255,0.8)]" />}
      </div>
      <p className="relative mt-4 text-center text-[13.5px] font-medium text-white/90">
        {phase === "analyzing" ? "Analyzing your meal…" : "Center your plate inside the frame"}
      </p>

      <div className="relative mt-auto flex items-center justify-around px-8 pb-10 pt-6">
        <button onClick={() => toast("Choose from your photos")} className="grid size-12 place-items-center rounded-2xl bg-black/40 text-white backdrop-blur-md" aria-label="Gallery">
          <ImageIcon size={20} />
        </button>
        <button
          onClick={scan}
          disabled={phase === "analyzing"}
          className="grid size-[76px] place-items-center rounded-full border-4 border-white bg-white/10 transition active:scale-90 disabled:opacity-70"
          aria-label="Scan food"
        >
          {phase === "analyzing" ? <Loader2 size={30} className="animate-spin text-white" /> : <span className="size-14 rounded-full bg-white" />}
        </button>
        <span className="size-12" />
      </div>

      <BottomSheet open={phase === "done"} onClose={() => setPhase("ready")}>
        <div className="flex items-start gap-3">
          <Photo id={food.photo} w={200} className="size-16 shrink-0 rounded-2xl" />
          <div className="flex-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#ea7a2f]">Analysis complete · 96% confident</p>
            <p className="text-[20px] font-extrabold leading-tight">{food.name}</p>
            <p className="text-[12px] text-muted">{food.note}</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl bg-brand-soft p-4">
          <div>
            <p className="flex items-center gap-1 text-[12px] text-muted">
              <Flame size={13} fill="currentColor" /> Calories
            </p>
            <p className="text-[36px] font-extrabold leading-none">{k(food.kcal)}</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setPortion((p) => Math.max(0.5, p - 0.5))} className="grid size-9 place-items-center rounded-full bg-[#f0f0f0]" aria-label="Smaller portion">
              <Minus size={16} />
            </button>
            <span className="min-w-10 text-center text-[14px] font-bold">{portion}×</span>
            <button onClick={() => setPortion((p) => Math.min(2, p + 0.5))} className="grid size-9 place-items-center rounded-full bg-[#f0f0f0]" aria-label="Larger portion">
              <Plus size={16} />
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {[
            { l: "Protein", v: k(food.protein), max: 80, c: "#111111" },
            { l: "Carbs", v: k(food.carbs), max: 150, c: "#9a9a9a" },
            { l: "Fat", v: k(food.fat), max: 80, c: "#ff9f5a" },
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

        <div className="mt-6 grid grid-cols-[auto_1fr] gap-3">
          <button onClick={retake} className="flex items-center gap-1.5 rounded-full border border-line px-5 text-[14px] font-semibold hover:border-brand/50">
            <RotateCcw size={15} /> Scan another
          </button>
          <PrimaryButton
            className="py-3.5"
            onClick={() => {
              actions.addMeal({ name: food.name, kcal: k(food.kcal), protein: k(food.protein), carbs: k(food.carbs), fat: k(food.fat), photo: food.photo });
              toast(`Logged ${k(food.kcal)} kcal`);
              router.push(to("/home"));
            }}
          >
            Save meal
          </PrimaryButton>
        </div>
      </BottomSheet>
    </div>
  );
}
