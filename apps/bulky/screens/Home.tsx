"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Camera, Check, Flame, Scale, Sparkles, Target, Trophy } from "lucide-react";
import { Bar, ProgressRing } from "../components/bits";
import Photo from "../components/Photo";
import { SectionTitle } from "../components/ui";
import { useToast } from "../components/Toast";
import { actions, useStore, useTotals } from "../lib/store";
import { to } from "../lib/routes";

export default function Home() {
  const toast = useToast();
  const router = useRouter();
  const plan = useStore((s) => s.plan);
  const meals = useStore((s) => s.meals);
  const tasks = useStore((s) => s.tasks);
  const streak = useStore((s) => s.streak);
  const t = useTotals();

  const left = Math.max(0, plan.kcal - t.kcal);
  const level = Math.floor(t.xp / 500) + 1;
  const levelXp = t.xp % 500;
  const done = tasks.filter((x) => x.done).length;

  const message =
    left === 0
      ? "Target hit! Great work — that's how you grow 💪"
      : left > 600
        ? `You still need ${left.toLocaleString()} calories — a mass shake gets you ~800 🥤`
        : `Almost there — ${left} kcal to go. One more snack does it.`;

  return (
    <div className="px-5 pb-6">
      <div className="flex items-center gap-3 pt-2">
        <div className="flex-1">
          <p className="text-[13px] text-muted">Good morning, Alex</p>
          <p className="text-[24px] font-extrabold tracking-tight">Let&apos;s eat big today</p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-[#ff9f0a]/15 px-3 py-1.5 text-[13px] font-bold text-[#ff9f0a]">
          <Flame size={14} fill="currentColor" /> {streak}
        </span>
        <Link href={to("/notifications")} className="relative grid size-10 place-items-center rounded-full border border-line bg-white" aria-label="Notifications">
          <Bell size={18} />
          <span className="absolute right-2.5 top-2 size-2 rounded-full bg-[#ff9f5a] ring-2 ring-white" />
        </Link>
      </div>

      {/* calorie card */}
      <div className="mt-5 rounded-[28px] border border-line bg-gradient-to-b from-white to-white p-5 shadow-xl shadow-black/5">
        <div className="flex items-center gap-4">
          <ProgressRing value={t.kcal} max={plan.kcal} size={160} stroke={14}>
            <span className="text-[32px] font-extrabold leading-none">{t.kcal.toLocaleString()}</span>
            <span className="mt-1 text-[11px] text-muted">of {plan.kcal.toLocaleString()} kcal</span>
          </ProgressRing>
          <div className="flex-1 space-y-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Remaining</p>
              <p className="text-[24px] font-extrabold leading-tight text-[#ea7a2f]">{left.toLocaleString()}</p>
              <p className="text-[11px] text-muted">kcal left today</p>
            </div>
            <div>
              <div className="flex justify-between text-[11.5px]">
                <span className="font-semibold">Protein</span>
                <span className="text-muted">
                  {t.protein} / {plan.protein} g
                </span>
              </div>
              <Bar value={t.protein} max={plan.protein} color="#111" className="mt-1.5" />
            </div>
          </div>
        </div>
      </div>

      {/* AI scan */}
      <Link href={to("/camera")} className="mt-4 flex items-center gap-4 rounded-3xl bg-[#111] p-4 shadow-lg shadow-brand/30 transition active:scale-[0.99]">
        <span className="grid size-12 place-items-center rounded-2xl bg-white/20 text-white backdrop-blur">
          <Camera size={24} />
        </span>
        <div className="flex-1 text-white">
          <p className="text-[16px] font-bold">Scan Meal with AI</p>
          <p className="text-[12.5px] text-white/85">Snap your plate, get calories & macros</p>
        </div>
        <Sparkles size={20} className="text-white" />
      </Link>

      <p className="mt-4 rounded-2xl border border-brand/20 bg-brand-soft p-3.5 text-[13.5px] leading-snug text-ink">{message}</p>

      {/* stats */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl border border-line bg-white p-3.5">
          <Scale size={16} className="text-brand" />
          <p className="mt-2 text-[20px] font-extrabold">61.4</p>
          <p className="text-[11px] text-muted">kg now</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-3.5">
          <Target size={16} className="text-[#ea7a2f]" />
          <p className="mt-2 text-[20px] font-extrabold">{plan.goal}</p>
          <p className="text-[11px] text-muted">kg goal</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-3.5">
          <Trophy size={16} className="text-[#ff9f0a]" />
          <p className="mt-2 text-[20px] font-extrabold">Lv {level}</p>
          <p className="text-[11px] text-muted">{t.xp} XP</p>
        </div>
      </div>
      <div className="mt-2.5 flex items-center gap-3 px-1">
        <span className="text-[11px] font-semibold text-muted">Lv {level}</span>
        <Bar value={levelXp} max={500} color="#111" className="flex-1" />
        <span className="text-[11px] text-muted">{500 - levelXp} XP to Lv {level + 1}</span>
      </div>

      {/* meals */}
      <div className="mt-6">
        <SectionTitle title="Today's meals" action="Add food" onAction={() => router.push(to("/foods"))} />
        <div className="mt-3 space-y-2.5">
          {meals.map((m) => (
            <div key={m.id} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-2.5">
              <Photo id={m.photo} w={150} className="size-14 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-semibold">{m.name}</p>
                <p className="text-[12px] text-muted">
                  {m.time} · {m.protein} g protein
                </p>
              </div>
              <p className="text-[14px] font-bold">{m.kcal}</p>
              <span className="-ml-1 text-[11px] text-muted">kcal</span>
            </div>
          ))}
          {meals.length === 0 && <p className="rounded-2xl border border-dashed border-line py-6 text-center text-[13px] text-muted">No meals logged yet — scan one!</p>}
        </div>
      </div>

      {/* tasks */}
      <div className="mt-6">
        <SectionTitle title="Daily tasks" />
        <p className="mt-0.5 text-[12px] text-muted">
          {done} of {tasks.length} done
        </p>
        <div className="mt-3 space-y-2">
          {tasks.map((task) => (
            <button
              key={task.id}
              onClick={() => {
                actions.toggleTask(task.id);
                if (!task.done) toast(`+${task.xp} XP`);
              }}
              className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition ${task.done ? "border-transparent bg-[#f6f6f6]" : "border-line bg-white"}`}
            >
              <span className={`grid size-6 place-items-center rounded-full border-2 transition ${task.done ? "border-transparent bg-[#111] text-white" : "border-[#cfcfcf]"}`}>
                {task.done && <Check size={13} strokeWidth={3.5} />}
              </span>
              <span className={`flex-1 text-[14px] ${task.done ? "text-muted line-through" : "font-medium"}`}>{task.label}</span>
              <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-bold text-brand">+{task.xp} XP</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
