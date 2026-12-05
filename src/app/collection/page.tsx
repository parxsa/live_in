"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui";
import { getArtwork } from "@/lib/data";
import { useCollection } from "@/lib/useCollection";

// Salon-hang positions for the wall view (% of the wall), from the Figma "Collection wall".
const SPOTS = [
  { l: 36, t: 18, w: 15, main: true }, { l: 16, t: 14, w: 11 }, { l: 63, t: 2, w: 14 }, { l: 7, t: 50, w: 13 }, { l: 66, t: 46, w: 11 },
  { l: 85, t: 20, w: 10 }, { l: 84, t: 58, w: 9 }, { l: 50, t: 62, w: 9 },
];
const BADGE: Record<string, string> = { "Living with now": "bg-red text-white", Arriving: "bg-lime", Kept: "bg-sky", Swapped: "bg-pink", Returned: "border border-black bg-white" };

export default function Collection() {
  const items = useCollection();
  const [view, setView] = useState<"wall" | "list">("wall");
  return (
    <div className="px-5 pb-20 pt-10 md:px-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-[40px] md:text-[48px]">Pieces you have lived with</h1>
          <p className="text-[13px] text-muted">Click a piece to see its story</p>
        </div>
        <div className="flex gap-2" role="tablist">
          {(["wall", "list"] as const).map((v) => (
            <button key={v} role="tab" aria-selected={view === v} type="button" onClick={() => setView(v)}
              className={`rounded-full border border-black px-4 py-1 text-[13px] font-medium capitalize ${view === v ? "bg-black text-white" : ""}`}>{v}</button>
          ))}
        </div>
      </div>

      {view === "wall" ? (
        <div className="relative mt-8 hidden aspect-[1360/520] md:block">
          {items.slice(0, SPOTS.length).map((it, i) => {
            const a = getArtwork(it.slug)!, s = SPOTS[i];
            const [h, w] = a.size.replace(" cm", "").split(" × ").map(parseFloat);
            return (
              <Link key={it.slug} href={`/collection/${it.slug}`} className="group absolute flex flex-col items-center gap-3" style={{ left: `${s.l}%`, top: `${s.t}%`, width: `${s.w}%` }}>
                <div className="relative w-full border-[3px] border-[#6b4a2b] shadow-[0_10px_24px_rgba(0,0,0,0.2)] transition-transform group-hover:-translate-y-1" style={{ aspectRatio: `${w} / ${h}` }}>
                  <Image src={a.image} alt={a.title} fill sizes="240px" className="object-cover" />
                </div>
                {(it.status === "Living with now" || it.status === "Arriving") && <span className={`rounded-full px-3 py-1 text-[11px] ${BADGE[it.status]}`}>{it.status}</span>}
              </Link>
            );
          })}
        </div>
      ) : null}
      <ul className={`mt-8 flex flex-col ${view === "wall" ? "md:hidden" : ""}`}>
        {items.map((it) => {
          const a = getArtwork(it.slug)!;
          return (
            <li key={it.slug}>
              <Link href={`/collection/${it.slug}`} className="flex items-center gap-5 border-b border-line py-4 hover:bg-black/[0.03]">
                <div className="relative h-[90px] w-[72px] shrink-0"><Image src={a.image} alt="" fill sizes="72px" className="object-cover" /></div>
                <div className="flex-1">
                  <p className="text-[17px] font-semibold">{a.title}</p>
                  <p className="text-[13px] text-muted">{a.artist}</p>
                  <p className="text-[13px]">{it.status === "Kept" ? `Kept from ${it.when}` : `${it.when} · ${it.status}`}</p>
                </div>
                <span className={`hidden rounded-full px-3 py-1 text-[11px] sm:inline ${BADGE[it.status]}`}>{it.status}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Button href="/for-you" className="mt-8">Find your next piece</Button>
    </div>
  );
}
