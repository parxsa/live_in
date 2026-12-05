"use client";
import { useEffect, type ReactNode } from "react";

/** The "o-*" overlays from the prototype: eyebrow, big title, body, actions. */
export function Modal({ open, onClose, eyebrow, title, children, wide = false }: { open: boolean; onClose: () => void; eyebrow: string; title: string; children?: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-5" onClick={onClose} role="presentation">
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[90vh] w-full overflow-y-auto border-[1.5px] border-black bg-white p-8 md:p-10 ${wide ? "max-w-[760px]" : "max-w-[520px]"}`}>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-5 top-5 text-[18px]">✕</button>
        <p className="text-[11px] font-semibold tracking-[0.08em] text-muted">{eyebrow}</p>
        <h2 className="mt-2 font-display text-[36px] leading-tight md:text-[44px]">{title}</h2>
        <div className="mt-3 flex flex-col gap-4 text-[16px]">{children}</div>
      </div>
    </div>
  );
}
