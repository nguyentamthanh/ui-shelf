"use client";

import { useState } from "react";
import { Ban, BadgeCheck, Camera, EyeOff, Flag, Heart, MapPin, ShieldCheck } from "lucide-react";
import Header from "../components/Header";
import { Modal } from "../components/Overlay";
import { Toggle } from "../components/bits";
import { PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";

const tips = [
  { emoji: "☕", title: "Meet in public first", text: "Pick a busy café or restaurant for the first date." },
  { emoji: "📍", title: "Tell a friend", text: "Share your plans and live location with someone you trust." },
  { emoji: "💬", title: "Keep chatting in Luma", text: "Stay in the app until you feel comfortable." },
];

export default function Safety() {
  const toast = useToast();
  const [verified, setVerified] = useState(true);
  const [flow, setFlow] = useState(false);
  const [done, setDone] = useState(false);
  const [priv, setPriv] = useState({ distance: true, active: true, visible: true, reads: false });

  const row = (icon: React.ReactNode, title: string, sub: string, key: keyof typeof priv) => (
    <div className="flex items-center gap-3 py-3.5">
      <span className="grid size-10 place-items-center rounded-xl bg-[#f1eeff] text-[#6b58f0]">{icon}</span>
      <div className="flex-1">
        <p className="text-[14px] font-semibold">{title}</p>
        <p className="text-[12px] text-muted">{sub}</p>
      </div>
      <Toggle on={priv[key]} onChange={(v) => setPriv({ ...priv, [key]: v })} label={title} />
    </div>
  );

  return (
    <div className="pb-8">
      <Header title="Safety & Trust" />
      <div className="space-y-4 px-5">
        <div className={`rounded-3xl p-5 ${verified ? "bg-gradient-to-br from-[#e8f7ee] to-[#f1fbf5]" : "bg-gradient-to-br from-[#fff0f3] to-[#f1eeff]"}`}>
          <div className="flex items-center gap-3">
            <span className={`grid size-12 place-items-center rounded-2xl text-white ${verified ? "bg-[#22a861]" : "bg-brand"}`}>
              <ShieldCheck size={24} />
            </span>
            <div className="flex-1">
              <p className="text-[15px] font-bold">{verified ? "Photo verified" : "Get verified"}</p>
              <p className="text-[12.5px] text-muted">{verified ? "Your profile shows the blue badge" : "Verified profiles get 3× more matches"}</p>
            </div>
            {verified && <BadgeCheck size={26} className="fill-sky-500 text-white" />}
          </div>
          {!verified && (
            <button onClick={() => setFlow(true)} className="mt-4 w-full rounded-full bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff] py-3 text-[14px] font-semibold text-white">
              Verify my photo
            </button>
          )}
          {verified && (
            <button onClick={() => setVerified(false)} className="mt-3 text-[12px] font-semibold text-muted underline">
              Redo verification
            </button>
          )}
        </div>

        <div className="rounded-3xl bg-white px-4 shadow-sm">
          <p className="pt-4 text-[12px] font-semibold uppercase tracking-wider text-muted">Privacy controls</p>
          <div className="divide-y divide-line">
            {row(<MapPin size={18} />, "Show my distance", "Others see how far away you are", "distance")}
            {row(<span className="size-2.5 rounded-full bg-[#22c55e]" />, "Show active status", "Let matches see when you're online", "active")}
            {row(<EyeOff size={18} />, "Profile visibility", "Turn off to pause your profile", "visible")}
            {row(<Heart size={17} />, "Read receipts", "Let matches know you've read their message", "reads")}
          </div>
        </div>

        <div className="rounded-3xl bg-white px-4 py-1 shadow-sm">
          <button onClick={() => toast("Blocked users list is empty")} className="flex w-full items-center gap-3 py-3.5 text-left">
            <span className="grid size-10 place-items-center rounded-xl bg-[#f6f2f0]">
              <Ban size={18} />
            </span>
            <span className="flex-1 text-[14px] font-semibold">Blocked users</span>
            <span className="text-[12px] text-muted">0</span>
          </button>
          <button onClick={() => toast("Report sent — our team will review it")} className="flex w-full items-center gap-3 border-t border-line py-3.5 text-left">
            <span className="grid size-10 place-items-center rounded-xl bg-rose-50 text-rose-500">
              <Flag size={18} />
            </span>
            <span className="flex-1 text-[14px] font-semibold">Report a problem</span>
          </button>
        </div>

        <p className="pt-1 text-[15px] font-bold">Dating safety tips</p>
        <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-1">
          {tips.map((t) => (
            <div key={t.title} className="w-[200px] shrink-0 rounded-3xl bg-gradient-to-br from-[#fff0f3] to-[#f1eeff] p-4">
              <span className="text-[26px]">{t.emoji}</span>
              <p className="mt-2 text-[14px] font-bold leading-tight">{t.title}</p>
              <p className="mt-1 text-[12px] leading-snug text-muted">{t.text}</p>
            </div>
          ))}
        </div>
      </div>

      <Modal open={flow} onClose={() => setFlow(false)}>
        {!done ? (
          <>
            <div className="mx-auto grid size-20 place-items-center rounded-full bg-brand-soft text-brand">
              <Camera size={34} />
            </div>
            <h3 className="mt-4 font-serif text-[22px] font-semibold">Take a quick selfie</h3>
            <p className="mt-1 text-[13px] text-muted">Copy the pose on screen so we know it&apos;s really you. We never share this photo.</p>
            <PrimaryButton onClick={() => setDone(true)} className="mt-5 py-3.5">
              Open camera
            </PrimaryButton>
          </>
        ) : (
          <>
            <div className="mx-auto grid size-20 place-items-center rounded-full bg-[#e8f7ee] text-[#22a861]">
              <BadgeCheck size={38} />
            </div>
            <h3 className="mt-4 font-serif text-[22px] font-semibold">You&apos;re verified!</h3>
            <p className="mt-1 text-[13px] text-muted">Your profile now shows the verified badge.</p>
            <PrimaryButton
              onClick={() => {
                setVerified(true);
                setFlow(false);
                setDone(false);
              }}
              className="mt-5 py-3.5"
            >
              Done
            </PrimaryButton>
          </>
        )}
      </Modal>
    </div>
  );
}
