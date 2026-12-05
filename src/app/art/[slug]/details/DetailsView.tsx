"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui";
import { CheckCircle } from "@/components/icons";
import { type Artwork, type Gallery, inr, RENTAL_PERIODS } from "@/lib/data";
import { useStore } from "@/lib/store";

export const INCLUDED: [string, string][] = [
  ["Delivery and installation", "We bring it home and hang it for you."],
  ["Pre-scheduled maintenance check-in", "One every 3 months to look over the frame, canvas and your wall."],
  ["Certificate of authenticity", "Signed by {gallery} and held on your account."],
  ["Condition report", "Photographed before it leaves the gallery and again on return."],
  ["Insured transit", "Covered from the gallery wall to your wall."],
  ["Insurance for the piece", "Covered against fire, theft and accidental damage while on rent."],
  ["Gallery guarantee", "If a piece is not as described, we replace it or refund you."],
  ["2 week free swap and return", "You can swap or return in the first 2 weeks. After that it stays until your period ends, when you can send it back or extend by 1 or 6 months. If you do neither, it renews each quarter."],
  ["How to maintain it guide", "A simple guide to dusting, light and humidity, so you know how to look after it."],
];

export const TERMS: [string, string][] = [
  ["Ownership", "The piece stays the property of the gallery partner and live_in."],
  ["Where it lives", "Only at the address on your order. Tell us before you move it."],
  ["Care", "No cleaning, re-framing or touching up. Use our care check-ins instead."],
  ["Insurance", "Covered against fire, theft and accidental damage while on rent."],
  ["Damage or loss", "Report it within 24 hours. Costs beyond insurance come out of your deposit."],
  ["Return or swap", "You can swap or return in the first 2 weeks. After that it stays until your period ends, when you can send it back or extend by 1 or 6 months. If you do neither, it renews each quarter."],
  ["Disputes", "Governed by Indian law, with the courts of Mumbai."],
];

const DOTS = ["/img/icons/dot0.svg", "/img/icons/dot1.svg", "/img/icons/dot2.svg", "/img/icons/dot3.svg", "/img/icons/dot4.svg", "/img/icons/dot5.svg", "/img/icons/dot3.svg", "/img/icons/dot2.svg"];

function Spec({ label, value, dot, align, href }: { label: string; value: string; dot: string; align: "left" | "right"; href?: string }) {
  const text = (
    <span className={`flex flex-col gap-[3px] ${align === "left" ? "items-end text-right" : "items-start"}`}>
      <span className="text-[11px] font-medium tracking-[0.08em] text-muted">{label}</span>
      <span className="text-[17px] font-semibold leading-[1.3]">{value}</span>
    </span>
  );
  return (
    <div className={`flex items-center gap-[18px] ${align === "left" ? "flex-row-reverse" : ""}`}>
      <Image src={dot} alt="" width={34} height={34} unoptimized />
      {href ? <Link href={href} className="hover:underline">{text}</Link> : text}
    </div>
  );
}

export function DetailsView({ art, gallery }: { art: Artwork; gallery: Gallery }) {
  const router = useRouter();
  const { addToCart } = useStore();
  const [months, setMonths] = useState(3);
  const [agreed, setAgreed] = useState(false);
  const [view, setView] = useState(0);
  const [tab, setTab] = useState<"included" | "terms">("included");
  const [nudge, setNudge] = useState(false);
  const points = Math.round(art.price / 100);
  const available = art.available !== false;
  // View 0 is the painting; the rest are close crops of it.
  const views = [
    { pos: "50% 50%", zoom: 1 },
    { pos: "30% 30%", zoom: 2.2 },
    { pos: "70% 40%", zoom: 2.4 },
    { pos: "40% 75%", zoom: 2 },
    { pos: "60% 60%", zoom: 3 },
  ];
  const v = views[view];

  const add = () => {
    if (!agreed) { setNudge(true); return; }
    addToCart(art.slug, months);
    router.push("/cart");
  };

  const left: [string, string][] = [["ERA", art.era], ["STYLE", art.style], ["MEDIUM", art.medium], ["SIZE", art.size]];
  const right: [string, string][] = [["ARTIST", art.artist], ["YEAR", art.year], ["MADE IN", art.madeIn], ["FROM", `${gallery.name}, ${gallery.city}`]];

  return (
    <>
      <section className="relative px-5 pb-10 pt-7 md:px-10">
        <Link href={`/art/${art.slug}`} className="text-[13px] font-medium hover:underline">← Back to the piece</Link>
        <p className="mt-5 text-center text-[12px] font-medium tracking-[0.08em] text-muted">
          {gallery.name.toUpperCase()} · {art.artist.toUpperCase()}, {art.year}
        </p>
        <h1 className="mt-2 text-center font-display text-[36px] md:text-[44px]">{art.title}</h1>

        <div className="relative mx-auto mt-6 flex max-w-[1340px] flex-col items-center gap-8 lg:flex-row lg:justify-center lg:gap-0">
          {/* Specs ringed around the painting, as in the Figma arc layout */}
          <div className="hidden w-[280px] flex-col gap-[56px] lg:flex">
            {left.map(([l, val], k) => (
              <div key={l} className={k === 0 || k === 3 ? "pr-0" : "pr-[45px]"}><Spec label={l} value={val} dot={DOTS[k]} align="left" /></div>
            ))}
          </div>
          <div className="relative hidden h-[460px] w-[100px] lg:block">
            <Image src="/img/icons/arcL.svg" alt="" fill unoptimized className="object-contain object-right" />
          </div>

          <div className="relative flex h-[440px] w-full max-w-[560px] items-center justify-center md:h-[580px]">
            <button type="button" className="relative h-[400px] w-[310px] overflow-hidden shadow-[0_14px_32px_rgba(0,0,0,0.2)] md:h-[522px] md:w-[403px]"
              onClick={() => setView((view + 1) % views.length)} aria-label="Next view">
              <Image src={art.image} alt={`${art.title} by ${art.artist}`} fill sizes="403px" priority
                className="object-cover transition-transform duration-500" style={{ objectPosition: v.pos, transform: `scale(${v.zoom})`, transformOrigin: v.pos }} />
            </button>
            <button type="button" onClick={() => setView((view + views.length - 1) % views.length)} aria-label="Previous view" className="absolute left-2 top-1/2 -translate-y-1/2">
              <Image src="/img/icons/prev.svg" alt="" width={52} height={52} unoptimized />
            </button>
            <button type="button" onClick={() => setView((view + 1) % views.length)} aria-label="Next view" className="absolute right-2 top-1/2 -translate-y-1/2">
              <Image src="/img/icons/next.svg" alt="" width={52} height={52} unoptimized />
            </button>
            <div className="absolute bottom-0 flex">
              {views.map((_, k) => (
                <button key={k} type="button" onClick={() => setView(k)} aria-label={`View ${k + 1}`} aria-current={k === view} className="flex size-[18px] items-center justify-center">
                  <span className={`size-2 rounded-[4px] ${k === view ? "bg-black" : "bg-[#d1d1d1]"}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="relative hidden h-[460px] w-[100px] lg:block">
            <Image src="/img/icons/arcR.svg" alt="" fill unoptimized className="object-contain object-left" />
          </div>
          <div className="hidden w-[280px] flex-col gap-[56px] lg:flex">
            {right.map(([l, val], k) => (
              <div key={l} className={k === 0 || k === 3 ? "" : "pl-[45px]"}>
                <Spec label={l} value={val} dot={DOTS[4 + k]} align="right" href={l === "FROM" ? `/galleries/${gallery.slug}` : undefined} />
              </div>
            ))}
          </div>
          {/* Small screens: plain spec grid */}
          <dl className="grid w-full grid-cols-2 gap-4 lg:hidden">
            {[...left, ...right].map(([l, val]) => (
              <div key={l}><dt className="text-[11px] font-medium tracking-[0.08em] text-muted">{l}</dt><dd className="text-[16px] font-semibold">{val}</dd></div>
            ))}
          </dl>
        </div>

        <div className="mx-auto mt-6 flex max-w-[470px] flex-col items-center gap-5">
          <div className="flex w-full flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-display text-[34px]">{inr(art.price)} / mo</p>
              <p className="text-[13px] text-muted">Original value {inr(art.originalValue)}</p>
            </div>
            {available ? (
              <Button onClick={add} className="!px-11 !py-4 !text-[17px] !font-medium">Add to cart</Button>
            ) : (
              <Button href="/wishlist" className="!px-11 !py-4 !text-[17px] !font-medium">Remind me</Button>
            )}
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="flex flex-wrap justify-center gap-[10px]" role="radiogroup" aria-label="Rental period">
              {RENTAL_PERIODS.map((m) => (
                <button key={m} type="button" role="radio" aria-checked={months === m} onClick={() => setMonths(m)}
                  className={`rounded-full border border-black px-5 py-[10px] text-[14px] font-medium ${months === m ? "bg-black text-white" : "bg-white hover:bg-black/5"}`}>
                  {m} months
                </button>
              ))}
            </div>
            <p className="text-[12px] font-medium">{months} months · {inr(art.price * months)} rent in total</p>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-black bg-pink py-2 pl-2 pr-[22px]">
            <Link href="/tiers" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-black text-[15px] font-semibold text-white">+{points}</Link>
            <p className="text-[15px]">You will earn <strong className="font-semibold">{points} live_in insider points</strong> with this rental.</p>
          </div>
          <label className={`flex cursor-pointer items-center gap-3 py-2 text-[13px] font-medium ${nudge && !agreed ? "text-hot" : ""}`}>
            <input type="checkbox" checked={agreed} onChange={(e) => { setAgreed(e.target.checked); setNudge(false); }}
              className="size-[22px] shrink-0 appearance-none border-[1.5px] border-black bg-white checked:bg-black checked:[background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 22 22%22><path d=%22M6 11l3.5 3.5L16 8%22 stroke=%22white%22 stroke-width=%222%22 fill=%22none%22/></svg>')]" />
            I have read and understood the terms and conditions
          </label>
          {nudge && !agreed && <p className="-mt-3 text-[13px] text-hot" role="alert">Please tick the box to confirm you have read the terms.</p>}
        </div>
      </section>

      <div className="sticky top-[81px] z-20 flex gap-[10px] border-y border-black bg-white px-5 py-6 md:px-20">
        <a href="#included" onClick={() => setTab("included")} className={`rounded-full border border-black px-5 py-[10px] text-[14px] font-medium ${tab === "included" ? "bg-black text-white" : ""}`}>What is included?</a>
        <a href="#terms" onClick={() => setTab("terms")} className={`rounded-full border border-black px-5 py-[10px] text-[14px] font-medium ${tab === "terms" ? "bg-black text-white" : ""}`}>Terms and conditions</a>
      </div>

      <section id="included" className="scroll-mt-40 bg-pink px-5 py-20 md:px-20">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-[40px] md:text-[56px]">What is included?</h2>
            <p className="max-w-[394px] text-[17px] leading-[1.5]">All of this comes with your rent for the whole rental period. Nothing extra to pay.</p>
          </div>
          <div className="grid gap-x-10 md:grid-cols-3">
            {INCLUDED.map(([t, d]) => (
              <div key={t} className="flex gap-4 border-t border-black py-7">
                <CheckCircle className="size-6 shrink-0" />
                <div className="flex flex-col gap-[6px]">
                  <p className="text-[19px] font-semibold leading-[1.25]">{t}</p>
                  <p className="text-[15px] leading-[1.5]">{d.replace("{gallery}", gallery.name)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex flex-col items-start gap-8 bg-orange px-5 py-14 md:flex-row md:items-center md:gap-12 md:px-20">
        <div className="flex size-[150px] shrink-0 flex-col items-center justify-center rounded-full bg-black text-white">
          <span className="font-display text-[44px]">₹400</span>
          <span className="text-[13px] font-medium tracking-[0.06em]">add-on</span>
        </div>
        <p className="flex-1 font-display text-[36px] md:text-[48px]">Want an extra check-in? Book one any time.</p>
        <Button href="/delivery-and-care#add-on" className="!px-7 !py-4 !font-medium">Book an add-on</Button>
      </section>

      <section id="terms" className="scroll-mt-40 px-5 py-[88px] md:px-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-20">
          <div className="flex w-full shrink-0 flex-col gap-6 lg:w-[340px]">
            <h2 className="font-display text-[40px] md:text-[48px]">Terms and conditions</h2>
            <p className="max-w-[261px] text-[17px] leading-[1.5] text-muted">Few quick things to know before you add to cart.</p>
            <Button href="/terms" variant="outline" className="self-start !px-7 !py-[14px] !text-[14px] !font-medium">Read the full terms and conditions →</Button>
          </div>
          <ol className="flex flex-1 flex-col">
            {TERMS.map(([t, d], k) => (
              <li key={t} className="flex flex-col gap-3 border-b border-line py-[22px] sm:flex-row sm:gap-5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-black text-[13px] font-semibold text-white">{k + 1}</span>
                <span className="w-[190px] shrink-0 text-[17px] font-semibold">{t}</span>
                <span className="flex-1 text-[16px] leading-[1.5]">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <GalleryAbout gallery={gallery} />
    </>
  );
}

export function GalleryAbout({ gallery: g }: { gallery: Gallery }) {
  return (
    <section className="border-t border-black" style={{ background: g.color }}>
      <div className="flex flex-col gap-8 px-5 py-20 md:px-10 lg:flex-row lg:gap-[60px]">
        <h2 className="w-full font-display text-[56px] leading-[1.05] lg:w-[600px] lg:text-[80px]">About<br />{g.name}</h2>
        <div className="flex max-w-[700px] flex-col gap-6">
          <p className="font-display text-[28px] leading-[1.3]">{g.tagline}</p>
          {g.body.map((p) => <p key={p} className="text-[18px] leading-[1.65]">{p}</p>)}
          <Button href={`/galleries/${g.slug}`} variant="outline" className="self-start !px-[39px] !py-[15px]">See the gallery page →</Button>
        </div>
      </div>
      <div className="grid border-t border-black md:grid-cols-3">
        <div className="flex flex-col gap-3 px-5 py-11 md:px-10">
          <p className="text-[12px] font-semibold">GOOD FOR</p>
          <p className="font-display text-[26px] leading-[1.3]">{g.goodFor}</p>
        </div>
        <div className="flex flex-col gap-3 border-black px-5 py-11 md:border-x md:px-10">
          <p className="text-[12px] font-semibold">VISIT</p>
          <p className="font-display text-[26px] leading-[1.3]">{g.area}</p>
          <p className="text-[15px]">{g.hours}</p>
        </div>
        <div className="flex flex-col gap-3 px-5 py-11 md:px-10">
          <p className="text-[12px] font-semibold">GET IN TOUCH</p>
          <a href={`https://${g.website}`} className="text-[20px] font-medium underline">{g.website} ↗</a>
          <p className="text-[15px] leading-[1.6]">{g.email}<br />{g.phone}</p>
          <Button href={`/galleries/${g.slug}/contact`} className="mt-2 self-start !px-10 !py-[15px]">Contact the gallery</Button>
        </div>
      </div>
    </section>
  );
}
