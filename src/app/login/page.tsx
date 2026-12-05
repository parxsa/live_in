"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthLayout } from "@/components/AuthLayout";
import { field, label } from "@/components/checkout";
import { useStore } from "@/lib/store";

export default function Login() {
  const router = useRouter();
  const { signIn } = useStore();
  const [contact, setContact] = useState("");
  const [secret, setSecret] = useState("");
  const [tried, setTried] = useState(false);
  const ok = contact.trim().length > 3 && secret.length >= 4;
  const submit = () => {
    setTried(true);
    if (!ok) return;
    signIn({ email: contact.includes("@") ? contact : `${contact}@phone`, name: contact.split("@")[0] });
    router.push(new URLSearchParams(window.location.search).get("next") ?? "/account");
  };
  return (
    <AuthLayout image="the-yellow-house">
      <h1 className="font-display text-[44px] md:text-[52px]">Welcome back.</h1>
      <p className="text-[16px] text-muted">Your pieces, your wall, your next favourite.</p>
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); submit(); }} noValidate>
        <label className="flex flex-col gap-1"><span className={label}>Email or phone</span>
          <input className={field} placeholder="you@email.com" autoComplete="username" value={contact} onChange={(e) => setContact(e.target.value.trim())} /></label>
        <label className="flex flex-col gap-1"><span className={label}>Password or one time code</span>
          <input className={field} type="password" placeholder="••••••••" autoComplete="current-password" value={secret} onChange={(e) => setSecret(e.target.value)} /></label>
        {tried && !ok && <p className="text-[13px] text-hot" role="alert">Enter your email or phone and your password or code.</p>}
        <button type="submit" className="self-start rounded-full bg-black px-6 py-3 text-[15px] font-semibold text-white">Log in</button>
      </form>
      <Link href="/signup" className="text-[14px] font-medium hover:underline">New here? Make an account →</Link>
    </AuthLayout>
  );
}
