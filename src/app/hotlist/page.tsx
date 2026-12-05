import Link from "next/link";
import type { Metadata } from "next";
import { ArtCard, Button } from "@/components/ui";
import { curators, getArtwork } from "@/lib/data";

export const metadata: Metadata = { title: "The hotlist" };

function Avatar({ name }: { name: string }) {
  return (
    <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-white/80 font-display text-[18px]">
      {name.split(" ").map((w) => w[0]).join("")}
    </span>
  );
}

export default function Hotlist() {
  const [lead, ...rest] = curators;
  return (
    <>
      <section className="flex flex-col justify-between gap-6 px-5 pb-6 pt-8 md:flex-row md:items-end md:px-10">
        <div className="flex flex-col gap-4">
          <span className="self-start rounded-full border border-black px-3 py-1 text-[12px] font-medium">The hotlist · {lead.month}</span>
          <h1 className="font-display text-[64px] leading-none tracking-[-0.03em] md:text-[120px]">The hotlist</h1>
        </div>
        <p className="max-w-[300px] pb-4 text-[15px] leading-[1.4]">Monthly picks by influencers, artists, designers and curators. The best, according to the best!</p>
      </section>
      <nav className="flex flex-wrap items-center gap-2 border-y border-black px-5 py-4 md:px-10" aria-label="Month">
        <span className="pr-2 text-[12px] text-muted">Month</span>
        {curators.map((c, i) => (
          <a key={c.slug} href={`#${c.slug}`} className={`rounded-full border border-black px-4 py-[6px] text-[13px] font-medium ${i === 0 ? "bg-black text-white" : "hover:bg-black/5"}`}>
            {i === 0 ? c.month : c.month.split(" ")[0]}
          </a>
        ))}
      </nav>

      {/* Lead curator: intro column + three picks */}
      <section id={lead.slug} className="scroll-mt-24 px-5 py-12 md:px-10" style={{ background: lead.color }}>
        <div className="flex flex-col gap-10 lg:flex-row">
          <div className="flex shrink-0 flex-col gap-4 lg:w-[360px]">
            <span className="self-start rounded-full border border-black px-3 py-1 text-[12px] font-medium">{lead.kind} · {lead.role} · {lead.month}</span>
            <Avatar name={lead.name} />
            <h2 className="font-display text-[56px] leading-[0.95] md:text-[80px]">{lead.name}</h2>
            <p className="text-[15px]">{lead.blurb}</p>
            <Button href={`/curators/${lead.slug}`} variant="olive" className="self-start">See all {lead.picks.length} picks →</Button>
          </div>
          <div className="grid flex-1 gap-6 sm:grid-cols-3">
            {lead.picks.slice(0, 3).map((s) => <ArtCard key={s} art={getArtwork(s)!} imageHeight={330} />)}
          </div>
        </div>
      </section>

      {rest.map((c) => (
        <section key={c.slug} id={c.slug} className="scroll-mt-24 px-5 py-12 md:px-10" style={{ background: c.color }}>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Avatar name={c.name} />
              <div className="flex flex-col gap-1">
                <span className="self-start rounded-full border border-black px-3 py-1 text-[12px] font-medium">{c.kind} · {c.role} · {c.month}</span>
                <h2 className="font-display text-[44px] leading-none md:text-[56px]">{c.name}</h2>
              </div>
            </div>
            <Button href={`/curators/${c.slug}`} size="sm">See all picks →</Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.picks.map((s) => <ArtCard key={s} art={getArtwork(s)!} imageHeight={330} />)}
          </div>
        </section>
      ))}

      <Link href="/quiz" className="group flex flex-col items-start justify-between gap-6 bg-orange px-5 py-14 md:flex-row md:items-center md:px-10">
        <span className="font-display text-[44px] md:text-[64px]">Want picks that fit you?</span>
        <span className="rounded-full bg-black px-5 py-[11px] text-[15px] font-semibold text-white group-hover:bg-[#2b2b2b]">Take the taste quiz →</span>
      </Link>
    </>
  );
}
