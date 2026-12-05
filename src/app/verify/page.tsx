"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AuthLayout } from "@/components/AuthLayout";
import { useStore } from "@/lib/store";

// No SMS in the prototype: this code always works and is shown on screen.
const DEMO_CODE = "123456";

export default function Verify() {
  const router = useRouter();
  const { signIn } = useStore();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [wrong, setWrong] = useState(false);
  const [pending, setPending] = useState<{ name: string; contact: string; next: string } | null>(null);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  useEffect(() => { const p = sessionStorage.getItem("live_in.pending"); if (p) setPending(JSON.parse(p)); }, []);

  const set = (i: number, v: string) => {
    const d = v.replace(/\D/g, "");
    if (d.length > 1) { // pasted a whole code
      const all = d.slice(0, 6).split("");
      setDigits([...all, ...Array(6 - all.length).fill("")]);
      refs.current[Math.min(all.length, 5)]?.focus();
      return;
    }
    const next = [...digits]; next[i] = d; setDigits(next); setWrong(false);
    if (d && i < 5) refs.current[i + 1]?.focus();
  };
  const verify = () => {
    if (digits.join("") !== DEMO_CODE) { setWrong(true); return; }
    const contact = pending?.contact ?? "guest@live-in.example";
    signIn({ name: pending?.name ?? "Guest", email: contact.includes("@") ? contact : `${contact}@phone`, phone: contact.includes("@") ? undefined : contact });
    sessionStorage.removeItem("live_in.pending");
    router.push(pending?.next ?? "/quiz");
  };

  return (
    <AuthLayout image="blue-horse-i">
      <h1 className="font-display text-[44px] md:text-[52px]">Check your phone.</h1>
      <p className="text-[16px] text-muted">Type the 6 digit code we just sent you.</p>
      {wrong && <p className="text-[14px] font-medium text-hot" role="alert">That code didn’t match. Check it and try again.</p>}
      <form className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); verify(); }}>
        <div className="flex gap-3">
          {digits.map((d, i) => (
            <input key={i} ref={(el) => { refs.current[i] = el; }} value={d} inputMode="numeric" autoComplete={i === 0 ? "one-time-code" : "off"}
              aria-label={`Digit ${i + 1}`} maxLength={6} onChange={(e) => set(i, e.target.value)}
              onKeyDown={(e) => { if (e.key === "Backspace" && !d && i > 0) refs.current[i - 1]?.focus(); }}
              className={`size-[52px] border-[1.5px] text-center text-[22px] outline-none focus:ring-2 focus:ring-black/20 ${wrong ? "border-hot" : "border-black"}`} />
          ))}
        </div>
        <button type="submit" className="self-start rounded-full bg-black px-6 py-3 text-[15px] font-semibold text-white">Verify and start the quiz</button>
      </form>
      <p className="bg-lime px-3 py-2 text-[13px]">Prototype: use the code <strong>{DEMO_CODE}</strong>.</p>
      <Link href="/signup" className="text-[14px] font-medium hover:underline">Wrong number? Go back</Link>
    </AuthLayout>
  );
}
