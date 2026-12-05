import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GalleryRoom } from "@/components/GalleryRoom";
import { ArtCard, Button, WishlistButton } from "@/components/ui";
import { BackBar } from "@/components/BackBar";
import { artworks, BLURBS, getArtwork, getGallery, inr, tagsFor } from "@/lib/data";

export const generateStaticParams = () => artworks.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: PageProps<"/art/[slug]">): Promise<Metadata> {
  const a = getArtwork((await params).slug);
  return a ? { title: `${a.title}, ${a.artist}`, description: BLURBS[a.slug] } : {};
}

const initials = (name: string) => name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

// "See it up close" crops, as zoom boxes on the main image (from the Figma mosaic).
const CROPS = [
  { w: 800, h: 560, iw: 125, ih: 230.89, l: -8.75, t: -12.34 },
  { w: 544, h: 272, iw: 250, ih: 646.48, l: -115, t: -118.09 },
  { w: 544, h: 272, iw: 250, ih: 646.48, l: 0, t: -34.04 },
  { w: 442, h: 360, iw: 333.33, ih: 529.16, l: -73.33, t: -66.42 },
  { w: 442, h: 360, iw: 294.12, ih: 466.91, l: -88.24, t: -253.49 },
  { w: 444, h: 360, iw: 357.14, ih: 569.52, l: -217.86, t: -246.15 },
  { w: 672, h: 440, iw: 277.78, ih: 548.53, l: -122.22, t: -317.52 },
];

function Crop({ src, c, className = "" }: { src: string; c: (typeof CROPS)[number]; className?: string }) {
  // The crops were drawn for a portrait canvas; clamp offsets so other shapes still fill the box.
  return (
    <div className={`relative overflow-hidden bg-[#f0f0f0] ${className}`} style={{ aspectRatio: `${c.w} / ${c.h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading="lazy" className="absolute max-w-none object-cover" style={{ width: `${c.iw}%`, height: `${Math.min(c.ih, c.iw * 2)}%`, left: `${c.l}%`, top: `${Math.max(c.t, -(Math.min(c.ih, c.iw * 2) - 100))}%` }} />
    </div>
  );
}

export default async function PiecePage({ params }: PageProps<"/art/[slug]">) {
  const art = getArtwork((await params).slug);
  if (!art) notFound();
  const g = getGallery(art.gallery)!;
  const tags = tagsFor(art.slug);
  const more = artworks
    .filter((a) => a.slug !== art.slug)
    .map((a) => ({ a, score: (a.era === art.era ? 2 : 0) + (a.artist === art.artist ? 1 : 0) + tagsFor(a.slug).mood.filter((m) => tags.mood.includes(m)).length }))
    .sort((x, y) => y.score - x.score)
    .slice(0, 4)
    .map((x) => x.a);
  const available = art.available !== false;

  return (
    <>
      <BackBar />
      <GalleryRoom art={art} />

      <section className="flex flex-col gap-10 px-5 pt-16 md:px-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex w-full max-w-[700px] flex-col gap-2">
          <div className="flex items-center gap-3">
            <span className="font-display text-[20px]">live_in</span>
            <span className="text-[16px]">×</span>
            <span className="bg-black px-[7px] py-[5px] text-[12px] font-semibold text-white">{initials(g.name)}</span>
            <span className="text-[14px] font-semibold">{g.name}</span>
          </div>
          <span className="mt-[6px] self-start rounded-full border border-black px-3 py-[6px] text-[12px] font-medium">
            {available ? "Available to rent" : "Out on rent right now"}
          </span>
          <h1 className="font-display text-[40px] md:text-[52px]">{art.title}</h1>
          <p className="text-[18px]">{art.artist}</p>
          <p className="text-[15px] text-[#333]">{BLURBS[art.slug]}</p>
          <div className="flex flex-col gap-1">
            <p className="flex items-baseline gap-[10px]">
              <span className="font-display text-[36px]">{inr(art.price)}</span>
              <span className="text-[16px] text-muted">/ mo</span>
            </p>
            <p className="text-[14px]">Original value {inr(art.originalValue)}</p>
          </div>
          <div className="flex items-center gap-3">
            <Button href={`/art/${art.slug}/details`} className="!px-6 !py-[14px] !font-medium">Learn more</Button>
            {!available && <Button href="/wishlist" variant="outline" className="!px-6 !py-[13px] !font-medium">Remind me</Button>}
            <WishlistButton slug={art.slug} className="flex h-[49px] w-[50px] items-center justify-center" />
          </div>
          <div className="flex flex-wrap gap-9 pt-2">
            {[["Size", art.size], ["Frame", "Black, included"], ["Delivery Time", "1 week"]].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1">
                <span className="text-[12px] text-muted">{k}</span>
                <span className="text-[15px] font-medium">{v}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-5 border-[1.5px] border-black p-5">
            <span className="flex size-16 items-center justify-center bg-black text-[18px] font-semibold text-white">{initials(g.name)}</span>
            <div className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-muted">From the gallery</span>
              <span className="text-[20px] font-semibold">{g.name}</span>
              <span className="text-[13px]">{g.city} · Verified gallery partner</span>
            </div>
            <div className="flex-1" />
            <Button href={`/galleries/${g.slug}`} size="sm" className="!px-[18px] !py-[11px]">View gallery →</Button>
          </div>
        </div>

        <div className="flex w-full flex-col gap-[14px] border-[1.5px] border-black bg-sky p-7 lg:h-[429px] lg:w-[340px]">
          <p className="font-display text-[30px]">See it on your wall</p>
          <p className="text-[15px]">Open AR and check the real size and colour in your own room.</p>
          <div className="flex-1" />
          <Button href={`/ar/${art.slug}`} className="w-full !py-[15px]">Open AR view →</Button>
        </div>
      </section>

      <section className="flex flex-col gap-4 px-5 pt-[72px] md:px-10">
        <div className="flex items-center justify-between pb-4">
          <h2 className="font-display text-[36px] md:text-[44px]">See it up close</h2>
          <p className="text-[14px] text-muted">8 photos</p>
        </div>
        <div className="grid gap-4 md:grid-cols-[800fr_544fr]">
          <Crop src={art.image} c={CROPS[0]} />
          <div className="grid gap-4">
            <Crop src={art.image} c={CROPS[1]} />
            <Crop src={art.image} c={CROPS[2]} />
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {CROPS.slice(3, 6).map((c, k) => <Crop key={k} src={art.image} c={c} />)}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="relative flex aspect-[672/440] items-center justify-center bg-[#f0f0f0]">
            <div className="relative h-[75%] shadow-[0_8px_20px_rgba(0,0,0,0.25)]" style={{ aspectRatio: art.size.replace(" cm", "").split(" × ").reverse().join(" / ") }}>
              <Image src={art.image} alt={`${art.title}, full view`} fill sizes="400px" className="object-cover" />
            </div>
          </div>
          <Crop src={art.image} c={CROPS[6]} />
        </div>
      </section>

      <section className="flex flex-col gap-10 px-5 pb-20 pt-[72px] md:px-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[36px] md:text-[48px]">More like this</h2>
          <Link href="/browse" className="text-[14px] font-medium hover:underline">See all →</Link>
        </div>
        <div className="grid gap-x-[24px] gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {more.map((a) => <ArtCard key={a.slug} art={a} imageHeight={360} />)}
        </div>
      </section>
    </>
  );
}
