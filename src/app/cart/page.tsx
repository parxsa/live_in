"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EmptyCart, OrderSummary, totals } from "@/components/checkout";
import { WishlistButton } from "@/components/ui";
import { HeartIcon } from "@/components/icons";
import { getArtwork, getGallery, inr, RENTAL_PERIODS } from "@/lib/data";
import { useStore } from "@/lib/store";

const PAIRS: [string, string][] = [["Echoes the greens", "the-dream"], ["Picks up the blues", "blue-horse-i"], ["Warm yellows to match", "wheat-field-with-cypresses"], ["Soft tones beside it", "water-lilies"], ["Another night scene", "cafe-terrace-at-night"]];

export default function Cart() {
  const router = useRouter();
  const { cart, removeFromCart, setMonths, toggleWishlist, wishlist, addToCart, user } = useStore();
  if (!cart.length) return <EmptyCart />;
  const t = totals(cart);
  const city = getGallery(getArtwork(cart[0].slug)!.gallery)!.city;
  const pairs = PAIRS.filter(([, s]) => !cart.some((c) => c.slug === s)).slice(0, 3);

  return (
    <div className="flex flex-col gap-10 px-5 pb-20 pt-10 md:px-10 lg:flex-row lg:gap-5">
      <div className="flex min-w-0 flex-1 flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium tracking-[0.08em] text-muted">CHECKOUT</p>
            <h1 className="font-display text-[44px]">Your cart</h1>
          </div>
          <p className="text-[13px] text-muted">{cart.length} {cart.length === 1 ? "piece" : "pieces"} · {city} delivery</p>
        </div>

        {cart.map((c) => {
          const a = getArtwork(c.slug)!, g = getGallery(a.gallery)!;
          return (
            <div key={c.slug} className="flex flex-col gap-5 border-[1.5px] border-black p-5 sm:flex-row">
              <Link href={`/art/${a.slug}`} className="relative h-[200px] w-[160px] shrink-0"><Image src={a.image} alt={a.title} fill sizes="160px" className="object-cover" /></Link>
              <div className="flex flex-1 flex-col gap-2">
                <div className="flex flex-wrap justify-between gap-2">
                  <div><p className="text-[19px] font-semibold">{a.title}</p><p className="text-[13px] text-muted">{a.artist}, {a.year}</p></div>
                  <div className="text-right"><p className="font-display text-[24px]">{inr(a.price)} / mo</p><p className="text-[12px] text-muted">Original value {inr(a.originalValue)}</p></div>
                </div>
                <p className="text-[13px] text-muted">From {g.name}, {g.city} · Verified gallery partner</p>
                <dl className="text-[14px]">
                  <div className="flex items-center gap-6 border-b border-line py-2">
                    <dt className="w-[180px] text-[13px] text-muted">Rental period</dt>
                    <dd>
                      <select value={c.months} onChange={(e) => setMonths(c.slug, +e.target.value)} aria-label="Rental period" className="bg-transparent outline-none">
                        {RENTAL_PERIODS.map((m) => <option key={m} value={m}>{m} months</option>)}
                      </select>
                    </dd>
                  </div>
                  <div className="flex gap-6 border-b border-line py-2"><dt className="w-[180px] text-[13px] text-muted">Delivery and installation</dt><dd>Included in your rent</dd></div>
                  <div className="flex gap-6 py-2"><dt className="w-[180px] text-[13px] text-muted">Pre-scheduled check-in</dt><dd>Every 3 months, included</dd></div>
                </dl>
                <div className="flex gap-5 text-[12px] font-medium">
                  <button type="button" className="flex items-center gap-1 hover:underline" onClick={() => { if (!wishlist.includes(c.slug)) toggleWishlist(c.slug); removeFromCart(c.slug); }}>
                    <HeartIcon className="size-4" /> Move to wishlist
                  </button>
                  <button type="button" className="text-muted hover:underline" onClick={() => removeFromCart(c.slug)}>Remove</button>
                </div>
              </div>
            </div>
          );
        })}

        <div className="mt-6">
          <p className="text-[11px] font-medium tracking-[0.08em] text-muted">PAIRS WELL WITH</p>
          <h2 className="font-display text-[28px]">Pieces that sit well beside it</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {pairs.map(([why, s]) => {
              const a = getArtwork(s)!;
              return (
                <div key={s} className="flex flex-col border-[1.5px] border-black">
                  <Link href={`/art/${s}`} className="relative h-[220px]"><Image src={a.image} alt={a.title} fill sizes="300px" className="object-cover" /></Link>
                  <div className="flex flex-col gap-1 p-3">
                    <span className="self-start bg-pink px-2 py-[2px] text-[11px]">{why}</span>
                    <p className="text-[14px] font-semibold">{a.title}</p>
                    <p className="text-[12px] text-muted">{a.artist}</p>
                    <p className="text-[14px] font-semibold">{inr(a.price)} / mo</p>
                    <div className="mt-1 flex items-center justify-between">
                      <button type="button" onClick={() => addToCart(s, 3)} disabled={a.available === false}
                        className="rounded-full bg-black px-4 py-[7px] text-[12px] font-medium text-white disabled:opacity-40">Add to cart</button>
                      <WishlistButton slug={s} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <OrderSummary cart={cart} showItems={false}>
        <p className="text-[12px] text-muted">Then {inr(t.rent)} a month, billed monthly. Your deposit comes back after a clean return check.</p>
        <p className="bg-lime px-3 py-3 text-[12px]">Every month you rent earns loyalty points, which count toward your next tier.</p>
        <button type="button" onClick={() => router.push(user ? "/checkout/delivery" : "/signup?next=/checkout/delivery")}
          className="w-full rounded-full bg-black py-[14px] text-[15px] font-medium text-white hover:bg-[#2b2b2b]">Pay and rent</button>
        <p className="text-center text-[11px] text-muted">By renting you agree to the <Link href="/terms" className="underline">rental terms</Link> and the deposit policy.</p>
      </OrderSummary>
    </div>
  );
}
