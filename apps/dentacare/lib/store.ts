"use client";

import { useSyncExternalStore } from "react";
import { initialAppointments, initialThreads, type Appointment, type Thread, type TreatmentKind } from "./data";

/** Tiny in-memory store shared across screens (mock — replace with your backend). */
export type Draft = { dentistId: string; treatment: TreatmentKind; date: string; time: string; mode: "In-Clinic" | "Video"; notes: string; promo: boolean };

type State = {
  appointments: Appointment[];
  threads: Thread[];
  savedDentists: string[];
  savedTreatments: string[];
  draft: Draft;
  lastBooked: number | null;
  tracker: { brush: number; floss: number; rinse: number; water: number };
};

let state: State = {
  appointments: initialAppointments,
  threads: initialThreads,
  savedDentists: ["michael", "amara"],
  savedTreatments: ["whitening"],
  draft: { dentistId: "michael", treatment: "checkup", date: "Tue, Oct 13", time: "9:30 AM", mode: "In-Clinic", notes: "", promo: false },
  lastBooked: null,
  tracker: { brush: 2, floss: 1, rinse: 1, water: 5 },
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

export const actions = {
  setDraft(d: Partial<Draft>) {
    set({ draft: { ...state.draft, ...d } });
  },
  book(price: number) {
    const d = state.draft;
    const id = Date.now();
    set({ appointments: [{ id, dentistId: d.dentistId, treatment: d.treatment, date: d.date, time: d.time, mode: d.mode, status: "Upcoming", price }, ...state.appointments], lastBooked: id });
    return id;
  },
  cancel(id: number) {
    set({ appointments: state.appointments.map((a) => (a.id === id ? { ...a, status: "Cancelled" } : a)) });
  },
  toggleDentist(id: string) {
    set({ savedDentists: state.savedDentists.includes(id) ? state.savedDentists.filter((x) => x !== id) : [...state.savedDentists, id] });
  },
  toggleTreatment(id: string) {
    set({ savedTreatments: state.savedTreatments.includes(id) ? state.savedTreatments.filter((x) => x !== id) : [...state.savedTreatments, id] });
  },
  send(dentistId: string, text: string) {
    const time = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    set({ threads: state.threads.map((t) => (t.dentistId === dentistId ? { ...t, messages: [...t.messages, { id: Date.now(), from: "me", text, time }], last: `You: ${text}`, time: "now" } : t)) });
  },
  receive(dentistId: string, text: string) {
    const time = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    set({ threads: state.threads.map((t) => (t.dentistId === dentistId ? { ...t, messages: [...t.messages, { id: Date.now() + 1, from: "them", text, time }], last: text, time: "now" } : t)) });
  },
  ensureThread(dentistId: string) {
    if (!state.threads.some((t) => t.dentistId === dentistId)) set({ threads: [{ dentistId, unread: 0, last: "Say hello 👋", time: "now", messages: [] }, ...state.threads] });
  },
  markRead(dentistId: string) {
    set({ threads: state.threads.map((t) => (t.dentistId === dentistId ? { ...t, unread: 0 } : t)) });
  },
  track(k: keyof State["tracker"], max: number) {
    set({ tracker: { ...state.tracker, [k]: Math.min(max, state.tracker[k] + 1) } });
  },
  resetTracker() {
    set({ tracker: { brush: 0, floss: 0, rinse: 0, water: 0 } });
  },
};
