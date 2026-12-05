"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui";
import { HeartIcon } from "@/components/icons";
import { type Artwork, getArtwork, inr, tagsFor } from "@/lib/data";
import { useStore } from "@/lib/store";

// Suggestions shown in the thumbnail strip, as in the prototype's 14a/14b/14c screens.
const SUGGESTED = ["two-tahitian-women", "wheat-field-with-cypresses", "blue-horse-i"];

function why(a: Artwork) {
  const t = tagsFor(a.slug);
  const tone = t.colours.includes("sky") || t.colours.includes("pink") ? "Soft tones" : t.colours.includes("orange") ? "Warm colours" : "Deep colours";
  return `${tone} that sit well with a pale wall.`;
}

export function ArView({ art }: { art: Artwork }) {
  const router = useRouter();
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const [room, setRoom] = useState<string | null>(null);
  const [pos, setPos] = useState({ x: 41, y: 12 }); // % of the stage
  const [scale, setScale] = useState(1);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const saved = wishlist.includes(art.slug);
  const [h, w] = art.size.replace(" cm", "").split(" × ").map(parseFloat);
  const widthPct = Math.min(30, (w / 94) * 13) * scale; // Two Tahitian Women (94 cm tall) fills ~13% of the wall width

  useEffect(() => { setRoom(sessionStorage.getItem("live_in.room")); }, []);

  const onMove = (e: React.PointerEvent) => {
    if (!drag.current || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    setPos({
      x: Math.max(0, Math.min(95, drag.current.px + ((e.clientX - drag.current.x) / r.width) * 100)),
      y: Math.max(0, Math.min(90, drag.current.py + ((e.clientY - drag.current.y) / r.height) * 100)),
    });
  };

  const suggestions = SUGGESTED.includes(art.slug) ? SUGGESTED : [art.slug, ...SUGGESTED.slice(0, 2)];

  return (
    <div>
      <div ref={stage} className="relative h-[560px] w-full touch-none select-none overflow-hidden md:h-[760px]" onPointerMove={onMove} onPointerUp={() => (drag.current = null)} onPointerLeave={() => (drag.current = null)}>
        {room ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={room} alt="Your room" className="absolute inset-0 size-full object-cover" />
        ) : (
          <Image src="/img/art/room.png" alt="A bright bedroom with a pale wall" fill priority sizes="100vw" className="object-cover" />
        )}
        <div
          role="img" aria-label={`${art.title} previewed on your wall. Drag to move.`}
          className="absolute cursor-grab border-[6px] border-black shadow-[0_18px_32px_rgba(0,0,0,0.3)] active:cursor-grabbing"
          style={{ left: `${pos.x}%`, top: `${pos.y}%`, width: `${widthPct}%`, aspectRatio: `${w} / ${h}` }}
          onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y }; }}
        >
          <Image src={art.image} alt="" fill sizes="400px" className="pointer-events-none object-cover" draggable={false} />
        </div>

        <Link href="/scan" className="absolute left-5 top-5 rounded-full border border-black bg-white px-4 py-2 text-[14px] font-medium hover:bg-black hover:text-white">← Rescan</Link>
        <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[13px] font-medium">
          <button type="button" aria-label="Smaller" onClick={() => setScale((s) => Math.max(0.5, s - 0.1))} className="size-7 rounded-full border border-black">−</button>
          <span>Size</span>
          <button type="button" aria-label="Bigger" onClick={() => setScale((s) => Math.min(2, s + 0.1))} className="size-7 rounded-full border border-black">+</button>
        </div>

        <div className="absolute bottom-4 left-5 flex gap-2 bg-white p-2">
          {suggestions.map((s) => {
            const a = getArtwork(s)!;
            return (
              <button key={s} type="button" onClick={() => router.replace(`/ar/${s}`)} aria-label={a.title} aria-current={s === art.slug}
                className={`relative h-[62px] w-[48px] md:h-[84px] md:w-[66px] ${s === art.slug ? "outline-[3px] outline-red outline" : ""}`}>
                <Image src={a.image} alt="" fill sizes="66px" className="object-cover" />
              </button>
            );
          })}
        </div>

        <div className="absolute bottom-24 right-5 flex w-[290px] flex-col gap-2 border border-black bg-white p-5 md:bottom-auto md:right-6 md:top-[42%] md:w-[340px]">
          <p className="text-[12px] text-muted">Lives well with your room</p>
          <p className="font-display text-[26px] leading-tight">{art.title}</p>
          <p className="text-[14px]">{art.artist} · {inr(art.price)} / mo</p>
          <p className="text-[12px] text-muted">Original value {inr(art.originalValue)}</p>
          <p className="text-[13px]">{why(art)}</p>
          <div className="mt-1 flex gap-2">
            <Button href={`/art/${art.slug}`} size="sm" className="!px-5 !py-[10px]">View piece</Button>
            <button type="button" onClick={() => toggleWishlist(art.slug)} aria-pressed={saved}
              className="flex items-center gap-2 rounded-full border border-black px-4 py-[8px] text-[14px] font-medium">
              <HeartIcon filled={saved} className="size-4" /> {saved ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 px-5 py-6 md:px-5">
        <Button onClick={() => { addToCart(art.slug, 3); router.push("/cart"); }} disabled={art.available === false}>Rent this piece</Button>
        <Button href={`/book-visit?gallery=${art.gallery}&art=${art.slug}`} variant="outline" className="!font-medium">See it in person first</Button>
        <Button href="/browse" variant="outline" className="!font-medium">Keep browsing</Button>
      </div>
    </div>
  );
}
