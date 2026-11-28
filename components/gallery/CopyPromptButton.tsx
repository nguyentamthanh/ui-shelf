"use client";

import { useState } from "react";
import { Check, Lock, Sparkles } from "lucide-react";
import { useAuth } from "./AuthProvider";

export default function CopyPromptButton({ prompt, captureSlug }: { prompt: string; captureSlug?: string }) {
  const { gate, isPro } = useAuth();
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copied = status === "copied";

  const copy = async () => {
    let value = prompt;
    if (captureSlug) {
      const origin = window.location.origin;
      value += `\n\nUI Shelf reference for this capture\nDemo: ${origin}/demo/${captureSlug}\nRunnable source ZIP: ${origin}/downloads/${captureSlug}.zip\nIf this address is local or inaccessible in your environment, use the attached ZIP or ask me to supply it for an exact reproduction.`;
    }
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      try {
        if (!document.execCommand("copy")) {
          setStatus("failed");
          return;
        }
      } catch {
        setStatus("failed");
        return;
      } finally {
        ta.remove();
      }
    }
    setStatus("copied");
    setTimeout(() => setStatus("idle"), 1800);
  };

  return (
    <button
      onClick={() => gate(copy)}
      className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-3 text-[14px] font-semibold transition hover:border-zinc-400"
    >
      {copied ? <Check size={17} className="text-green-600" /> : isPro ? <Sparkles size={17} /> : <Lock size={16} />}
      <span aria-live="polite">{copied ? "Copied!" : status === "failed" ? "Copy failed · retry" : "Copy AI prompt"}</span>
      {!isPro && !copied && <span className="rounded-md bg-orange-500 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">Pro</span>}
    </button>
  );
}
