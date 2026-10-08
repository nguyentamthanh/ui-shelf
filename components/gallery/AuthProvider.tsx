"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import AuthModals from "./AuthModals";

/**
 * UI-only auth + pricing state for the gallery. There is no backend: "Sign in with Google" and
 * "Upgrade" just flip flags saved in localStorage so the whole flow can be demoed and later wired
 * to a real provider (e.g. Google OAuth + Stripe).
 */
export type User = { name: string; email: string };
export type Plan = "free" | "monthly" | "yearly";
export type ModalKind = "login" | "pricing" | null;

type Ctx = {
  user: User | null;
  plan: Plan;
  isPro: boolean;
  modal: ModalKind;
  openLogin: () => void;
  openPricing: () => void;
  closeModal: () => void;
  signIn: (u: User) => void;
  signOut: () => void;
  upgrade: (p: Exclude<Plan, "free">) => void;
  /** Run `action` now if the user is a signed-in Pro member; otherwise walk them through login → pricing first. */
  gate: (action: () => void) => void;
};

const AuthContext = createContext<Ctx | null>(null);
const KEY = "uishelf-auth";

export function useAuth() {
  const c = useContext(AuthContext);
  if (!c) throw new Error("useAuth must be used inside <AuthProvider>");
  return c;
}

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [plan, setPlan] = useState<Plan>("free");
  const [modal, setModal] = useState<ModalKind>(null);
  const pending = useRef<(() => void) | null>(null);

  // Restore (browser storage may be unavailable — the UI still works without it)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw) as { user: User | null; plan: Plan };
        setUser(s.user);
        setPlan(s.plan);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const persist = (u: User | null, p: Plan) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ user: u, plan: p }));
    } catch {
      /* ignore */
    }
  };

  const closeModal = useCallback(() => {
    pending.current = null;
    setModal(null);
  }, []);

  const signIn = useCallback(
    (u: User) => {
      setUser(u);
      persist(u, plan);
      if (pending.current) {
        if (plan !== "free") {
          const run = pending.current;
          pending.current = null;
          setModal(null);
          run();
        } else setModal("pricing");
      } else setModal(null);
    },
    [plan],
  );

  const signOut = useCallback(() => {
    setUser(null);
    setPlan("free");
    persist(null, "free");
  }, []);

  const upgrade = useCallback(
    (p: Exclude<Plan, "free">) => {
      setPlan(p);
      persist(user, p);
      setModal(null);
      const run = pending.current;
      pending.current = null;
      run?.();
    },
    [user],
  );

  const gate = useCallback(
    (action: () => void) => {
      if (user && plan !== "free") return action();
      pending.current = action;
      setModal(user ? "pricing" : "login");
    },
    [user, plan],
  );

  const value: Ctx = {
    user,
    plan,
    isPro: !!user && plan !== "free",
    modal,
    openLogin: () => setModal("login"),
    openPricing: () => (user ? setModal("pricing") : setModal("login")),
    closeModal,
    signIn,
    signOut,
    upgrade,
    gate,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
      <AuthModals />
    </AuthContext.Provider>
  );
}
