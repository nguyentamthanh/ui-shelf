"use client";

import { useMemo, useSyncExternalStore } from "react";
import { defaultPlan, initialMeals, initialTasks, type Meal, type Plan } from "./data";

/** Tiny in-memory store shared across screens (mock — replace with your backend). */
export type Task = { id: number; label: string; xp: number; done: boolean };
type State = { meals: Meal[]; tasks: Task[]; plan: Plan; premium: boolean; streak: number; baseXp: number; reminders: Record<string, boolean>; notifs: Record<string, boolean> };

let state: State = {
  meals: initialMeals,
  tasks: initialTasks,
  plan: defaultPlan,
  premium: false,
  streak: 14,
  baseXp: 1240,
  reminders: { Breakfast: true, Lunch: true, "Protein shake": true, "Evening top-up": false },
  notifs: { "Calorie nudges": true, Streaks: true, "Meal ideas": false },
};
const listeners = new Set<() => void>();

function set(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useStore<T>(select: (s: State) => T): T {
  return useSyncExternalStore(subscribe, () => select(state), () => select(state));
}

const timeNow = () => new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

export const actions = {
  addMeal(m: Omit<Meal, "id" | "time">) {
    set({ meals: [...state.meals, { ...m, id: Date.now(), time: timeNow() }] });
  },
  removeMeal(id: number) {
    set({ meals: state.meals.filter((m) => m.id !== id) });
  },
  toggleTask(id: number) {
    set({ tasks: state.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) });
  },
  setPlan(p: Plan) {
    set({ plan: p });
  },
  setPremium(v: boolean) {
    set({ premium: v });
  },
  setReminder(k: string, v: boolean) {
    set({ reminders: { ...state.reminders, [k]: v } });
  },
  setNotif(k: string, v: boolean) {
    set({ notifs: { ...state.notifs, [k]: v } });
  },
};

/** Derived totals for today (memoised so the selector snapshots stay stable). */
export function useTotals() {
  const meals = useStore((s) => s.meals);
  const tasks = useStore((s) => s.tasks);
  const baseXp = useStore((s) => s.baseXp);
  return useMemo(() => {
    const sum = (k: "kcal" | "protein" | "carbs" | "fat") => meals.reduce((n, m) => n + m[k], 0);
    const xp = baseXp + tasks.filter((t) => t.done).reduce((n, t) => n + t.xp, 0) + meals.length * 10;
    return { kcal: sum("kcal"), protein: sum("protein"), carbs: sum("carbs"), fat: sum("fat"), xp };
  }, [meals, tasks, baseXp]);
}
