"use client";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getArtwork, inr } from "@/lib/data";
import type { CartItem } from "@/lib/store";

export const GST = 0.18;
export function totals(cart: CartItem[]) {
  const rent = cart.reduce((n, c) => n + (getArtwork(c.slug)?.price ?? 0), 0);
  const deposit = rent * 3;
  const tax = Math.round(rent * GST);
  return { rent, deposit, tax, due: rent + deposit + tax };
}

export function Steps({ step }: { step: 1 | 2 | 3 }) {
  const steps = ["Delivery", "ID and payment", "Done"];
  return (
    <ol className="flex flex-wrap gap-2" aria-label="Checkout steps">
      {steps.map((s, i) => (
        <li key={s} aria-current={step === i + 1 ? "step" : undefined}
          className={`rounded-full border border-black px-3 py-1 text-[12px] font-medium ${step === i + 1 ? "bg-black text-white" : ""}`}>
          {i + 1} {s}
        </li>
      ))}
    </ol>
  );
}

export function OrderSummary({ cart, children, showItems = true }: { cart: CartItem[]; children?: ReactNode; showItems?: boolean }) {
  const t = totals(cart);
  const rows: [string, number][] = [["First month’s rent", t.rent], ["Refundable deposit", t.deposit], ["Service tax (GST on rent)", t.tax]];
  return (
    <aside className="h-fit w-full border-[1.5px] border-black lg:w-[400px]">
      <h2 className="border-b-[1.5px] border-black bg-pink px-5 py-4 font-display text-[26px]">Order summary</h2>
      <div className="flex flex-col gap-4 p-5">
        {showItems && cart.map((c) => {
          const a = getArtwork(c.slug)!;
          return (
            <div key={c.slug} className="flex items-center gap-3">
              <div className="relative h-[60px] w-[46px] shrink-0"><Image src={a.image} alt="" fill sizes="46px" className="object-cover" /></div>
              <div><p className="text-[14px] font-semibold">{a.title}</p><p className="text-[12px] text-muted">{a.artist} · {c.months} months</p></div>
            </div>
          );
        })}
        <dl className="flex flex-col">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-line py-3 text-[14px]"><dt>{k}</dt><dd>{inr(v)}</dd></div>
          ))}
          <div className="flex items-baseline justify-between pt-4"><dt className="text-[16px] font-semibold">Due today</dt><dd className="font-display text-[28px]">{inr(t.due)}</dd></div>
        </dl>
        {children}
      </div>
    </aside>
  );
}

export function EmptyCart() {
  return (
    <div className="px-5 pb-28 pt-12 md:px-10">
      <p className="text-[12px] font-medium tracking-[0.08em] text-muted">CHECKOUT</p>
      <h1 className="mt-2 font-display text-[44px] md:text-[56px]">Your cart is empty.</h1>
      <p className="mt-2 text-[17px]">Your walls are waiting.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/browse" className="rounded-full bg-black px-5 py-[11px] text-[15px] font-semibold text-white">Browse art</Link>
        <Link href="/hotlist" className="rounded-full border border-black px-5 py-[11px] text-[15px] font-medium">See the hotlist</Link>
      </div>
    </div>
  );
}

export const field = "w-full border border-black px-4 py-3 text-[15px] outline-none placeholder:text-muted focus:ring-2 focus:ring-black/20";
export const label = "text-[12px] font-medium";
