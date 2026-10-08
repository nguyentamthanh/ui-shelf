"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, ChevronRight, Crown, Flame, LogOut, Minus, Plus, Settings, Smartphone, Target, Weight } from "lucide-react";
import { BottomSheet } from "../components/Overlay";
import { Toggle } from "../components/bits";
import { PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { actions, useStore } from "../lib/store";
import { to } from "../lib/routes";

type Goal = "kcal" | "protein" | "goal";

export default function Profile() {
  const toast = useToast();
  const plan = useStore((s) => s.plan);
  const premium = useStore((s) => s.premium);
  const reminders = useStore((s) => s.reminders);
  const notifs = useStore((s) => s.notifs);
  const [edit, setEdit] = useState<Goal | null>(null);
  const [val, setVal] = useState(0);

  const goals: { key: Goal; icon: typeof Flame; label: string; value: string; step: number; unit: string }[] = [
    { key: "kcal", icon: Flame, label: "Daily calories", value: `${plan.kcal.toLocaleString()} kcal`, step: 50, unit: "kcal" },
    { key: "protein", icon: Target, label: "Daily protein", value: `${plan.protein} g`, step: 5, unit: "g" },
    { key: "goal", icon: Weight, label: "Goal weight", value: `${plan.goal} kg`, step: 1, unit: "kg" },
  ];
  const current = goals.find((g) => g.key === edit);

  const open = (g: (typeof goals)[number]) => {
    setVal(g.key === "kcal" ? plan.kcal : g.key === "protein" ? plan.protein : plan.goal);
    setEdit(g.key);
  };

  return (
    <div className="px-5 pb-8">
      <div className="flex flex-col items-center pt-5 text-center">
        <span className="grid size-24 place-items-center rounded-full bg-[#111] text-[38px] font-extrabold text-white shadow-lg shadow-brand/30">A</span>
        <h1 className="mt-3 text-[24px] font-extrabold tracking-tight">Alex</h1>
        <p className="text-[13px] text-muted">alex@email.com</p>
      </div>

      {/* subscription */}
      <div className="mt-5 rounded-3xl border border-line bg-gradient-to-br from-[#f4f4f4] to-[#f4f4f4] p-4">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-[#111] text-white">
            <Crown size={20} fill="currentColor" />
          </span>
          <div className="flex-1">
            <p className="text-[15px] font-bold">{premium ? "Bulky Premium" : "Free plan"}</p>
            <p className="text-[12px] text-muted">{premium ? "Free trial · 3 days left" : "Unlock AI scans & insights"}</p>
          </div>
          {!premium && (
            <Link href={to("/paywall")} className="rounded-full bg-white px-4 py-2 text-[12.5px] font-bold text-[#0e0e12]">
              Upgrade
            </Link>
          )}
        </div>
        {premium && (
          <button onClick={() => actions.setPremium(false)} className="mt-3 text-[12px] font-semibold text-muted underline">
            Cancel trial
          </button>
        )}
      </div>

      {/* goals */}
      <p className="mt-6 text-[12px] font-semibold uppercase tracking-wider text-muted">Goals</p>
      <div className="mt-2 divide-y divide-line rounded-3xl border border-line bg-white px-4">
        {goals.map((g) => (
          <button key={g.key} onClick={() => open(g)} className="flex w-full items-center gap-3 py-3.5 text-left">
            <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
              <g.icon size={17} />
            </span>
            <span className="flex-1 text-[14px] font-medium">{g.label}</span>
            <span className="text-[13px] font-semibold text-muted">{g.value}</span>
            <ChevronRight size={17} className="text-muted" />
          </button>
        ))}
      </div>

      {/* reminders */}
      <p className="mt-6 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-muted">
        <Bell size={13} /> Reminders
      </p>
      <div className="mt-2 divide-y divide-line rounded-3xl border border-line bg-white px-4">
        {Object.entries(reminders).map(([k, on]) => (
          <div key={k} className="flex items-center gap-3 py-3.5">
            <span className="flex-1 text-[14px] font-medium">{k}</span>
            <Toggle on={on} onChange={(v) => actions.setReminder(k, v)} label={k} />
          </div>
        ))}
      </div>

      {/* notifications */}
      <p className="mt-6 text-[12px] font-semibold uppercase tracking-wider text-muted">Notification preferences</p>
      <div className="mt-2 divide-y divide-line rounded-3xl border border-line bg-white px-4">
        {Object.entries(notifs).map(([k, on]) => (
          <div key={k} className="flex items-center gap-3 py-3.5">
            <span className="flex-1 text-[14px] font-medium">{k}</span>
            <Toggle on={on} onChange={(v) => actions.setNotif(k, v)} label={k} />
          </div>
        ))}
        <Link href={to("/notifications")} className="flex items-center gap-3 py-3.5">
          <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
            <Smartphone size={17} />
          </span>
          <span className="flex-1 text-[14px] font-medium">Preview notifications</span>
          <ChevronRight size={17} className="text-muted" />
        </Link>
      </div>

      <div className="mt-6 divide-y divide-line rounded-3xl border border-line bg-white px-4">
        <button onClick={() => toast("Settings coming soon")} className="flex w-full items-center gap-3 py-3.5 text-left">
          <span className="grid size-9 place-items-center rounded-xl bg-[#f0f0f0]">
            <Settings size={17} />
          </span>
          <span className="flex-1 text-[14px] font-medium">Settings</span>
          <ChevronRight size={17} className="text-muted" />
        </button>
      </div>

      <Link href={to("/welcome")} className="mt-4 flex items-center gap-3 rounded-3xl border border-line bg-white px-4 py-3.5 text-[14px] font-semibold text-[#ff6b6b] hover:bg-red-50">
        <span className="grid size-9 place-items-center rounded-xl bg-red-50">
          <LogOut size={17} />
        </span>
        Log out
      </Link>

      <BottomSheet open={!!edit} onClose={() => setEdit(null)}>
        {current && (
          <>
            <h3 className="text-[18px] font-bold">{current.label}</h3>
            <div className="mt-6 flex items-center justify-center gap-6">
              <button onClick={() => setVal((v) => v - current.step)} className="grid size-12 place-items-center rounded-full border border-line bg-white" aria-label="Decrease">
                <Minus size={18} />
              </button>
              <p className="min-w-[150px] text-center text-[44px] font-extrabold leading-none">
                {val.toLocaleString()}
                <span className="ml-1 text-[15px] font-semibold text-muted">{current.unit}</span>
              </p>
              <button onClick={() => setVal((v) => v + current.step)} className="grid size-12 place-items-center rounded-full border border-line bg-white" aria-label="Increase">
                <Plus size={18} />
              </button>
            </div>
            <PrimaryButton
              className="mt-8"
              onClick={() => {
                actions.setPlan({ ...plan, [current.key]: val });
                setEdit(null);
                toast("Goal updated");
              }}
            >
              Save
            </PrimaryButton>
          </>
        )}
      </BottomSheet>
    </div>
  );
}
