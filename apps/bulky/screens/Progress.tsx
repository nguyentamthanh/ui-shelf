"use client";

import { useMemo, useState } from "react";
import { Camera, Flame, TrendingUp } from "lucide-react";
import { LineChart } from "../components/bits";
import Photo from "../components/Photo";
import { Chip, SectionTitle } from "../components/ui";
import { useToast } from "../components/Toast";
import { P, weekCalories, weightHistory } from "../lib/data";
import { useStore } from "../lib/store";

const ranges = ["7d", "30d", "90d"] as const;
const labels: Record<(typeof ranges)[number], string[]> = {
  "7d": ["Mon", "Wed", "Fri", "Sun"],
  "30d": ["Wk 1", "Wk 2", "Wk 3", "Wk 4"],
  "90d": ["Jul", "Aug", "Sep", "Oct"],
};

// October 2026 starts on a Thursday
const DAYS_IN_MONTH = 31;
const START_OFFSET = 4;
const TODAY = 5;

export default function Progress() {
  const toast = useToast();
  const plan = useStore((s) => s.plan);
  const [range, setRange] = useState<(typeof ranges)[number]>("30d");
  const data = weightHistory[range] as unknown as number[];
  const change = +(data[data.length - 1] - data[0]).toFixed(1);

  const maxK = Math.max(...weekCalories.map((d) => d.v), plan.kcal);
  const onTarget = weekCalories.filter((d) => d.v >= plan.kcal * 0.9).length;
  const avg = Math.round(weekCalories.reduce((n, d) => n + d.v, 0) / weekCalories.length);

  // days with a logged streak (days 1..5 of the month, consistent run)
  const done = useMemo(() => new Set([1, 2, 3, 4, 5]), []);

  return (
    <div className="px-5 pb-6">
      <h1 className="pt-3 text-[28px] font-extrabold tracking-tight">Progress</h1>

      {/* weight */}
      <div className="mt-4 rounded-3xl border border-line bg-white p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted">Weight</p>
            <p className="text-[34px] font-extrabold leading-tight">
              {data[data.length - 1]} <span className="text-[15px] font-semibold text-muted">kg</span>
            </p>
            <p className={`flex items-center gap-1 text-[12.5px] font-semibold ${change >= 0 ? "text-[#ea7a2f]" : "text-[#ff6b6b]"}`}>
              <TrendingUp size={14} /> {change >= 0 ? "+" : ""}
              {change} kg · goal {plan.goal} kg
            </p>
          </div>
          <div className="flex gap-1 rounded-full bg-white p-1">
            {ranges.map((r) => (
              <button key={r} onClick={() => setRange(r)} className={`rounded-full px-3 py-1 text-[12px] font-semibold transition ${range === r ? "bg-brand text-white" : "text-muted"}`}>
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3">
          <LineChart data={data} goal={Math.min(plan.goal, Math.max(...data) + 3)} labels={labels[range]} />
        </div>
      </div>

      {/* streak calendar */}
      <div className="mt-4 rounded-3xl border border-line bg-white p-5">
        <div className="flex items-center justify-between">
          <p className="text-[16px] font-bold">October</p>
          <span className="flex items-center gap-1 rounded-full bg-[#ff9f0a]/15 px-3 py-1 text-[12px] font-bold text-[#ff9f0a]">
            <Flame size={12} fill="currentColor" /> 14-day streak
          </span>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-y-2 text-center text-[11px] text-muted">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
          {Array.from({ length: START_OFFSET - 1 }, (_, i) => (
            <span key={`b${i}`} />
          ))}
          {Array.from({ length: DAYS_IN_MONTH }, (_, i) => {
            const d = i + 1;
            const isDone = done.has(d);
            const isToday = d === TODAY;
            return (
              <span key={d} className="flex justify-center">
                <span
                  className={`grid size-8 place-items-center rounded-full text-[12px] font-semibold ${
                    isDone ? "bg-[#111] text-white" : d > TODAY ? "text-[#c4c4c4]" : "text-ink"
                  } ${isToday ? "ring-2 ring-white/70 ring-offset-2 ring-offset-white" : ""}`}
                >
                  {d}
                </span>
              </span>
            );
          })}
        </div>
      </div>

      {/* calorie consistency */}
      <div className="mt-4 rounded-3xl border border-line bg-white p-5">
        <p className="text-[16px] font-bold">Calorie consistency</p>
        <p className="text-[12px] text-muted">
          {onTarget} of 7 days near your {plan.kcal.toLocaleString()} kcal target
        </p>
        <div className="relative mt-5 flex h-[130px] items-end justify-between gap-2">
          <span className="absolute inset-x-0 border-t border-dashed border-[#ff9f5a]" style={{ bottom: `${(plan.kcal / maxK) * 100}%` }} />
          {weekCalories.map((d) => (
            <div key={d.d} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <div
                className={`w-full rounded-t-lg ${d.v >= plan.kcal * 0.9 ? "bg-[#111]" : "bg-[#e3e3e3]"}`}
                style={{ height: `${(d.v / maxK) * 100}%` }}
                title={`${d.v} kcal`}
              />
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex justify-between gap-2">
          {weekCalories.map((d) => (
            <span key={d.d} className="flex-1 text-center text-[10.5px] text-muted">
              {d.d}
            </span>
          ))}
        </div>
      </div>

      {/* weekly summary */}
      <div className="mt-6">
        <SectionTitle title="Weekly summary" />
        <div className="mt-3 grid grid-cols-2 gap-3">
          {[
            { l: "Avg calories", v: avg.toLocaleString(), s: "kcal / day" },
            { l: "Avg protein", v: "128", s: "g / day" },
            { l: "Days on target", v: `${onTarget}/7`, s: "this week" },
            { l: "Weight change", v: "+0.6", s: "kg this week" },
          ].map((c) => (
            <div key={c.l} className="rounded-2xl border border-line bg-white p-4">
              <p className="text-[11.5px] text-muted">{c.l}</p>
              <p className="mt-1 text-[26px] font-extrabold leading-none">{c.v}</p>
              <p className="mt-1 text-[11px] text-muted">{c.s}</p>
            </div>
          ))}
        </div>
      </div>

      {/* transformation */}
      <div className="mt-6">
        <SectionTitle title="Transformation" />
        <div className="mt-3 grid grid-cols-2 gap-3">
          {[
            { l: "Day 1", kg: "56.8 kg", id: P.before },
            { l: "Today", kg: "61.4 kg", id: P.after },
          ].map((c) => (
            <div key={c.l} className="rounded-2xl border border-line bg-white p-2">
              <Photo id={c.id} w={300} className="aspect-[3/4] rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <p className="absolute bottom-2 left-2.5 text-[12px] font-bold text-white">
                  {c.l} · {c.kg}
                </p>
              </Photo>
            </div>
          ))}
        </div>
        <button onClick={() => toast("Add a progress photo")} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-brand/50 py-3.5 text-[14px] font-semibold text-brand hover:bg-brand-soft">
          <Camera size={17} /> Add progress photo
        </button>
        <div className="mt-3 flex gap-2">
          <Chip active>Front</Chip>
          <Chip>Side</Chip>
          <Chip>Back</Chip>
        </div>
      </div>
    </div>
  );
}
