"use client";
import { Button } from "@/components/ui";
import { EmptyCart } from "@/components/checkout";
import { getArtwork } from "@/lib/data";
import { useOrder } from "@/lib/useOrder";

const PREP: [string, string][] = [
  ["Clear the wall", "Pick a spot away from direct sun and damp."],
  ["Be home", "Handlers check the condition with you."],
  ["Scan the tag", "The tag on the frame starts your rental and unlocks the story."],
];

export default function Confirmed() {
  const order = useOrder();
  if (!order) return <EmptyCart />;
  const arts = order.items.map((i) => getArtwork(i.slug)!);
  const titles = arts.map((a) => a.title).join(" and ");
  const points = arts.reduce((n, a) => n + Math.round(a.price / 100), 0);
  return (
    <>
      <section className="bg-lime px-5 py-16 md:px-10">
        <p className="text-[11px] font-medium tracking-[0.08em]">ORDER CONFIRMED · {order.id}</p>
        <h1 className="mt-3 font-display text-[48px] md:text-[64px]">It’s coming home.</h1>
        <p className="mt-3 max-w-[560px] text-[16px]">
          {titles} {arts.length > 1 ? "arrive" : "arrives"} {order.slot}. You earn {points} live_in insider points with this rental.
        </p>
        <div className="mt-6 flex gap-3">
          <Button href={`/track?order=${order.id}`}>Track delivery</Button>
          <Button href="/account" variant="white" className="!font-medium">My account</Button>
        </div>
      </section>
      <section className="px-5 py-14 md:px-10">
        <h2 className="font-display text-[32px]">Before it arrives</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {PREP.map(([t, d]) => (
            <div key={t} className="border-[1.5px] border-black p-5">
              <p className="text-[17px] font-semibold">{t}</p>
              <p className="mt-2 text-[14px]">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
