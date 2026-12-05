"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Chip } from "@/components/ui";
import { field } from "@/components/checkout";
import { getArtwork, getGallery, galleries, inr } from "@/lib/data";
import { useStore } from "@/lib/store";

const DATES = ["Mon 14", "Tue 15", "Wed 16", "Thu 17", "Fri 18", "Sat 19"];
const SLOTS = ["Morning, 9 to 12", "Afternoon, 12 to 4", "Evening, 4 to 7"];

export default function BookVisit() {
  const router = useRouter();
  const { wishlist } = useStore();
  const [gallerySlug, setGallerySlug] = useState(galleries[0].slug);
  const [extra, setExtra] = useState<string | null>(null);
  const [date, setDate] = useState("Sat 19");
  const [slot, setSlot] = useState(SLOTS[1]);
  const [note, setNote] = useState("");
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("gallery")) setGallerySlug(p.get("gallery")!);
    setExtra(p.get("art"));
  }, []);
  const g = getGallery(gallerySlug) ?? galleries[0];
  const shortlist = [...new Set([extra, ...wishlist].filter(Boolean) as string[])].slice(0, 4);
  const list = shortlist.length ? shortlist : ["two-tahitian-women", "wheat-field-with-cypresses", "blue-horse-i"];

  const book = () => {
    sessionStorage.setItem("live_in.visit", JSON.stringify({ gallery: g.slug, date, slot, note }));
    router.push("/book-visit/booked");
  };

  return (
    <div className="flex flex-col gap-10 px-5 pb-20 pt-8 md:px-10 lg:flex-row lg:justify-between">
      <div className="flex max-w-[720px] flex-1 flex-col gap-4">
        <button type="button" onClick={() => router.back()} className="self-start text-[13px] font-medium hover:underline">← Back</button>
        <label className="text-[11px] font-medium tracking-[0.08em] text-muted">
          <select value={g.slug} onChange={(e) => setGallerySlug(e.target.value)} aria-label="Gallery" className="bg-transparent uppercase outline-none">
            {galleries.map((x) => <option key={x.slug} value={x.slug}>{x.name} · {x.city}</option>)}
          </select>
        </label>
        <h1 className="font-display text-[36px] md:text-[48px]">See it in person.</h1>
        <p className="text-[13px] font-medium">Date, December 2026</p>
        <div className="flex flex-wrap gap-2">{DATES.map((d) => <Chip key={d} selected={date === d} onClick={() => setDate(d)}>{d}</Chip>)}</div>
        <p className="text-[13px] font-medium">Time slot</p>
        <div className="flex flex-wrap gap-2">{SLOTS.map((s) => <Chip key={s} selected={slot === s} onClick={() => setSlot(s)}>{s}</Chip>)}</div>
        <label className="flex flex-col gap-1 text-[13px] font-medium">Anything you want to see?
          <input className={field} placeholder="Optional" value={note} onChange={(e) => setNote(e.target.value)} /></label>
        <button type="button" onClick={book} className="self-start rounded-full bg-black px-6 py-3 text-[14px] font-medium text-white">Book visit</button>
      </div>
      <aside className="h-fit w-full border-[1.5px] border-black p-5 lg:w-[380px]">
        <h2 className="font-display text-[24px]">Your shortlist</h2>
        <ul className="mt-4 flex flex-col gap-4">
          {list.map((s) => {
            const a = getArtwork(s)!;
            return (
              <li key={s} className="flex gap-3">
                <div className="relative h-[60px] w-[46px] shrink-0"><Image src={a.image} alt="" fill sizes="46px" className="object-cover" /></div>
                <div><p className="text-[14px] font-semibold">{a.title}</p><p className="text-[12px] text-muted">{inr(a.price)} / mo</p></div>
              </li>
            );
          })}
        </ul>
        <Link href="/wishlist" className="mt-5 inline-flex rounded-full border border-black px-4 py-2 text-[13px] font-medium">Edit wishlist</Link>
      </aside>
    </div>
  );
}
