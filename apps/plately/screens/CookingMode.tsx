"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Pause, Play, Star, Timer, X } from "lucide-react";
import Photo from "../components/Photo";
import { PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { recipeById, type Recipe } from "../lib/data";
import { to } from "../lib/routes";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function CookingMode() {
  const router = useRouter();
  const toast = useToast();
  const [r, setR] = useState<Recipe>(recipeById("garlic-pasta"));
  const [i, setI] = useState(0);
  const [left, setLeft] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) setR(recipeById(id));
  }, []);

  // Live countdown
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setLeft((l) => (l === null ? null : Math.max(0, l - 1))), 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (running && left === 0) {
      setRunning(false);
      toast("⏰ Timer done!");
    }
  }, [running, left, toast]);

  const done = i >= r.steps.length;
  const step = r.steps[Math.min(i, r.steps.length - 1)];
  const go = (n: number) => {
    setI(n);
    setLeft(null);
    setRunning(false);
  };
  const startTimer = (min: number) => {
    setLeft(min * 60);
    setRunning(true);
  };

  return (
    <div className="flex flex-1 flex-col bg-white px-5 pb-8">
      <div className="flex h-14 items-center gap-3">
        <button onClick={() => router.back()} className="-ml-2 grid size-10 place-items-center rounded-full hover:bg-gray-100" aria-label="Close">
          <X size={22} />
        </button>
        <p className="flex-1 truncate text-center text-[13px] font-semibold text-muted">{r.title}</p>
        <span className="size-10" />
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-[#f1e9e2]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ffa63d] transition-all duration-500"
          style={{ width: `${(Math.min(i + 1, r.steps.length) / r.steps.length) * 100}%` }}
        />
      </div>

      {done ? (
        <div className="animate-pop-in flex flex-1 flex-col items-center justify-center text-center">
          <span className="text-[64px]">🎉</span>
          <h1 className="mt-3 font-serif text-[30px] font-bold">Done!</h1>
          <p className="mt-1 text-[14px] text-muted">Enjoy your {r.title.toLowerCase()}.</p>
          <p className="mt-8 text-[14px] font-semibold">Rate this recipe</p>
          <div className="mt-2 flex gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} onClick={() => setRating(n)} aria-label={`${n} stars`}>
                <Star size={32} className={n <= rating ? "fill-amber-400 text-amber-400" : "text-gray-300"} />
              </button>
            ))}
          </div>
          <PrimaryButton
            className="mt-10"
            onClick={() => {
              if (rating) toast(`Thanks for rating ${rating}★`);
              router.push(to("/home"));
            }}
          >
            Back to recipes
          </PrimaryButton>
        </div>
      ) : (
        <div key={i} className="animate-page flex flex-1 flex-col">
          <p className="mt-6 text-[12px] font-semibold uppercase tracking-wider text-brand">
            Step {i + 1} of {r.steps.length}
          </p>
          <p className="mt-1 font-serif text-[64px] font-bold leading-none text-brand/15">{String(i + 1).padStart(2, "0")}</p>
          <p className="mt-2 text-[22px] font-semibold leading-snug">{step.text}</p>
          {step.image && <Photo id={step.image} w={700} className="mt-5 h-[190px] rounded-3xl" />}

          {step.timerMin && (
            <div className="mt-5">
              {left === null ? (
                <div className="flex flex-wrap gap-2">
                  {Array.from(new Set([step.timerMin, 1, 5])).sort((a, b) => a - b).map((m) => (
                    <button
                      key={m}
                      onClick={() => startTimer(m)}
                      className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold ${m === step.timerMin ? "bg-brand text-white shadow-md shadow-brand/30" : "bg-brand-soft text-brand"}`}
                    >
                      <Timer size={14} /> {m} min
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-4 rounded-3xl bg-brand-soft p-4">
                  <span className="font-mono text-[34px] font-bold tabular-nums text-brand">{fmt(left)}</span>
                  <button onClick={() => setRunning(!running)} className="grid size-11 place-items-center rounded-full bg-brand text-white" aria-label={running ? "Pause" : "Resume"}>
                    {running ? <Pause size={18} /> : <Play size={18} />}
                  </button>
                  <button onClick={() => { setLeft(null); setRunning(false); }} className="text-[12.5px] font-semibold text-muted">
                    Reset
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="mt-auto flex gap-3 pt-6">
            <button
              onClick={() => go(Math.max(0, i - 1))}
              disabled={i === 0}
              className="grid size-14 place-items-center rounded-full border border-line disabled:opacity-40"
              aria-label="Previous step"
            >
              <ChevronLeft size={22} />
            </button>
            <PrimaryButton onClick={() => go(i + 1)} className="flex-1">
              {i === r.steps.length - 1 ? "Finish" : "Next step"}
            </PrimaryButton>
          </div>
        </div>
      )}
    </div>
  );
}
