"use client";

import { useState } from "react";
import { Check, Lock, Sparkles } from "lucide-react";
import { useAuth } from "./AuthProvider";

export default function CopyPromptButton({ prompt }: { prompt: string }) {
  const { gate, isPro } = useAuth();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      // Fallback for browsers/iframes without clipboard permission
      const ta = document.createElement("textarea");
      ta.value = prompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  // Copying is a Pro feature: signed-out → Google sign-in, Free → pricing, Pro → copy
  return (
    <button
      onClick={() => gate(copy)}
      className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-3 text-[14px] font-semibold transition hover:border-zinc-400"
    >
      {copied ? <Check size={17} className="text-green-600" /> : isPro ? <Sparkles size={17} /> : <Lock size={16} />}
      {copied ? "Copied!" : "Copy AI prompt"}
      {!isPro && !copied && <span className="rounded-md bg-orange-500 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">Pro</span>}
    </button>
  );
}
