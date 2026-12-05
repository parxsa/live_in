"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Chip } from "@/components/ui";
import { inr } from "@/lib/data";
import { useRented } from "@/lib/useRented";

export function View({ slug }: { slug: string }) {
  const { art, gallery } = useRented(slug);
  const router = useRouter();
  const [pay, setPay] = useState("UPI");
  const rows: [string, string][] = [["Original value", inr(art.originalValue)], ["Insider points discount", "Confirmed by gallery"], ["Refundable deposit already held", inr(art.price * 3)]];
  return (
    <section className="flex flex-col gap-10 px-5 py-10 md:flex-row md:px-10">
      <div className="flex flex-1 flex-col gap-3">
        <Link href={`/collection/${art.slug}`} className="text-[13px]">← Back</Link>
        <p className="text-[11px] font-medium tracking-[0.04em] text-muted">MAKE IT YOURS</p>
        <h1 className="font-display text-[40px] leading-tight md:text-[44px]">Buy {art.title}.</h1>
        <p className="text-[14px]">It is already home. Nothing has to move.</p>
        <dl className="mt-3 max-w-[440px]">
          {rows.map(([k, v]) => <div key={k} className="flex justify-between py-3 text-[13px]"><dt>{k}</dt><dd className="font-semibold">{v}</dd></div>)}
        </dl>
        <p className="text-[11px] text-muted">{gallery.name} confirms the final price before you are charged.</p>
        <p className="mt-2 text-[12px] font-medium">Pay with</p>
        <div className="flex gap-2">{["UPI", "Card", "Net banking"].map((p) => <Chip key={p} selected={pay === p} onClick={() => setPay(p)}>{p}</Chip>)}</div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button onClick={() => router.push(`/collection/${art.slug}/yours`)}>Request final price and buy</Button>
          <Button href="/tiers" variant="outline" className="!font-medium">How points work</Button>
        </div>
      </div>
      <div className="relative h-[340px] w-full max-w-[262px] self-start border-[3px] border-[#6b4a2b] md:h-[340px]">
        <Image src={art.image} alt={art.title} fill sizes="262px" className="object-cover" />
      </div>
    </section>
  );
}
