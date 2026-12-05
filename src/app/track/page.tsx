"use client";
import Image from "next/image";
import { Button } from "@/components/ui";
import { getArtwork, getGallery } from "@/lib/data";
import { useOrder } from "@/lib/useOrder";

export default function Track() {
  const order = useOrder();
  if (!order) {
    return (
      <div className="px-5 pb-28 pt-12 md:px-10">
        <h1 className="font-display text-[44px]">No deliveries on the way.</h1>
        <p className="mt-2 text-[17px]">When you rent a piece, you can follow it here.</p>
        <Button href="/browse" className="mt-6">Browse art</Button>
      </div>
    );
  }
  const a = getArtwork(order.items[0].slug)!;
  const g = getGallery(a.gallery)!;
  const placed = new Date(order.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  const [day, hours] = order.slot.split(", ");
  const steps: [string, string, boolean][] = [
    ["Order confirmed", placed, true],
    [`Condition report at ${g.name}`, "Photographed before it leaves", false],
    ["Out for delivery", day, false],
    ["Delivered and hung", hours ?? "", false],
  ];
  return (
    <div className="flex flex-col gap-10 px-5 pb-20 pt-10 md:px-10 lg:flex-row lg:justify-between">
      <div className="flex flex-col gap-6">
        <p className="text-[11px] font-medium tracking-[0.08em] text-muted">YOUR ORDER · {order.id}</p>
        <h1 className="font-display text-[36px] md:text-[48px]">{a.title}{order.items.length > 1 ? ` and ${order.items.length - 1} more` : ""} {order.items.length > 1 ? "are" : "is"} on its way.</h1>
        <ol className="relative flex flex-col gap-6 border-l border-line pl-6">
          {steps.map(([t, d, done]) => (
            <li key={t} className="relative">
              <span className={`absolute -left-[31px] top-1 size-3 rounded-full border border-black ${done ? "border-red bg-red" : "bg-white"}`} />
              <p className="text-[15px] font-semibold">{t}</p>
              <p className="text-[12px] text-muted">{d}</p>
            </li>
          ))}
        </ol>
        <div className="flex gap-3">
          <Button href="/checkout/delivery" variant="outline" size="sm" className="!font-medium">Change slot</Button>
          <Button href="/help#contact" variant="outline" size="sm" className="!font-medium">Need help?</Button>
        </div>
      </div>
      <div className="relative h-[420px] w-full max-w-[330px] shrink-0 border-[3px] border-[#6b4a2b] lg:mr-24">
        <Image src={a.image} alt={a.title} fill sizes="330px" className="object-cover" />
      </div>
    </div>
  );
}
