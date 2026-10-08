"use client";

import { to } from "../lib/routes";
import Link from "next/link";
import { ArrowUp, Bell, BookOpen, CalendarDays, ChevronRight, Leaf, MapPin, Truck } from "lucide-react";
import { categories, user } from "../lib/data";
import { useToast } from "../components/Toast";
import Avatar from "../components/Avatar";

const actions = [
  { href: to("/schedule"), label: "Schedule", icon: CalendarDays },
  { href: to("/track"), label: "Pickup", icon: Truck },
  { href: to("/map"), label: "Drop Off", icon: MapPin },
  { href: to("/categories"), label: "Tutorial", icon: BookOpen },
];

export default function Home() {
  const toast = useToast();

  return (
    <div className="px-5 pb-6 pt-3">
      {/* greeting */}
      <div className="flex items-center gap-3">
        <Avatar size={44} />
        <div className="flex-1">
          <p className="text-[17px] font-bold">Hello, {user.firstName}</p>
          <p className="text-[12px] text-muted">Let&apos;s keep our environment clean!</p>
        </div>
        <button
          onClick={() => toast("No new notifications")}
          className="relative grid size-10 place-items-center rounded-full hover:bg-gray-100"
          aria-label="Notifications"
        >
          <Bell size={22} />
          <span className="absolute right-2.5 top-2 size-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>
      </div>

      {/* total card */}
      <div className="relative mt-5 overflow-hidden rounded-3xl bg-gradient-to-br from-[#388e3c] to-[#1b5e20] p-5 text-white shadow-lg shadow-green-900/20">
        <div className="absolute -right-8 -top-10 size-36 rounded-full bg-white/10" />
        <div className="absolute -bottom-14 right-14 size-28 rounded-full bg-white/5" />
        <p className="text-[13px] text-white/85">Total Waste Collected</p>
        <p className="mt-1 text-[34px] font-extrabold leading-tight">
          12.4 <span className="text-[18px] font-semibold">kg</span>
        </p>
        <div className="mt-1 flex items-center justify-between text-[13px] text-white/85">
          <span>This month</span>
          <span className="flex items-center gap-0.5 font-semibold text-white">
            <ArrowUp size={14} /> 18%
          </span>
        </div>
        <Leaf className="absolute right-5 top-5" size={30} fill="currentColor" fillOpacity={0.9} />
      </div>

      {/* quick actions */}
      <div className="mt-5 grid grid-cols-4 gap-3">
        {actions.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="group flex flex-col items-center gap-2">
            <span className="grid size-[60px] place-items-center rounded-2xl border border-line bg-white text-brand shadow-sm transition group-hover:border-brand/40 group-active:scale-95">
              <Icon size={24} />
            </span>
            <span className="text-[12px] font-medium">{label}</span>
          </Link>
        ))}
      </div>

      {/* categories */}
      <div className="mt-6 flex items-center justify-between">
        <h2 className="text-[16px] font-bold">Waste Categories</h2>
        <Link href={to("/categories")} className="text-[12px] font-semibold text-brand">
          See all
        </Link>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`${to("/categories")}#${c.id}`}
            className="flex flex-col items-center gap-2 rounded-2xl py-4 transition active:scale-95"
            style={{ backgroundColor: c.soft }}
          >
            <c.icon size={30} color={c.color} fill={c.color} fillOpacity={0.2} />
            <span className="text-[12px] font-semibold">{c.name}</span>
          </Link>
        ))}
      </div>

      {/* next collection */}
      <Link
        href={to("/track")}
        className="mt-5 flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-sm transition hover:border-brand/40"
      >
        <span className="grid size-11 place-items-center rounded-xl bg-brand-soft text-brand">
          <Truck size={22} />
        </span>
        <div className="flex-1">
          <p className="text-[11px] text-muted">Next Collection</p>
          <p className="text-[14px] font-semibold">Tomorrow, 8:00 - 10:00 AM</p>
        </div>
        <ChevronRight size={18} className="text-muted" />
      </Link>
    </div>
  );
}
