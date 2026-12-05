"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArtCard, Button } from "@/components/ui";
import { artworks, getArtwork, inr } from "@/lib/data";
import { useStore } from "@/lib/store";

// Sample rental history from the prototype (screen 06).
const HISTORY: { slug: string; when: string; status: "Living with now" | "Swapped" | "Returned" | "Kept" }[] = [
  { slug: "two-tahitian-women", when: "August to November", status: "Living with now" },
  { slug: "starry-night-over-the-rhone", when: "July", status: "Swapped" },
  { slug: "composition-vii", when: "April", status: "Returned" },
  { slug: "wheat-field-with-cypresses", when: "January to March", status: "Kept" },
  { slug: "water-lilies", when: "October to December", status: "Returned" },
];
const STATUS_STYLE = { "Living with now": "bg-lime", Swapped: "bg-sky", Returned: "border border-black", Kept: "border border-black" };

const MORE: [string, string][] = [
  ["impression-sunrise", "Because you kept Wheat Field with Cypresses"],
  ["the-port-of-saint-tropez", "Because you swapped Starry Night"],
  ["the-yellow-house", "Because you kept Wheat Field with Cypresses"],
  ["water-lilies", "Because you returned Composition VII"],
  ["sunflowers", "Because you liked painterly light"],
  ["cafe-terrace-at-night", "Because you swapped Starry Night"],
  ["the-dream", "Because you live with Two Tahitian Women"],
  ["blue-horse-i", "Something bolder, to stretch your taste"],
];

export default function ForYou() {
  const { addToCart, tasteProfile } = useStore();
  const [hidden, setHidden] = useState<string[]>([]);
  const [page, setPage] = useState(0);
  const recs = useMemo(() => ["green-field", "impression-sunrise", "the-port-of-saint-tropez", "the-yellow-house"].filter((s) => !hidden.includes(s)), [hidden]);
  const top = getArtwork(recs[0] ?? "sunflowers")!;
  const more = [...MORE.slice(page * 4), ...MORE.slice(0, page * 4)].filter(([s]) => s !== top.slug).slice(0, 4);

  return (
    <>
      <section className="px-5 pt-10 md:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h1 className="font-display text-[56px] leading-[0.95] md:text-[96px]">Your next<br />piece</h1>
          <p className="max-w-[320px] text-[14px]">Recommendations built from what you rented, kept, swapped and returned. The more you live with, the better they get.</p>
        </div>
        <h2 className="mt-10 font-display text-[32px]">What you have lived with</h2>
        <ol className="mt-4 flex gap-0 overflow-x-auto border-[1.5px] border-black">
          {HISTORY.map((h) => {
            const a = getArtwork(h.slug)!;
            return (
              <li key={h.slug} className="flex min-w-[220px] flex-1 flex-col border-r border-black last:border-r-0">
                <Link href={`/art/${a.slug}`} className="relative h-[200px]"><Image src={a.image} alt={a.title} fill sizes="300px" className="object-cover" /></Link>
                <div className="flex flex-1 flex-col gap-1 border-t-4 border-black p-3">
                  <p className="text-[11px] text-muted">{h.when}</p>
                  <p className="text-[13px] font-semibold">{a.title}</p>
                  <p className="text-[12px] text-muted">{a.artist}</p>
                  <span className={`mt-auto self-end rounded-full px-2 py-[2px] text-[11px] ${STATUS_STYLE[h.status]}`}>{h.status}</span>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-2 text-[11px] text-muted">Sample history. Yours builds up as you rent.</p>
      </section>

      <section className="mt-12 flex flex-col justify-between gap-6 bg-pink px-5 py-12 md:flex-row md:items-center md:px-10">
        <h2 className="font-display text-[36px] leading-tight md:text-[48px]">You are moving toward<br />{tasteProfile[0]?.toLowerCase() ?? "painted landscapes"}</h2>
        <div className="flex flex-col gap-2">
          <p className="text-[11px]">Moving toward</p>
          <div className="flex flex-wrap gap-2">{(tasteProfile.length ? tasteProfile.slice(1, 4) : ["Post-Impressionism", "Impasto brushwork", "Plein air"]).map((t) => <span key={t} className="rounded-full bg-[#0f4a42] px-3 py-1 text-[12px] text-white">{t}</span>)}</div>
          <p className="mt-2 text-[11px]">Moving away from</p>
          <div className="flex flex-wrap gap-2">{["Pure abstraction", "Hard-edge geometry"].map((t) => <span key={t} className="rounded-full border border-black px-3 py-1 text-[12px]">{t}</span>)}</div>
        </div>
      </section>

      <section className="flex flex-col gap-10 bg-sky px-5 py-14 md:flex-row md:items-center md:px-10">
        <Link href={`/art/${top.slug}`} className="relative h-[320px] w-full max-w-[420px] shrink-0 border-[3px] border-white"><Image src={top.image} alt={top.title} fill sizes="420px" className="object-cover" /></Link>
        <div className="flex flex-col gap-3">
          <span className="self-start rounded-full border border-black px-3 py-1 text-[11px]">Recommended next</span>
          <h2 className="font-display text-[48px] md:text-[80px]">{top.title}</h2>
          <p className="text-[15px]">{top.artist} · {inr(top.price)} / mo</p>
          <p className="text-[12px] text-muted">Original value {inr(top.originalValue)}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/cart" onClick={() => addToCart(top.slug, 3)} className="rounded-full bg-black px-5 py-[10px] text-[14px] font-medium text-white">Rent now →</Link>
            <Button href="/collection/two-tahitian-women/swap" variant="outline" size="sm" className="!font-medium">Swap into my rotation</Button>
            <button type="button" onClick={() => setHidden([...hidden, top.slug])} className="text-[13px] font-medium hover:underline">Not for me</button>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[32px] md:text-[40px]">More for you to consider</h2>
          <Button variant="outline" size="sm" onClick={() => setPage((p) => (p + 1) % 2)} className="!font-medium">Refresh picks</Button>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {more.map(([s, why]) => (
            <div key={s} className="flex flex-col gap-2">
              <ArtCard art={artworks.find((a) => a.slug === s)!} imageHeight={280} />
              <p className="text-[12px] text-muted">{why}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
