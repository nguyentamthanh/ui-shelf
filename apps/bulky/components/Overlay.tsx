"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/** Renders children into the phone frame's overlay layer so sheets/modals stay inside the device. */
function Portal({ children }: { children: React.ReactNode }) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  useEffect(() => setEl(document.getElementById("phone-overlay")), []);
  return el ? createPortal(children, el) : null;
}

export function BottomSheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <Portal>
      <div className="pointer-events-auto absolute inset-0 z-40 flex flex-col justify-end">
        <div className="animate-fade-in absolute inset-0 bg-black/60" onClick={onClose} />
        <div className="animate-sheet-up no-scrollbar relative max-h-[88%] overflow-y-auto rounded-t-3xl border-t border-line bg-white px-5 pb-8 pt-3 text-ink">
          <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-black/15" />
          {children}
        </div>
      </div>
    </Portal>
  );
}

export function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <Portal>
      <div className="pointer-events-auto absolute inset-0 z-40 flex items-center justify-center px-6">
        <div className="animate-fade-in absolute inset-0 bg-black/70" onClick={onClose} />
        <div className="animate-pop-in relative w-full rounded-3xl border border-line bg-white p-6 text-center text-ink shadow-xl">{children}</div>
      </div>
    </Portal>
  );
}
