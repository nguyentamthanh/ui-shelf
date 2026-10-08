"use client";

import { useSyncExternalStore } from "react";
import { initialMatches, type MatchThread, type Message } from "./data";

/** Tiny in-memory store shared across screens (mock — replace with your backend / realtime). */
type State = { matches: MatchThread[]; premium: boolean; liked: string[]; passed: string[] };

let state: State = { matches: initialMatches, premium: false, liked: [], passed: [] };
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

const now = () => new Date().toTimeString().slice(0, 5);

export const actions = {
  like(id: string, mutual: boolean) {
    set({ liked: [...state.liked, id] });
    if (mutual && !state.matches.some((m) => m.personId === id)) {
      set({ matches: [{ personId: id, unread: 0, last: "New match — say hi!", time: "now", messages: [] }, ...state.matches] });
    }
  },
  pass(id: string) {
    set({ passed: [...state.passed, id] });
  },
  resetDeck() {
    set({ liked: [], passed: [] });
  },
  send(personId: string, msg: Omit<Message, "id" | "time" | "from">) {
    const m: Message = { ...msg, id: Date.now(), from: "me", time: now() };
    set({
      matches: state.matches.map((t) =>
        t.personId === personId
          ? { ...t, messages: [...t.messages, m], last: `You: ${msg.text ?? (msg.voice ? "Voice note" : "Photo")}`, time: "now" }
          : t,
      ),
    });
  },
  receive(personId: string, text: string) {
    const m: Message = { id: Date.now(), from: "them", text, time: now() };
    set({ matches: state.matches.map((t) => (t.personId === personId ? { ...t, messages: [...t.messages, m], last: text, time: "now" } : t)) });
  },
  ensureMatch(personId: string) {
    if (!state.matches.some((m) => m.personId === personId)) {
      set({ matches: [{ personId, unread: 0, last: "New match — say hi!", time: "now", messages: [] }, ...state.matches] });
    }
  },
  markRead(personId: string) {
    set({ matches: state.matches.map((t) => (t.personId === personId ? { ...t, unread: 0 } : t)) });
  },
  react(personId: string, msgId: number, reaction: string) {
    set({
      matches: state.matches.map((t) =>
        t.personId === personId ? { ...t, messages: t.messages.map((m) => (m.id === msgId ? { ...m, reaction: m.reaction === reaction ? undefined : reaction } : m)) } : t,
      ),
    });
  },
  setPremium(v: boolean) {
    set({ premium: v });
  },
};
