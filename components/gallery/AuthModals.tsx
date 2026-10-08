"use client";

import { useEffect, useState } from "react";
import { Check, Crown, Loader2, Sparkles, X } from "lucide-react";
import { useAuth, type User } from "./AuthProvider";

export function GoogleG({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

const accounts: User[] = [
  { name: "Alex Nguyen", email: "alex.nguyen@gmail.com" },
  { name: "Design Studio", email: "hello@designstudio.dev" },
];

const initials = (n: string) =>
  n
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function Shell({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-5" role="dialog" aria-modal="true">
      <div className="animate-fade-in absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="animate-pop-in relative max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:max-w-md sm:rounded-3xl">
        <button onClick={onClose} className="absolute right-4 top-4 grid size-8 place-items-center rounded-full text-muted hover:bg-zinc-100" aria-label="Close">
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  );
}

function LoginModal() {
  const { closeModal, signIn } = useAuth();
  const [step, setStep] = useState<"start" | "choose" | "loading">("start");
  const [picked, setPicked] = useState<string | null>(null);

  const choose = (u: User) => {
    setPicked(u.email);
    setStep("loading");
    setTimeout(() => signIn(u), 900); // fake round-trip
  };

  return (
    <Shell onClose={closeModal}>
      <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-zinc-900 text-white">
        <Sparkles size={22} />
      </div>
      <h2 className="mt-4 text-center text-[22px] font-extrabold tracking-tight">Sign in to copy prompts</h2>
      <p className="mt-1 text-center text-[13.5px] text-muted">One tap with Google. No password needed.</p>

      {step === "start" && (
        <button onClick={() => setStep("choose")} className="mt-6 flex w-full items-center justify-center gap-3 rounded-full border border-line bg-white py-3.5 text-[14.5px] font-semibold shadow-sm transition hover:border-zinc-400 hover:shadow">
          <GoogleG /> Continue with Google
        </button>
      )}

      {step !== "start" && (
        <div className="mt-6 overflow-hidden rounded-2xl border border-line">
          <p className="flex items-center gap-2 border-b border-line bg-zinc-50 px-4 py-3 text-[12.5px] font-semibold text-muted">
            <GoogleG size={16} /> Choose an account
          </p>
          {accounts.map((a) => (
            <button
              key={a.email}
              onClick={() => choose(a)}
              disabled={step === "loading"}
              className="flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left transition last:border-b-0 hover:bg-zinc-50 disabled:opacity-60"
            >
              <span className="grid size-9 place-items-center rounded-full bg-zinc-900 text-[12px] font-bold text-white">{initials(a.name)}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-semibold">{a.name}</span>
                <span className="block truncate text-[12px] text-muted">{a.email}</span>
              </span>
              {step === "loading" && picked === a.email && <Loader2 size={16} className="animate-spin text-muted" />}
            </button>
          ))}
          <button
            onClick={() => choose({ name: "New User", email: "you@gmail.com" })}
            disabled={step === "loading"}
            className="w-full px-4 py-3 text-left text-[13.5px] font-semibold text-sky-600 transition hover:bg-zinc-50 disabled:opacity-60"
          >
            Use another account
          </button>
        </div>
      )}

      <p className="mt-5 text-center text-[11.5px] leading-relaxed text-muted">By continuing you agree to our Terms and Privacy Policy. This is a UI demo — no real Google login happens.</p>
    </Shell>
  );
}

const features = {
  free: ["Browse & preview every UI", "Download full source code (.zip)", "Open the live demo"],
  pro: ["Everything in Free", "Copy the AI prompt for every UI", "New UIs added every month", "Priority requests"],
};

function PricingModal() {
  const { closeModal, upgrade, user } = useAuth();
  const [plan, setPlan] = useState<"monthly" | "yearly">("yearly");
  const [busy, setBusy] = useState(false);

  const buy = () => {
    setBusy(true);
    setTimeout(() => upgrade(plan), 900); // fake checkout
  };

  return (
    <Shell onClose={closeModal}>
      <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white">
        <Crown size={22} fill="currentColor" />
      </div>
      <h2 className="mt-4 text-center text-[22px] font-extrabold tracking-tight">Unlock AI prompts</h2>
      <p className="mt-1 text-center text-[13.5px] text-muted">{user ? `Hi ${user.name.split(" ")[0]}, ` : ""}go Pro to copy ready-made prompts for any UI.</p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {(
          [
            { id: "monthly", name: "Monthly", price: "$9", per: "/month", note: "" },
            { id: "yearly", name: "Yearly", price: "$79", per: "/year", note: "Save 27%" },
          ] as const
        ).map((p) => {
          const on = plan === p.id;
          return (
            <button key={p.id} onClick={() => setPlan(p.id)} className={`relative rounded-2xl border-2 p-4 text-left transition ${on ? "border-zinc-900 bg-zinc-50" : "border-line hover:border-zinc-300"}`}>
              {p.note && <span className="absolute -top-2.5 right-3 rounded-full bg-orange-500 px-2 py-0.5 text-[10.5px] font-bold text-white">{p.note}</span>}
              <span className={`grid size-5 place-items-center rounded-full border-2 ${on ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300"}`}>{on && <Check size={11} strokeWidth={3.5} />}</span>
              <p className="mt-2 text-[13px] font-semibold text-muted">{p.name}</p>
              <p className="text-[26px] font-extrabold leading-tight">
                {p.price}
                <span className="text-[12px] font-medium text-muted">{p.per}</span>
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-wider text-muted">Free</p>
          <ul className="mt-2 space-y-1.5">
            {features.free.map((f) => (
              <li key={f} className="flex gap-2 text-[12.5px] text-muted">
                <Check size={14} className="mt-0.5 shrink-0" /> {f}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[12px] font-bold uppercase tracking-wider text-orange-600">Pro</p>
          <ul className="mt-2 space-y-1.5">
            {features.pro.map((f) => (
              <li key={f} className="flex gap-2 text-[12.5px] font-medium">
                <Check size={14} className="mt-0.5 shrink-0 text-orange-500" /> {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button onClick={buy} disabled={busy} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-zinc-900 py-3.5 text-[15px] font-semibold text-white shadow-lg transition hover:bg-zinc-700 disabled:opacity-70">
        {busy ? <Loader2 size={17} className="animate-spin" /> : <Crown size={16} />} {busy ? "Processing…" : `Upgrade to Pro — ${plan === "yearly" ? "$79/year" : "$9/month"}`}
      </button>
      <button onClick={closeModal} className="mt-2 w-full py-2 text-[13px] font-medium text-muted hover:text-ink">
        Maybe later
      </button>
      <p className="mt-1 text-center text-[11px] text-muted">Demo checkout — no payment is taken.</p>
    </Shell>
  );
}

export default function AuthModals() {
  const { modal } = useAuth();
  if (modal === "login") return <LoginModal />;
  if (modal === "pricing") return <PricingModal />;
  return null;
}
