"use client";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@/components/ui";
import { getArtwork } from "@/lib/data";
import { useRented } from "@/lib/useRented";

function Booked({ slug }: { slug: string }) {
  const { art } = useRented(slug);
  const q = useSearchParams();
  const swap = q.get("type") === "swap";
  const next = swap ? getArtwork(q.get("to") ?? "") : undefined;
  const day = q.get("day") ?? (swap ? "Wed 16 Dec" : "Mon 14 Dec");
  return (
    <section className={`flex flex-col items-start gap-5 px-5 py-16 md:flex-row md:items-center md:gap-14 md:px-10 ${swap ? "bg-lime" : "bg-sky"}`}>
      <div className="relative h-[300px] w-[240px] shrink-0 border-[3px] border-white">
        <Image src={(next ?? art).image} alt={(next ?? art).title} fill sizes="240px" className="object-cover" />
      </div>
      <div className="flex flex-col items-start gap-4">
        <p className="text-[11px] font-medium tracking-[0.04em]">{swap ? "SWAP BOOKED" : "PICKUP BOOKED"}</p>
        <h1 className="font-display text-[48px] leading-none md:text-[72px]">{swap ? "One visit. New wall." : "All set."}</h1>
        <p className="max-w-[460px] text-[15px]">
          {swap ? `Your new piece${next ? `, ${next.title},` : ""} goes up and ${art.title} goes home on ${day}, 12 to 4.` : `Handlers collect ${art.title} on ${day}, 12 to 4. Deposit is released after the condition check.`}
        </p>
        <div className="flex gap-2">
          <Button href="/collection">My collection</Button>
          <Button href={swap ? "/track" : "/for-you"} variant="outline" className="!font-medium">{swap ? "Track the visit" : "Find your next piece"}</Button>
        </div>
      </div>
    </section>
  );
}

export function View({ slug }: { slug: string }) {
  return <Suspense><Booked slug={slug} /></Suspense>;
}
