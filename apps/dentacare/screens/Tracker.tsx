"use client";

import { Droplets, Flame, Plus, Sparkles, Wind } from "lucide-react";
import Header from "../components/Header";
import { Tooth } from "../components/Art3D";
import { Card } from "../components/ui";
import { useToast } from "../components/Toast";
import { actions, useStore } from "../lib/store";

const goals = { brush: 2, floss: 1, rinse: 1, water: 8 } as const;
const items = [
  { k: "brush", label: "Brushing", sub: "twice a day", icon: Sparkles },
  { k: "floss", label: "Flossing", sub: "once a day", icon: Wind },
  { k: "rinse", label: "Mouthwash", sub: "once a day", icon: Droplets },
  { k: "water", label: "Water", sub: "glasses", icon: Droplets },
] as const;
const week = [70, 85, 60, 92, 78, 88, 85];

export default function Tracker() {
  const toast = useToast();
  const t = useStore((s) => s.tracker);
  const done = (Object.keys(goals) as (keyof typeof goals)[]).reduce((n, k) => n + Math.min(1, t[k] / goals[k]), 0);
  const pct = Math.round((done / 4) * 100);
  const r = 62;
  const c = 2 * Math.PI * r;

  return (
    <div className="pb-4">
      <Header title="Oral Health Tracker" subtitle="Today" back={false} />
      <div className="space-y-4 px-5">
        <Card className="flex items-center gap-4 p-5">
          <div className="relative grid size-[150px] shrink-0 place-items-center">
            <svg width="150" height="150" className="-rotate-90" aria-hidden>
              <defs>
                <linearGradient id="dctr" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#24d4df" />
                  <stop offset="1" stopColor="#3ba5ff" />
                </linearGradient>
              </defs>
              <circle cx="75" cy="75" r={r} fill="none" stroke="#dcedf8" strokeWidth="13" />
              <circle cx="75" cy="75" r={r} fill="none" stroke="url(#dctr)" strokeWidth="13" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} className="transition-all duration-700" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Tooth size={34} glow={false} />
              <span className="text-[26px] font-extrabold leading-none text-[#075a92]">{pct}%</span>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted">Today&apos;s score</p>
            <p className="mt-1 text-[15px] font-bold leading-snug">{pct >= 100 ? "Perfect day! Your smile says thanks." : "Keep going — you're close!"}</p>
            <p className="mt-2 flex items-center gap-1.5 rounded-full bg-[#fff1df] px-3 py-1.5 text-[12px] font-bold text-[#d97a14]">
              <Flame size={13} fill="currentColor" /> 7-day streak
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          {items.map(({ k, label, sub, icon: Icon }) => {
            const full = t[k] >= goals[k];
            return (
              <Card key={k} className="p-4">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-[#d6f6ff] to-[#9fdcf7] text-[#075a92]">
                    <Icon size={19} />
                  </span>
                  <button
                    onClick={() => {
                      actions.track(k, goals[k]);
                      if (t[k] + 1 === goals[k]) toast(`${label} goal reached 🎉`);
                    }}
                    disabled={full}
                    className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-[#24d4df] to-[#3ba5ff] text-white shadow-md shadow-[#24d4df]/30 disabled:opacity-40"
                    aria-label={`Log ${label}`}
                  >
                    <Plus size={18} strokeWidth={2.6} />
                  </button>
                </div>
                <p className="mt-3 text-[14px] font-bold">{label}</p>
                <p className="text-[11.5px] text-muted">{sub}</p>
                <p className="mt-1 text-[18px] font-extrabold text-[#075a92]">
                  {t[k]}
                  <span className="text-[12px] font-medium text-muted"> / {goals[k]}</span>
                </p>
              </Card>
            );
          })}
        </div>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-bold">Weekly score</p>
            <button onClick={() => actions.resetTracker()} className="text-[12px] font-semibold text-[#1aa7d9]">
              Reset today
            </button>
          </div>
          <div className="mt-4 flex h-24 items-end justify-between gap-2">
            {week.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                <div className={`w-full rounded-t-lg ${i === 6 ? "bg-gradient-to-t from-[#24d4df] to-[#3ba5ff]" : "bg-[#cfe9f7]"}`} style={{ height: `${i === 6 ? Math.max(pct, 8) : v}%` }} />
                <span className="text-[10.5px] text-muted">{"MTWTFSS"[i]}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
