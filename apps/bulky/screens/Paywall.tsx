"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";
import { PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { actions } from "../lib/store";
import { to } from "../lib/routes";

const features = ["AI meal scanning", "Personalized calorie & macro plan", "Progress charts & weekly insights", "Smart reminders that protect your streak", "High-calorie meal & shake ideas"];

const plans = [
  { id: "yearly", name: "Yearly", price: "$39.99 / year", sub: "Just $3.33 / month", badge: "Best Value" },
  { id: "monthly", name: "Monthly", price: "$9.99 / month", sub: "Billed monthly", badge: "" },
] as const;

export default function Paywall() {
  const router = useRouter();
  const toast = useToast();
  const [plan, setPlan] = useState<(typeof plans)[number]["id"]>("yearly");
  const chosen = plans.find((p) => p.id === plan)!;

  return (
    <div className="flex min-h-full flex-col px-6 pb-8">
      <div className="flex h-14 items-center justify-end">
        <button onClick={() => router.push(to("/home"))} className="-mr-2 grid size-10 place-items-center rounded-full text-muted hover:bg-black/5" aria-label="Close">
          <X size={20} />
        </button>
      </div>

      <h1 className="text-[30px] font-extrabold leading-tight tracking-tight">Start your 3-day free trial</h1>
      <p className="mt-1 text-[14px] text-muted">Unlock everything. Cancel anytime.</p>

      <ul className="mt-6 space-y-3.5">
        {features.map((text) => (
          <li key={text} className="flex items-center gap-3 text-[14.5px]">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#111] text-white">
              <Check size={12} strokeWidth={3.5} />
            </span>
            {text}
          </li>
        ))}
      </ul>

      <div className="mt-7 space-y-3">
        {plans.map((p) => {
          const on = plan === p.id;
          return (
            <button key={p.id} onClick={() => setPlan(p.id)} className={`relative flex w-full items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${on ? "border-[#111] bg-white shadow-lg shadow-black/5" : "border-line bg-white"}`}>
              <span className={`grid size-5 place-items-center rounded-full border-2 ${on ? "border-[#111] bg-[#111] text-white" : "border-[#cfcfcf]"}`}>{on && <Check size={11} strokeWidth={3.5} />}</span>
              <span className="flex-1">
                <span className="block text-[15px] font-bold">{p.name}</span>
                <span className="block text-[12px] text-muted">{p.sub}</span>
              </span>
              <span className="text-[14.5px] font-extrabold">{p.price}</span>
              {p.badge && <span className="absolute -top-2.5 right-4 rounded-full bg-[#ff9f5a] px-2.5 py-0.5 text-[10.5px] font-bold text-white">{p.badge}</span>}
            </button>
          );
        })}
      </div>

      <div className="mt-auto pt-6">
        <PrimaryButton
          onClick={() => {
            actions.setPremium(true);
            toast("Free trial started 🎉");
            router.push(to("/home"));
          }}
        >
          Start 3-Day Free Trial
        </PrimaryButton>
        <p className="mt-3 text-center text-[11.5px] text-muted">Then {chosen.price}. Cancel anytime in Settings.</p>
        <div className="mt-3 flex justify-center gap-5 text-[12px] text-muted">
          <button onClick={() => router.push(to("/home"))} className="font-semibold hover:text-ink">
            Maybe later
          </button>
          <button onClick={() => toast("No purchases to restore")} className="hover:text-ink">
            Restore
          </button>
          <button onClick={() => toast("Terms of Service")} className="hover:text-ink">
            Terms
          </button>
        </div>
      </div>
    </div>
  );
}
