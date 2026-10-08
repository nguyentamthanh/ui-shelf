"use client";

import { useSyncExternalStore } from "react";
import { collections, shoppingList, type ShoppingItem } from "./data";

/** Tiny in-memory store shared across screens (mock — replace with your backend). */
type State = { shopping: ShoppingItem[]; saved: string[] };

let state: State = {
  shopping: shoppingList,
  saved: Array.from(new Set(collections.flatMap((c) => c.recipeIds))),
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
  toggleSaved(id: string) {
    set({ saved: state.saved.includes(id) ? state.saved.filter((x) => x !== id) : [...state.saved, id] });
  },
  addShopping(items: Omit<ShoppingItem, "id" | "checked">[]) {
    const existing = new Set(state.shopping.map((s) => s.item.toLowerCase()));
    const fresh = items
      .filter((i) => !existing.has(i.item.toLowerCase()))
      .map((i, n) => ({ ...i, id: Date.now() + n, checked: false }));
    set({ shopping: [...state.shopping, ...fresh] });
    return fresh.length;
  },
  toggleShopping(id: number) {
    set({ shopping: state.shopping.map((s) => (s.id === id ? { ...s, checked: !s.checked } : s)) });
  },
  clearChecked() {
    set({ shopping: state.shopping.filter((s) => !s.checked) });
  },
};
