"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

/** Sub-bar under the header on the piece page: back, search, filters. */
export function BackBar() {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-5 md:px-10">
      <button type="button" onClick={() => router.back()} className="rounded-full border border-black px-4 py-2 text-[14px] font-medium hover:bg-black hover:text-white">
        ← Back
      </button>
      <form onSubmit={(e) => { e.preventDefault(); router.push(`/browse?q=${encodeURIComponent(q)}`); }}
        className="flex flex-1 items-center gap-3 rounded-full border border-black px-5 py-3 md:max-w-[620px]">
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><circle cx="7" cy="7" r="6.1" stroke="black" strokeWidth="1.8" fill="none" /></svg>
        <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" placeholder="Search for a piece, an artist or a mood" className="w-full bg-transparent text-[14px] outline-none placeholder:text-muted" />
      </form>
      <div className="hidden flex-1 md:block" />
      <Link href="/browse" className="rounded-full border border-black px-5 py-[10px] text-[14px] font-medium hover:bg-black hover:text-white">Filters</Link>
    </div>
  );
}
