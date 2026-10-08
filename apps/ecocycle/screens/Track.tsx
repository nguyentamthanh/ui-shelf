"use client";

import { Check, House, MessageCircle, Phone, Truck } from "lucide-react";
import Header from "../components/Header";
import FakeMap, { Pin } from "../components/FakeMap";
import { useToast } from "../components/Toast";

const ROUTE = "M300 120 C 300 160, 250 150, 230 175 S 200 215, 165 225 S 120 250, 110 300";

const steps = [
  { label: "Assigned", time: "08:12", done: true },
  { label: "On the way", time: "08:25", done: true, current: true },
  { label: "Arrived", time: "08:37", done: false },
];

function DriverAvatar() {
  return (
    <svg width="48" height="48" viewBox="0 0 64 64" className="shrink-0 rounded-full">
      <circle cx="32" cy="32" r="32" fill="#e8eef0" />
      <path d="M10 64 C 12 46, 52 46, 54 64 Z" fill="#2e7d32" />
      <circle cx="32" cy="29" r="12" fill="#a8714f" />
      <path d="M18 26 C 18 12, 46 12, 46 26 L 46 24 H 18 Z" fill="#2e7d32" />
      <rect x="16" y="23" width="32" height="4" rx="2" fill="#1b5e20" />
      <path d="M24 35 Q 32 42 40 35 Q 32 39 24 35" fill="#2b2420" />
    </svg>
  );
}

export default function Track() {
  const toast = useToast();

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header title="Track Pickup" />
      <div className="relative min-h-[360px] flex-1">
        <div className="absolute inset-0">
          <FakeMap>
            <path d={ROUTE} fill="none" stroke="#2e7d32" strokeOpacity="0.18" strokeWidth="12" strokeLinecap="round" />
            <path d={ROUTE} fill="none" stroke="#2e7d32" strokeWidth="4" strokeLinecap="round" />

            {/* home */}
            <g transform="translate(110 300)">
              <circle r="16" fill="#2e7d32" className="pulse-ring" />
              <circle r="15" fill="#2e7d32" stroke="white" strokeWidth="3" />
              <House x={-8} y={-8} width={16} height={16} color="white" strokeWidth={2.4} />
            </g>

            <Pin x={300} y={122} />

            {/* truck */}
            <g>
              <animateMotion dur="14s" repeatCount="indefinite" path={ROUTE} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
              <circle r="17" fill="white" stroke="#2e7d32" strokeWidth="2" />
              <Truck x={-11} y={-11} width={22} height={22} color="#2e7d32" strokeWidth={2.2} />
            </g>
          </FakeMap>
        </div>

        <div className="absolute right-5 top-4 rounded-2xl bg-brand px-4 py-2 text-white shadow-lg shadow-green-900/25">
          <p className="text-[11px] text-white/85">Arriving in</p>
          <p className="text-[20px] font-bold leading-tight">12 min</p>
        </div>
      </div>

      <div className="relative -mt-6 rounded-t-3xl bg-white px-5 pb-8 pt-5 shadow-[0_-8px_30px_rgba(0,0,0,0.06)]">
        <div className="flex items-center gap-3">
          <DriverAvatar />
          <div className="flex-1">
            <p className="text-[15px] font-bold">Budi Santoso</p>
            <p className="text-[12px] text-muted">Waste Collection Driver</p>
          </div>
          <button
            onClick={() => toast("Opening chat with Budi…")}
            className="grid size-10 place-items-center rounded-full bg-gray-100 text-ink hover:bg-gray-200"
            aria-label="Chat"
          >
            <MessageCircle size={18} />
          </button>
          <button
            onClick={() => toast("Calling Budi Santoso…")}
            className="grid size-10 place-items-center rounded-full bg-brand-soft text-brand hover:bg-green-100"
            aria-label="Call"
          >
            <Phone size={18} />
          </button>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#f5f8f5] p-3.5">
          <span className="grid size-10 place-items-center rounded-xl bg-white text-brand">
            <Truck size={22} />
          </span>
          <div>
            <p className="text-[14px] font-semibold text-brand">On the way</p>
            <p className="text-[12px] text-muted">Your waste is being collected.</p>
          </div>
        </div>

        {/* stepper */}
        <div className="mt-6 flex items-start">
          {steps.map((s, i) => (
            <div key={s.label} className="flex flex-1 flex-col items-center">
              <div className="flex w-full items-center">
                <div className={`h-1 flex-1 ${i === 0 ? "invisible" : s.done ? "bg-brand" : "bg-gray-200"}`} />
                <span
                  className={`grid size-7 place-items-center rounded-full ${
                    s.done ? "bg-brand text-white" : "border-2 border-gray-300 bg-white"
                  } ${s.current ? "ring-4 ring-brand/20" : ""}`}
                >
                  {s.done ? <Check size={14} strokeWidth={3} /> : <span className="size-2 rounded-full bg-gray-300" />}
                </span>
                <div className={`h-1 flex-1 ${i === steps.length - 1 ? "invisible" : steps[i + 1].done ? "bg-brand" : "bg-gray-200"}`} />
              </div>
              <p className={`mt-2 text-[12px] font-semibold ${s.done ? "text-ink" : "text-muted"}`}>{s.label}</p>
              <p className="text-[11px] text-muted">{s.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
