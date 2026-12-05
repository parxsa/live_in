"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthLayout } from "@/components/AuthLayout";
import { field, label } from "@/components/checkout";

export default function SignUp() {
  const router = useRouter();
  const [f, setF] = useState({ name: "", contact: "", city: "" });
  const [tried, setTried] = useState(false);
  const contactOk = /^\S+@\S+\.\S+$/.test(f.contact) || /^\+?\d[\d\s]{8,}$/.test(f.contact);
  const ok = f.name.trim() && contactOk;
  const submit = () => {
    setTried(true);
    if (!ok) return;
    const next = new URLSearchParams(window.location.search).get("next") ?? "/quiz";
    sessionStorage.setItem("live_in.pending", JSON.stringify({ ...f, next }));
    router.push("/verify");
  };
  return (
    <AuthLayout image="sunflowers">
      <h1 className="font-display text-[44px] md:text-[52px]">Come live_in.</h1>
      <p className="text-[16px] text-muted">No pressure. No commitments. Make an account and we will start learning your taste.</p>
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); submit(); }} noValidate>
        <label className="flex flex-col gap-1"><span className={label}>Name</span>
          <input className={`${field} ${tried && !f.name.trim() ? "border-hot" : ""}`} placeholder="Your name" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label className="flex flex-col gap-1"><span className={label}>Email or phone</span>
          <input className={`${field} ${tried && !contactOk ? "border-hot" : ""}`} placeholder="you@email.com" autoComplete="email" value={f.contact} onChange={(e) => setF({ ...f, contact: e.target.value.trim() })} /></label>
        <label className="flex flex-col gap-1"><span className={label}>City</span>
          <input className={field} placeholder="Mumbai" autoComplete="address-level2" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} /></label>
        {tried && !ok && <p className="text-[13px] text-hot" role="alert">Add your name and a valid email or phone number.</p>}
        <button type="submit" className="self-start rounded-full bg-black px-6 py-3 text-[15px] font-semibold text-white">Send me a code</button>
      </form>
      <Link href="/login" className="text-[14px] font-medium hover:underline">Already have an account? Log in →</Link>
    </AuthLayout>
  );
}
