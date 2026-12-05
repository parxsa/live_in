"use client";
import { useState } from "react";
import { ArtCard, Button } from "@/components/ui";
import { artworks } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useStore();
  const [tab, setTab] = useState<"all" | "available" | "not">("all");
  const saved = wishlist.map((s) => artworks.find((a) => a.slug === s)).filter((a) => a !== undefined);
  const off = saved.filter((a) => a.available === false);
  const shown = tab === "all" ? saved : tab === "available" ? saved.filter((a) => a.available !== false) : off;

  if (!saved.length)
    return (
      <section className="flex flex-col items-start gap-4 px-5 py-24 md:px-10">
        <p className="text-[11px] font-medium tracking-[0.04em] text-muted">WISHLIST</p>
        <h1 className="font-display text-[48px] md:text-[64px]">Nothing saved yet.</h1>
        <p className="text-[15px]">Tap the heart on any piece to save it.</p>
        <Button href="/hotlist">See the hotlist</Button>
      </section>
    );

  return (
    <section className="px-5 pb-20 pt-10 md:px-10">
      <p className="text-[11px] font-medium tracking-[0.04em] text-muted">WISHLIST</p>
      <h1 className="mt-1 font-display text-[40px] md:text-[56px]">Pieces you are eyeing</h1>
      <p className="text-[14px]">{saved.length} {saved.length === 1 ? "piece" : "pieces"} saved{off.length ? ` · ${off.length} ${off.length === 1 ? "is" : "are"} not available right now` : ""}</p>
      <div className="mt-6 flex flex-wrap items-center gap-2" role="tablist">
        {([["all", "All", saved.length], ["available", "Available", saved.length - off.length], ["not", "Not available", off.length]] as const).map(([k, l, n]) => (
          <button key={k} role="tab" aria-selected={tab === k} type="button" onClick={() => setTab(k)}
            className={`rounded-full border border-black px-4 py-1 text-[13px] font-medium ${tab === k ? "bg-black text-white" : ""}`}>{l} {n}</button>
        ))}
        <div className="flex-1" />
        <button type="button" onClick={() => wishlist.forEach(toggleWishlist)} className="text-[13px] font-medium hover:underline">Clear wishlist</button>
      </div>
      <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((a) => (
          <div key={a.slug} className="flex flex-col gap-2">
            <ArtCard art={a} imageHeight={340} />
            {a.available === false && <p className="flex items-center justify-between bg-[#f0f0f0] px-3 py-2 text-[12px]">We will let you know by email and in the app. <span className="font-semibold">Currently rented</span></p>}
          </div>
        ))}
      </div>
    </section>
  );
}
