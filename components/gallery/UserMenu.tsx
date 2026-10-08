"use client";

import { useEffect, useRef, useState } from "react";
import { Crown, LogOut } from "lucide-react";
import { GoogleG } from "./AuthModals";
import { useAuth } from "./AuthProvider";

export default function UserMenu() {
  const { user, plan, isPro, openLogin, openPricing, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  if (!user) {
    return (
      <button onClick={openLogin} className="flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-[13px] font-semibold shadow-sm hover:border-zinc-400">
        <GoogleG size={16} /> Sign in
      </button>
    );
  }

  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-full border border-line bg-white py-1 pl-1 pr-3 shadow-sm hover:border-zinc-400" aria-label="Account menu">
        <span className="grid size-8 place-items-center rounded-full bg-zinc-900 text-[11px] font-bold text-white">{initials}</span>
        <span className={`text-[12px] font-bold ${isPro ? "text-orange-600" : "text-muted"}`}>{isPro ? "Pro" : "Free"}</span>
      </button>
      {open && (
        <div className="animate-pop-in absolute right-0 top-12 w-64 rounded-2xl border border-line bg-white p-2 shadow-xl">
          <div className="px-3 py-2">
            <p className="text-[14px] font-semibold">{user.name}</p>
            <p className="truncate text-[12px] text-muted">{user.email}</p>
            <p className="mt-2 text-[11.5px] text-muted">Plan: {plan === "free" ? "Free" : plan === "monthly" ? "Pro · Monthly" : "Pro · Yearly"}</p>
          </div>
          {!isPro && (
            <button
              onClick={() => {
                setOpen(false);
                openPricing();
              }}
              className="flex w-full items-center gap-2 rounded-xl bg-orange-50 px-3 py-2.5 text-[13px] font-semibold text-orange-700 hover:bg-orange-100"
            >
              <Crown size={15} fill="currentColor" /> Upgrade to Pro
            </button>
          )}
          <button
            onClick={() => {
              setOpen(false);
              signOut();
            }}
            className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:bg-zinc-50 hover:text-ink"
          >
            <LogOut size={15} /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}
