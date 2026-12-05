"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Chip } from "@/components/ui";
import { getArtwork, inr } from "@/lib/data";
import { useRented } from "@/lib/useRented";

const OPTIONS: [string, string][] = [["green-field", "Painted landscape"], ["wheat-field-with-cypresses", "Plein air"], ["the-yellow-house", "Warm palette"], ["water-lilies", "Calm light"]];
const DAYS = ["Mon 14 Dec", "Tue 15 Dec", "Wed 16 Dec", "Thu 17 Dec"];

export function View({ slug }: { slug: string }) {
  const { art } = useRented(slug);
  const router = useRouter();
  const opts = OPTIONS.filter(([s]) => s !== art.slug);
  const [pick, setPick] = useState(opts[0][0]);
  const [day, setDay] = useState(DAYS[2]);
  return (
    <section className="px-5 py-10 md:px-10">
      <Link href={`/collection/${art.slug}/decide`} className="text-[13px]">← Back</Link>
      <p className="mt-4 text-[11px] font-medium tracking-[0.04em] text-muted">SWAP</p>
      <h1 className="mt-1 font-display text-[40px] md:text-[48px]">Pick what comes next.</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" role="radiogroup" aria-label="New piece">
        {opts.map(([s, tag]) => {
          const a = getArtwork(s)!;
          const on = pick === s, off = a.available === false;
          return (
            <button key={s} type="button" role="radio" aria-checked={on} disabled={off} onClick={() => setPick(s)}
              className={`flex flex-col gap-2 p-2 text-left ${on ? "outline-3 outline-black" : "outline outline-1 outline-transparent hover:outline-line"} disabled:opacity-50`}>
              <div className="relative h-[280px] w-full"><Image src={a.image} alt={a.title} fill sizes="320px" className="object-cover" /></div>
              <span className="self-start rounded-full bg-pink px-2 py-[2px] text-[11px]">{tag}</span>
              <span className="text-[16px] font-semibold">{a.title}</span>
              <span className="text-[13px] text-muted">{a.artist}</span>
              <span className="text-[13px]">{off ? "Not available right now" : `${inr(a.price)} / mo`}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-10 flex flex-col gap-3">
        <p className="text-[13px] font-medium">Swap visit</p>
        <div className="flex flex-wrap gap-2">{DAYS.map((d) => <Chip key={d} selected={day === d} onClick={() => setDay(d)}>{d}</Chip>)}</div>
        <p className="text-[12px] text-muted">Handlers bring {getArtwork(pick)!.title} and take {art.title} home in the same visit, 12 to 4.</p>
        <Button className="self-start" onClick={() => router.push(`/collection/${art.slug}/booked?type=swap&to=${pick}&day=${encodeURIComponent(day)}`)}>Book the swap</Button>
      </div>
    </section>
  );
}
