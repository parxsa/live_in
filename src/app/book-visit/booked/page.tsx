"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui";
import { getGallery } from "@/lib/data";

const DAY: Record<string, string> = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday" };

export default function VisitBooked() {
  const [v, setV] = useState({ gallery: "studio-meler", date: "Sat 19", slot: "Afternoon, 12 to 4" });
  useEffect(() => { const s = sessionStorage.getItem("live_in.visit"); if (s) setV(JSON.parse(s)); }, []);
  const g = getGallery(v.gallery)!;
  const [dow] = v.date.split(" ");
  return (
    <section className="bg-pink px-5 py-20 md:px-10">
      <p className="text-[11px] font-medium tracking-[0.08em]">VISIT BOOKED</p>
      <h1 className="mt-3 font-display text-[48px] md:text-[64px]">See you {DAY[dow]}.</h1>
      <p className="mt-3 text-[17px]">{v.date} Dec, {v.slot.split(", ")[1]} at {g.name}, {g.city}.</p>
      <div className="mt-6 flex gap-3">
        <Button href={`/galleries/${g.slug}`}>About {g.name}</Button>
        <Button href="/browse" variant="white" className="!font-medium">Keep browsing</Button>
      </div>
    </section>
  );
}
