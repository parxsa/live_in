"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { useRented } from "@/lib/useRented";

export function View({ slug }: { slug: string }) {
  const { art } = useRented(slug);
  const router = useRouter();
  const cards = [
    { t: "Keep it", d: "Stay with the piece. Stories unlock as you live with it.", cta: "I’m keeping it", go: () => router.push(`/collection/${art.slug}`) },
    { t: "Swap it", d: "Handlers take this one and hang the new one in one visit.", cta: "Choose a new piece", go: () => router.push(`/collection/${art.slug}/swap`) },
    { t: "Return it", d: "Pickup and a joint condition check. Deposit comes back after.", cta: "Start a return", go: () => router.push(`/collection/${art.slug}/return`) },
  ];
  return (
    <>
      <section className="bg-orange px-5 py-14 md:px-10">
        <p className="text-[11px] font-medium tracking-[0.04em]">DELIVERED FRI 11 DEC</p>
        <h1 className="mt-4 font-display text-[40px] leading-tight md:text-[56px]">How does it feel on your wall?</h1>
        <p className="mt-4 max-w-[400px] text-[14px] leading-[1.45]">You can swap or return in the first 2 weeks. After that it stays until your period ends, when you can send it back or extend by 1 or 6 months. If you do neither, it renews each quarter.</p>
      </section>
      <section className="grid gap-4 px-5 py-10 md:grid-cols-3 md:px-10">
        {cards.map((c) => (
          <div key={c.t} className="flex flex-col items-start gap-3 border border-black p-6">
            <h2 className="font-display text-[26px]">{c.t}</h2>
            <p className="text-[13px]">{c.d}</p>
            <Button size="sm" onClick={c.go}>{c.cta}</Button>
          </div>
        ))}
      </section>
    </>
  );
}
