"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui";
import { getArtwork, inr } from "@/lib/data";
import { tierFor, TIERS } from "@/lib/content";
import { useStore } from "@/lib/store";
import { useCollection } from "@/lib/useCollection";

export default function Account() {
  const { user, orders, signOut } = useStore();
  const items = useCollection();
  if (!user)
    return (
      <section className="flex flex-col items-start gap-4 px-5 py-24 md:px-10">
        <p className="text-[11px] font-medium tracking-[0.04em] text-muted">MY ACCOUNT</p>
        <h1 className="font-display text-[48px]">Log in to see your account.</h1>
        <div className="flex gap-2"><Button href="/login?next=/account">Log in</Button><Button href="/signup" variant="olive">Start renting</Button></div>
      </section>
    );
  const now = items.find((i) => i.status === "Living with now") ?? items[0];
  const art = getArtwork(now.slug)!;
  const tier = tierFor(user.points), next = TIERS[tier.n];
  const latest = orders.at(-1);
  const pick = getArtwork("green-field")!;
  return (
    <section className="px-5 pb-20 pt-10 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium tracking-[0.04em] text-muted">MY ACCOUNT</p>
          <h1 className="font-display text-[48px] md:text-[64px]">Hi, {user.name.split(" ")[0]}.</h1>
          <p className="text-[14px]">Everything you are living with, in one place.</p>
        </div>
        <button type="button" onClick={signOut} className="text-[13px] font-medium hover:underline">Log out</button>
      </div>

      <h2 className="mt-10 text-[13px] font-semibold">Overview</h2>
      <div className="mt-3 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Link href={`/collection/${art.slug}`} className="flex gap-5 border-[1.5px] border-black p-4 hover:bg-black/[0.03]">
          <div className="relative h-[160px] w-[124px] shrink-0"><Image src={art.image} alt={art.title} fill sizes="124px" className="object-cover" /></div>
          <div className="flex flex-col gap-1">
            <span className="self-start rounded-full bg-red px-3 py-1 text-[11px] text-white">● {now.status}</span>
            <p className="mt-1 text-[20px] font-semibold">{art.title}</p>
            <p className="text-[13px]">{inr(art.price)} / mo · rented since {now.since} · renews every 3 months</p>
            <p className="mt-auto text-[12px] text-muted">Next visit: Sat 12 Dec, condition check and cleaning</p>
          </div>
        </Link>
        <Link href="/tiers" className={`flex flex-col gap-2 p-5 ${tier.color}`}>
          <p className="text-[13px] font-semibold">live_in {tier.name}</p>
          <p className="font-display text-[56px] leading-none">{user.points}</p>
          <p className="text-[12px]">points earned</p>
          {next && (
            <>
              <div className="h-2 w-full bg-white/60"><div className="h-full bg-black" style={{ width: `${Math.min(100, ((user.points - tier.min) / (next.min - tier.min)) * 100)}%` }} /></div>
              <p className="text-[12px]">{next.min - user.points} more points to become a live_in {next.name}</p>
            </>
          )}
          <p className="text-[11px] text-black/60">Your {user.points} points expire on 31 Dec 2027</p>
        </Link>
      </div>

      <div className="mt-10 flex items-center justify-between"><h2 className="text-[13px] font-semibold">What you have lived with</h2><Link href="/collection" className="text-[13px] font-medium hover:underline">See all →</Link></div>
      <div className="mt-3 flex gap-3 overflow-x-auto">
        {items.map((i) => {
          const a = getArtwork(i.slug)!;
          return (
            <Link key={i.slug} href={`/collection/${i.slug}`} className="flex w-[150px] shrink-0 flex-col gap-1">
              <div className="relative h-[180px] w-full"><Image src={a.image} alt={a.title} fill sizes="150px" className="object-cover" /></div>
              <p className="text-[13px] font-semibold">{a.title}</p><p className="text-[11px] text-muted">{i.status}</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <Link href={`/art/${pick.slug}`} className="flex items-center gap-5 bg-sky p-5">
          <div className="relative h-[140px] w-[110px] shrink-0 border-2 border-white"><Image src={pick.image} alt={pick.title} fill sizes="110px" className="object-cover" /></div>
          <div><p className="text-[11px] font-medium tracking-[0.04em]">PICKED FOR YOU</p><p className="font-display text-[28px] leading-tight">Your next piece is waiting.</p><p className="text-[13px]">{pick.title}, {pick.artist}</p></div>
        </Link>
        <div className="flex flex-col border-[1.5px] border-black p-5">
          <h2 className="text-[13px] font-semibold">Visits and orders</h2>
          {[["Gallery visit, Studio Meler", "Sat 19 Dec, 12 to 4", "/book-visit"], ["Condition check and cleaning", "Sat 12 Dec, 10 to 12", `/collection/${art.slug}`], [latest ? `Your latest order, ${latest.id}` : "Your latest order", latest ? `Delivery ${latest.slot}` : "Delivery Fri 11 Dec", latest ? `/track?order=${latest.id}` : "/track"]].map(([t, d, h]) => (
            <Link key={t} href={h} className="flex items-center justify-between border-b border-line py-3 text-[13px] last:border-0 hover:underline"><span><strong className="block font-semibold">{t}</strong>{d}</span><span>→</span></Link>
          ))}
        </div>
      </div>
    </section>
  );
}
