"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui";
import { artworks, getArtwork } from "@/lib/data";
import { useStore } from "@/lib/store";

const PINS = ["impression-sunrise", "blue-horse-i", "starry-night-over-the-rhone", "composition-vii", "wheat-field-with-cypresses", "sunflowers",
  "the-dream", "the-yellow-house", "water-lilies", "the-kiss", "the-port-of-saint-tropez", "two-tahitian-women", "cafe-terrace-at-night", "green-field"];

type Profile = { name: string; body: string; tags: string[]; fits: (slug: string) => number };
const PROFILES: Profile[] = [
  { name: "Painterly light", body: "You like loose brushwork, strong light and landscapes that feel lived in.", tags: ["Impressionistic", "Plein air", "Landscape", "Warm palette"],
    fits: (s) => ["wheat-field-with-cypresses", "green-field", "impression-sunrise", "water-lilies", "the-port-of-saint-tropez", "the-yellow-house", "sunflowers"].includes(s) ? 1 : 0 },
  { name: "After dark", body: "You are drawn to evenings, lamplight and deep blues that glow when the lights go down.", tags: ["Night scenes", "Deep blues", "Post-Impressionism", "Moody"],
    fits: (s) => ["starry-night-over-the-rhone", "cafe-terrace-at-night", "the-dream", "impression-sunrise"].includes(s) ? 1 : 0 },
  { name: "Loud colour", body: "You like work that takes over a wall: bold colour, movement and shapes that won’t sit still.", tags: ["Expressionist", "Abstract", "Saturated", "Big walls"],
    fits: (s) => ["blue-horse-i", "composition-vii", "sunflowers", "the-kiss"].includes(s) ? 1 : 0 },
  { name: "Quiet figures", body: "You like people and stories in paintings, with flat colour and a dreamlike calm.", tags: ["Figurative", "Symbolism", "Pattern", "Gold and green"],
    fits: (s) => ["two-tahitian-women", "the-dream", "the-kiss"].includes(s) ? 1 : 0 },
];

export default function Quiz() {
  const { setTasteProfile } = useStore();
  const [pinned, setPinned] = useState<string[]>(["impression-sunrise", "starry-night-over-the-rhone", "wheat-field-with-cypresses", "sunflowers", "the-yellow-house", "water-lilies"]);
  const [result, setResult] = useState<Profile | null>(null);
  const resultRef = useRef<HTMLElement>(null);
  const toggle = (s: string) => setPinned((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const analyse = () => {
    const best = [...PROFILES].sort((a, b) => pinned.reduce((n, s) => n + b.fits(s), 0) - pinned.reduce((n, s) => n + a.fits(s), 0))[0];
    setResult(best);
    setTasteProfile([best.name, ...best.tags]);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  };
  const matches = useMemo(() => {
    if (!result) return [];
    const pool = artworks.filter((a) => !pinned.includes(a.slug));
    const ranked = pool.map((a) => ({ a, f: result.fits(a.slug) })).sort((x, y) => y.f - x.f);
    return ranked.slice(0, 3);
  }, [result, pinned]);

  return (
    <>
      <section className="px-5 pb-14 pt-8 md:px-10">
        <div className="flex gap-2">
          <span className="rounded-full border border-black px-3 py-1 text-[11px] font-medium">Taste quiz</span>
          <span className="rounded-full bg-black px-3 py-1 text-[11px] font-medium text-white">Step 1 of 2 · Pin what you like</span>
        </div>
        <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h1 className="font-display text-[56px] leading-[0.95] tracking-[-0.03em] md:text-[104px]">What are you<br />drawn to?</h1>
          <p className="max-w-[320px] text-[14px]">Pin the art styles that catch your eye. Pin at least six. We read your board, tell you what you like and how to describe it.</p>
        </div>
        <div className="mt-8 flex flex-col gap-6 lg:flex-row">
          <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-3 lg:max-h-[640px] lg:grid-cols-4 lg:overflow-y-auto lg:border-l-4 lg:border-black lg:pl-2">
            {PINS.map((s) => {
              const on = pinned.includes(s);
              const title = getArtwork(s)?.title ?? "The Kiss";
              return (
                <button key={s} type="button" onClick={() => toggle(s)} aria-pressed={on} aria-label={`${on ? "Unpin" : "Pin"} ${title}`}
                  className="group relative aspect-[84/100] border-[3px] border-black">
                  <Image src={`/img/art/${s}.jpg`} alt="" fill sizes="200px" className="object-cover" />
                  <span className={`absolute right-2 top-2 flex size-6 items-center justify-center rounded-full text-[14px] font-bold ${on ? "bg-red text-white" : "bg-white text-black group-hover:bg-black group-hover:text-white"}`}>
                    {on ? "✓" : "+"}
                  </span>
                </button>
              );
            })}
          </div>
          <aside className="flex h-fit w-full flex-col gap-4 bg-pink p-5 lg:w-[400px]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[32px]">Your board</h2>
              <span className="rounded-full bg-black px-3 py-1 text-[11px] text-white">{pinned.length} pinned</span>
            </div>
            <div className="grid min-h-[100px] grid-cols-3 gap-2">
              {pinned.map((s) => (
                <button key={s} type="button" onClick={() => toggle(s)} className="relative aspect-[4/3]" aria-label="Unpin">
                  <Image src={`/img/art/${s}.jpg`} alt="" fill sizes="120px" className="object-cover" />
                </button>
              ))}
            </div>
            <div className="h-[6px] w-full bg-white" aria-hidden>
              <div className="h-full bg-red transition-all" style={{ width: `${Math.min(100, (pinned.length / 6) * 100)}%` }} />
            </div>
            <Button onClick={analyse} disabled={pinned.length < 6} className="self-start">
              {pinned.length < 6 ? `Pin ${6 - pinned.length} more` : "Analyse my board →"}
            </Button>
          </aside>
        </div>
      </section>

      {result && (
        <section ref={resultRef} className="scroll-mt-20 bg-[#0f4a42] px-5 py-14 text-white md:px-10">
          <span className="rounded-full border border-white px-3 py-1 text-[11px]">Step 2 of 2 · What we read from your board</span>
          <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:justify-between">
            <div className="flex max-w-[520px] flex-col gap-4">
              <p className="text-[12px] text-pink">Your taste</p>
              <h2 className="font-display text-[56px] leading-none md:text-[80px]">{result.name}</h2>
              <p className="text-[17px]">{result.body}</p>
              <div className="flex flex-wrap gap-2">{result.tags.map((t) => <span key={t} className="rounded-full border border-white px-3 py-1 text-[12px]">{t}</span>)}</div>
              <div className="mt-2 flex gap-3">
                <Button href="/for-you" className="!bg-orange !text-black">See art that matches →</Button>
                <Button variant="outline" onClick={() => { setResult(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="!border-white !text-white !font-medium">Retake quiz</Button>
              </div>
            </div>
            <div className="flex-1 lg:max-w-[640px]">
              <p className="text-[12px] text-pink">Pieces that match</p>
              <div className="mt-3 grid grid-cols-3 gap-4">
                {matches.map(({ a, f }) => (
                  <Link key={a.slug} href={`/art/${a.slug}`} className="flex flex-col gap-2">
                    <div className="relative aspect-[3/4]"><Image src={a.image} alt={a.title} fill sizes="200px" className="object-cover" /></div>
                    <p className="text-[14px] font-semibold">{a.title}</p>
                    <span className={`self-start rounded-full px-2 py-[2px] text-[11px] ${f ? "bg-orange text-black" : "border border-white"}`}>{f ? "Strong match" : "Close match"}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
