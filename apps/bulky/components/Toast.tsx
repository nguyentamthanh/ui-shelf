"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";

const ToastContext = createContext<(msg: string) => void>(() => {});

export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [msg, setMsg] = useState<{ text: string; key: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback((text: string) => {
    clearTimeout(timer.current);
    setMsg({ text, key: Date.now() });
    timer.current = setTimeout(() => setMsg(null), 2200);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      {msg && (
        <div
          key={msg.key}
          className="animate-toast-in pointer-events-none absolute bottom-24 left-1/2 z-50 max-w-[85%] -translate-x-1/2 rounded-full border border-line bg-[#2a2a33] px-4 py-2.5 text-center text-[13px] font-medium text-white shadow-lg"
        >
          {msg.text}
        </div>
      )}
    </ToastContext.Provider>
  );
}
