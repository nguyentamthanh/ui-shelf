"use client";

import { to } from "../lib/routes";
import Link from "next/link";
import { Bell, ChevronRight, CircleQuestionMark, CreditCard, Info, Leaf, LogOut, MapPin, Settings } from "lucide-react";
import Avatar from "../components/Avatar";
import { useToast } from "../components/Toast";
import { user } from "../lib/data";

const menu = [
  { icon: MapPin, title: "My Address", sub: user.address },
  { icon: Bell, title: "Notification", sub: "Collection reminders, updates" },
  { icon: CreditCard, title: "Payment Method", sub: "Manage your payment method" },
  { icon: CircleQuestionMark, title: "Help & Support", sub: "FAQ, contact us" },
  { icon: Info, title: "About", sub: "App version 1.0.0" },
];

export default function Profile() {
  const toast = useToast();

  return (
    <div className="px-5 pb-6 pt-3">
      <div className="flex justify-end">
        <button onClick={() => toast("Settings coming soon")} className="grid size-9 place-items-center rounded-full hover:bg-gray-100" aria-label="Settings">
          <Settings size={22} />
        </button>
      </div>

      <div className="flex items-center gap-4">
        <Avatar size={68} />
        <div>
          <p className="text-[19px] font-bold">{user.name}</p>
          <p className="text-[13px] text-muted">{user.email}</p>
        </div>
      </div>

      <button
        onClick={() => toast("Rewards store coming soon")}
        className="relative mt-5 flex w-full items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#388e3c] to-[#1b5e20] p-4 text-left text-white shadow-lg shadow-green-900/20"
      >
        <div className="absolute -right-6 -top-8 size-28 rounded-full bg-white/10" />
        <Leaf size={36} fill="currentColor" fillOpacity={0.9} className="shrink-0" />
        <div className="flex-1">
          <p className="text-[12px] text-white/85">Green Point</p>
          <p className="text-[22px] font-extrabold leading-tight">
            {user.points} <span className="text-[13px] font-semibold">pts</span>
          </p>
          <p className="text-[11px] text-white/85">Keep recycling to get more points!</p>
        </div>
        <ChevronRight size={20} />
      </button>

      <div className="mt-4 divide-y divide-line">
        {menu.map(({ icon: Icon, title, sub }) => (
          <button
            key={title}
            onClick={() => toast(`${title} — coming soon`)}
            className="flex w-full items-center gap-4 py-3.5 text-left hover:bg-gray-50/60"
          >
            <Icon size={20} className="shrink-0 text-ink" />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold">{title}</p>
              <p className="truncate text-[12px] text-muted">{sub}</p>
            </div>
            <ChevronRight size={18} className="text-muted" />
          </button>
        ))}
      </div>

      <Link
        href={to("/")}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-red-50 py-3.5 text-[14px] font-semibold text-red-500 transition hover:bg-red-100"
      >
        <LogOut size={18} /> Log Out
      </Link>
    </div>
  );
}
