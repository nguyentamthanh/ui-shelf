"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Crown, Eye, Filter, Heart, Infinity as InfinityIcon, Rocket, X } from "lucide-react";
import { useToast } from "../components/Toast";
import { actions, useStore } from "../lib/store";
import { to } from "../lib/routes";

const features = [
  { icon: Heart, title: "See who likes you", text: "Match instantly with people who already like you" },
  { icon: InfinityIcon, title: "Unlimited likes", text: "Never run out of swipes" },
  { icon: Filter, title: "Advanced filters", text: "Filter by lifestyle, goals and more" },
  { icon: Eye, title: "Read receipts", text: "Know when your message was seen" },
  { icon: Rocket, title: "Weekly boost", text: "Be shown to more people nearby" },
];

const plans = [
  { id: "monthly", name: "Monthly", price: "$19.99", per: "/month", note: "" },
  { id: "yearly", name: "Yearly", price: "$99.99", per: "/year", note: "Save 58%" },
] as const;

export default function Premium() {
  const router = useRouter();
  const toast = useToast();
  const premium = useStore((s) => s.premium);
  const [plan, setPlan] = useState<(typeof plans)[number]["id"]>("yearly");

  return (
    <div className="flex min-h-full flex-col bg-[#fbf7f4]">
      <div className="relative overflow-hidden bg-gradient-to-br from-[#ff5f7e] via-[#d96bc4] to-[#8e7cff] px-6 pb-14 pt-6 text-white md:pt-14">
        <div className="absolute -right-10 -top-10 size-44 rounded-full bg-white/15" />
        <div className="absolute -bottom-16 -left-10 size-44 rounded-full bg-white/10" />
        <button onClick={() => router.back()} className="relative grid size-10 place-items-center rounded-full bg-white/20 backdrop-blur" aria-label="Close">
          <X size={20} />
        </button>
        <div className="relative mt-6 flex flex-col items-center text-center">
          <span className="grid size-16 place-items-center rounded-3xl bg-white/25 backdrop-blur">
            <Crown size={32} fill="currentColor" />
          </span>
          <h1 className="mt-4 font-serif text-[32px] font-semibold leading-tight">Luma Premium</h1>
          <p className="mt-1 text-[14px] text-white/85">Find your person faster</p>
        </div>
      </div>

      <div className="relative -mt-8 space-y-4 rounded-t-[28px] bg-[#fbf7f4] px-5 pb-8 pt-6">
        <div className="space-y-2.5">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-sm">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#fff0f3] to-[#f1eeff] text-brand">
                <Icon size={20} />
              </span>
              <div>
                <p className="text-[14px] font-bold">{title}</p>
                <p className="text-[12px] text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          {plans.map((p) => {
            const on = plan === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setPlan(p.id)}
                className={`relative rounded-3xl border-2 p-4 text-left transition ${on ? "border-brand bg-white shadow-lg shadow-brand/15" : "border-line bg-white"}`}
              >
                {p.note && <span className="absolute -top-3 right-3 rounded-full bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff] px-2.5 py-0.5 text-[10.5px] font-bold text-white">{p.note}</span>}
                <span className={`grid size-5 place-items-center rounded-full border-2 ${on ? "border-brand bg-brand text-white" : "border-gray-300"}`}>
                  {on && <Check size={11} strokeWidth={3.5} />}
                </span>
                <p className="mt-2 text-[13px] font-semibold text-muted">{p.name}</p>
                <p className="text-[22px] font-extrabold leading-tight">{p.price}</p>
                <p className="text-[11.5px] text-muted">{p.per}</p>
              </button>
            );
          })}
        </div>

        {premium ? (
          <div className="rounded-3xl bg-[#e8f7ee] p-4 text-center">
            <p className="font-bold text-[#1a8a4f]">You&apos;re a Premium member 💎</p>
            <button onClick={() => actions.setPremium(false)} className="mt-1 text-[12px] font-semibold text-muted underline">
              Cancel subscription
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              actions.setPremium(true);
              toast("Welcome to Luma Premium 💎");
              router.push(to("/likes"));
            }}
            className="w-full rounded-full bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff] py-4 text-[16px] font-semibold text-white shadow-xl shadow-brand/35 transition active:scale-[0.98]"
          >
            Upgrade now
          </button>
        )}

        <p className="flex justify-center gap-4 pt-1 text-[12px] text-muted">
          <button onClick={() => toast("No purchases to restore")} className="hover:text-ink">
            Restore purchase
          </button>
          <button onClick={() => toast("Terms of Service")} className="hover:text-ink">
            Terms
          </button>
          <button onClick={() => toast("Privacy Policy")} className="hover:text-ink">
            Privacy
          </button>
        </p>
      </div>
    </div>
  );
}
