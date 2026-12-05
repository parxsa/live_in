"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Modal } from "@/components/Modal";
import { Button, Chip } from "@/components/ui";
import { field } from "@/components/checkout";
import { type Artwork, type Gallery, inr, storiesFor, type Story } from "@/lib/data";
import { useCollection } from "@/lib/useCollection";

const initials = (s: string) => s.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const TIMELINE: [string, string, string?][] = [["12 Aug", "Rented", "Delivery and install"], ["20 Sep", "Cleaning"], ["12 Nov", "Renewal"], ["3 Dec", "Today"], ["12 Dec", "Condition check"], ["12 Feb", "Next renewal"]];
const PAST: [string, string, string][] = [["12 Nov", "Condition check", "Frame, canvas and wall light all fine."], ["20 Sep", "Cleaning", "Dust and glass cleaned."], ["12 Aug", "Delivery and install", "Hung and levelled at your wall."]];
const VISIT_TYPES = ["Condition check", "Cleaning", "Reframing", "Pick-up"];
const DATES = [["Mon", 14], ["Tue", 15], ["Wed", 16], ["Thu", 17], ["Fri", 18], ["Sat", 19], ["Sun", 20]] as const;
const SLOTS = ["Morning, 9 to 12", "Afternoon, 12 to 4", "Evening, 4 to 7"];
const FULL_DAY = 18; // prototype: Fri 18 is fully booked (o-slotfull)

type ModalKind = null | "extend" | "extended" | "checkin" | "cancel" | "cancelled" | "report" | "slotfull" | "locked" | { story: Story; n: number };

export function RentedPiece({ art, gallery }: { art: Artwork; gallery: Gallery }) {
  const item = useCollection().find((c) => c.slug === art.slug);
  const status = item?.status ?? "Living with now";
  const live = status === "Living with now" || status === "Arriving";
  const [tab, setTab] = useState<"checkin" | "learn">(art.slug === "two-tahitian-women" ? "learn" : "checkin");
  const [modal, setModal] = useState<ModalKind>(null);
  const [extendBy, setExtendBy] = useState(6);
  const [visit, setVisit] = useState({ type: VISIT_TYPES[0], day: 16, slot: SLOTS[1], note: "" });
  const [booked, setBooked] = useState(true);
  const [report, setReport] = useState(PAST[0]);
  const close = () => setModal(null);
  const stories = storiesFor(art.slug);
  const dayName = DATES.find(([, d]) => d === visit.day)![0];

  return (
    <div className="flex flex-col lg:flex-row">
      <div className="relative flex flex-col bg-[#f5f5f3] px-5 py-6 lg:sticky lg:top-[81px] lg:h-[calc(100vh-81px)] lg:flex-1">
        <Link href="/collection" className="self-start rounded-full border border-black bg-white px-4 py-1 text-[12px] font-medium">← All pieces</Link>
        <div className="flex flex-1 items-center justify-center py-8">
          <div className="relative h-[52vh] max-h-[560px] border-[4px] border-[#6b4a2b] shadow-[0_14px_32px_rgba(0,0,0,0.2)]" style={{ aspectRatio: art.size.replace(" cm", "").split(" × ").reverse().join(" / ") }}>
            <Image src={art.image} alt={art.title} fill sizes="600px" className="object-cover" priority />
          </div>
        </div>
        <p className="text-[11px] text-muted">{art.title}, {art.artist}, {art.year}</p>
      </div>

      <div className="flex w-full flex-col gap-5 px-5 py-6 lg:w-[540px] lg:px-8">
        <span className={`self-start rounded-full px-3 py-1 text-[11px] ${live ? "bg-red text-white" : "border border-black"}`}>● {status}</span>
        <div>
          <h1 className="font-display text-[36px]">{art.title}</h1>
          <p className="text-[14px]">{art.artist}</p>
        </div>
        <div className="flex items-center gap-2 text-[13px]">
          <span className="font-display text-[18px]">live_in</span> × <span className="bg-black px-[5px] py-[3px] text-[10px] font-semibold text-white">{initials(gallery.name)}</span> <span className="font-semibold">{gallery.name}</span>
        </div>
        <dl className="flex gap-8 text-[13px]">
          <div><dt className="text-[11px] text-muted">Rent</dt><dd>{inr(art.price)} / mo</dd><dd className="text-[11px] text-muted">Original value {inr(art.originalValue)}</dd></div>
          <div><dt className="text-[11px] text-muted">Rented since</dt><dd>{item?.since ?? "August"}</dd></div>
          <div><dt className="text-[11px] text-muted">Renews</dt><dd>Every 3 months</dd></div>
        </dl>
        <div className="flex flex-wrap gap-2">
          <Button href={`/collection/${art.slug}/buy`} size="sm">Buy this piece</Button>
          {live && <Button variant="outline" size="sm" className="!font-medium" onClick={() => setModal("extend")}>Extend</Button>}
          {live && <Button href={`/collection/${art.slug}/decide`} variant="outline" size="sm" className="!font-medium">Swap or return</Button>}
          {!live && <Button href={`/art/${art.slug}`} variant="outline" size="sm" className="!font-medium">Rent it again</Button>}
        </div>

        <div className="grid grid-cols-2 rounded-full bg-[#f0f0f0] p-1" role="tablist">
          {([["checkin", "Check-in"], ["learn", "Learn about the art"]] as const).map(([k, l]) => (
            <button key={k} role="tab" aria-selected={tab === k} type="button" onClick={() => setTab(k)}
              className={`rounded-full py-2 text-[13px] font-medium ${tab === k ? "bg-black text-white" : ""}`}>{l}</button>
          ))}
        </div>

        {tab === "learn" ? (
          <div className="flex flex-col gap-6 border-t border-line pt-5">
            <section className="flex flex-col gap-3">
              <p className="text-[10px] font-semibold tracking-[0.08em] text-muted">VALUE REPORT</p>
              <h2 className="text-[19px] font-semibold">Holding its value, and people are noticing.</h2>
              <p className="text-[12px] text-muted">{art.artist.split(" ").pop()} is in more shows this year and more people are asking for this work. The price has gone up slowly since you started renting.</p>
              <div className="grid grid-cols-3 gap-2">
                {[["Shows", "3", "this year"], ["Demand", "High", "14 people waiting"], ["Price", "+6%", `since ${item?.since ?? "August"}`]].map(([k, v, s]) => (
                  <div key={k} className="border border-black p-2"><p className="text-[10px] text-muted">{k}</p><p className="text-[20px] font-semibold">{v}</p><p className="text-[10px] text-muted">{s}</p></div>
                ))}
              </div>
              <svg viewBox="0 0 400 90" className="w-full border border-line" role="img" aria-label="Price trend, up 6% since you started renting">
                <polyline fill="none" stroke="#181a4d" strokeWidth="2" points="10,70 60,66 110,68 160,58 210,55 260,48 310,44 360,38 390,30" />
                <circle cx="390" cy="30" r="4" fill="#ff340c" />
                <text x="10" y="86" fontSize="9" fill="#5c5a52">Aug</text><text x="370" y="86" fontSize="9" fill="#5c5a52">Now</text>
              </svg>
              <Link href={`/collection/${art.slug}/buy`} className="flex justify-between bg-pink px-3 py-2 text-[12px] font-medium">Buy at today’s price before it moves. <span>→</span></Link>
            </section>
            <section className="flex flex-col gap-2">
              <p className="text-[10px] font-semibold tracking-[0.08em] text-muted">STORIES BEHIND THE WORK</p>
              {stories.map((s, i) => {
                const locked = !s.body;
                return (
                  <button key={s.title} type="button" onClick={() => setModal(locked ? "locked" : { story: s, n: i + 1 })}
                    className={`flex items-center justify-between border border-black p-3 text-left ${locked ? "bg-[#f0f0f0] text-muted" : "hover:bg-black/[0.03]"}`}>
                    <span><span className="block text-[13px] font-semibold">{s.title}</span><span className="text-[11px]">{s.teaser}</span></span>
                    <span className="text-[11px]">{locked ? "Locked" : `Month ${s.month}`} ⌄</span>
                  </button>
                );
              })}
              <div className="flex items-center gap-3 bg-[#f0f0f0] p-3">
                <div className="grid size-10 shrink-0 grid-cols-3 gap-[2px]" aria-hidden>{Array.from({ length: 9 }, (_, i) => <span key={i} className={i % 2 ? "bg-white" : "bg-black"} />)}</div>
                <p className="text-[11px]"><strong className="block text-[12px]">Scan to read</strong>You can scan the code on your wall and immerse yourself in the story of the work now!</p>
              </div>
            </section>
          </div>
        ) : (
          <div className="flex flex-col gap-6 border-t border-line pt-5">
            <section>
              <p className="text-[10px] font-semibold tracking-[0.08em] text-muted">RENTAL TIMELINE</p>
              <h2 className="mt-1 text-[19px] font-semibold">Your rental renews on 12 Feb.</h2>
              <ol className="mt-3 flex flex-col">
                {TIMELINE.map(([d, t, s]) => (
                  <li key={t} className="flex gap-4 pb-3 text-[12px]">
                    <span className="w-12 text-muted">{d}</span>
                    <span className={`mt-[3px] size-[10px] shrink-0 rounded-full border border-black ${t === "Today" ? "border-red bg-red" : d <= "12 Nov" && d.endsWith("Aug") ? "bg-black" : "bg-white"}`} />
                    <span>{t}{s && <span className="block text-[11px] text-muted">{s}</span>}</span>
                  </li>
                ))}
              </ol>
            </section>
            <section>
              <p className="text-[10px] font-semibold tracking-[0.08em] text-muted">NEXT SCHEDULED MAINTENANCE</p>
              {booked ? (
                <div className="mt-2 flex flex-col gap-3 border border-black p-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 flex-col items-center justify-center bg-black text-white"><span className="text-[8px]">DEC</span><span className="text-[17px] font-semibold leading-none">12</span></span>
                    <div className="flex-1"><p className="text-[13px] font-semibold">Condition check and cleaning</p><p className="text-[11px] text-muted">Sat 12 Dec, 10:00am to 12:00pm</p></div>
                    <span className="rounded-full bg-lime px-2 py-[2px] text-[10px]">Confirmed</span>
                  </div>
                  <div className="flex gap-3">
                    <a href="#schedule" className="rounded-full border border-black px-4 py-[6px] text-[12px] font-medium">Reschedule</a>
                    <button type="button" onClick={() => setModal("cancel")} className="text-[12px] font-medium hover:underline">Cancel visit</button>
                  </div>
                </div>
              ) : <p className="mt-2 text-[13px] text-muted">No visit booked. Pick a time below.</p>}
            </section>
            <section id="schedule" className="scroll-mt-24">
              <p className="text-[10px] font-semibold tracking-[0.08em] text-muted">SCHEDULE A NEW MAINTENANCE CHECK</p>
              <h2 className="mt-1 text-[19px] font-semibold">Pick a time that suits you.</h2>
              <div className="mt-3 flex flex-col gap-3 border border-black p-3">
                <p className="text-[11px]">Visit type</p>
                <div className="flex flex-wrap gap-2">{VISIT_TYPES.map((v) => <Chip key={v} selected={visit.type === v} onClick={() => setVisit({ ...visit, type: v })}>{v}</Chip>)}</div>
                <p className="text-[11px]">Date, December 2026</p>
                <div className="grid grid-cols-7 gap-1">
                  {DATES.map(([n, d]) => (
                    <button key={d} type="button" onClick={() => (d === FULL_DAY ? setModal("slotfull") : setVisit({ ...visit, day: d }))} aria-pressed={visit.day === d}
                      className={`flex flex-col items-center border border-black py-1 text-[10px] ${visit.day === d ? "bg-black text-white" : ""}`}>
                      {n}<span className="text-[14px]">{d}</span>
                    </button>
                  ))}
                </div>
                <p className="text-[11px]">Time slot</p>
                <div className="flex flex-wrap gap-2">{SLOTS.map((s) => <Chip key={s} selected={visit.slot === s} onClick={() => setVisit({ ...visit, slot: s })}>{s}</Chip>)}</div>
                <label className="flex flex-col gap-1 text-[11px]">Note<input className={`${field} !py-2 !text-[13px]`} placeholder="Anything we should know? Optional" value={visit.note} onChange={(e) => setVisit({ ...visit, note: e.target.value })} /></label>
                <div className="flex items-end justify-between">
                  <Button size="sm" onClick={() => { setBooked(true); setModal("checkin"); }}>Confirm</Button>
                  <p className="text-right font-display text-[22px] leading-none">₹400<span className="block font-sans text-[10px] text-muted">per extra check-in</span></p>
                </div>
                <p className="text-[10px] text-muted">*Tier 1: 1 pre-scheduled check-in every 3 months is included. Any extra add-on check-in is ₹400. Reschedule up to 48 hours before your visit.</p>
              </div>
            </section>
            <section>
              <p className="text-[10px] font-semibold tracking-[0.08em] text-muted">PREVIOUSLY SCHEDULED</p>
              <ul className="mt-2">
                {PAST.map((p) => (
                  <li key={p[0]} className="flex items-center gap-3 border-b border-line py-3 text-[12px]">
                    <span className="w-12 text-muted">{p[0]}</span>
                    <span className="flex-1"><strong className="block font-semibold">{p[1]}</strong><span className="text-[11px] text-muted">{p[2]}</span></span>
                    <span className="rounded-full border border-black px-2 text-[10px]">Done</span>
                    <button type="button" onClick={() => { setReport(p); setModal("report"); }} className="text-[11px] font-medium hover:underline">View report →</button>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <p className="text-[10px] font-semibold tracking-[0.08em] text-muted">HOW CARE WORKS</p>
              <p className="mt-2 text-[12px] leading-[1.6]">A condition check comes with renewal every 3 months. We look at the frame and glass, canvas tension, and the light and humidity at your wall. Cleaning is on request, once every six months. Rescheduling is free until 48 hours before a visit. If anything gets damaged, tell us straight away and we handle the repair or swap.</p>
              <Button href="/help#contact" variant="outline" size="sm" className="mt-3 !font-medium">Need more help?</Button>
            </section>
          </div>
        )}
      </div>

      <Modal open={modal === "extend"} onClose={close} eyebrow="EXTEND" title="Keep it longer.">
        <p>Your rental renews on 12 Feb. Add more time now if you already know.</p>
        <div className="flex gap-2">{[1, 6].map((m) => <Chip key={m} selected={extendBy === m} onClick={() => setExtendBy(m)}>{m} {m === 1 ? "month" : "months"}</Chip>)}</div>
        <p className="text-[14px] text-muted">Rent stays {inr(art.price)} / mo.</p>
        <Button className="self-start" onClick={() => setModal("extended")}>Extend by {extendBy} {extendBy === 1 ? "month" : "months"}</Button>
      </Modal>
      <Modal open={modal === "extended"} onClose={close} eyebrow="DONE" title="Extended.">
        <p>{extendBy} more {extendBy === 1 ? "month" : "months"} with {art.title}. You keep earning insider points.</p>
      </Modal>
      <Modal open={modal === "checkin"} onClose={close} eyebrow="CONFIRMED" title="Visit booked.">
        <p>{visit.type} on {dayName} {visit.day} Dec, {visit.slot.split(", ")[1]}. ₹400 add-on. Reschedule up to 48 hours before.</p>
      </Modal>
      <Modal open={modal === "cancel"} onClose={close} eyebrow="CANCEL VISIT" title="Cancel the 12 Dec visit?">
        <p>Your check-in is part of your rental. You can book a new time any time.</p>
        <div className="flex gap-2">
          <Button onClick={() => { setBooked(false); setModal("cancelled"); }}>Cancel visit</Button>
          <Button variant="outline" onClick={close} className="!font-medium">Keep it</Button>
        </div>
      </Modal>
      <Modal open={modal === "cancelled"} onClose={close} eyebrow="CANCELLED" title="Visit cancelled.">
        <p>Pick a new time when it suits you.</p>
      </Modal>
      <Modal open={modal === "report"} onClose={close} eyebrow={`${report[1].toUpperCase()} REPORT · ${report[0].toUpperCase()}`} title="All fine.">
        <p>{report[2]}</p>
      </Modal>
      <Modal open={modal === "slotfull"} onClose={close} eyebrow="SLOT FULL" title="That day just filled up.">
        <p>Fri 18 has no visit slots left. Pick another day and we will hold it for you.</p>
        <Button className="self-start" onClick={close}>Pick another day</Button>
      </Modal>
      <Modal open={modal === "locked"} onClose={close} eyebrow="LOCKED" title="Unlocks soon.">
        <p>Keep renting to read the next story.</p>
      </Modal>
      {modal && typeof modal === "object" && (
        <Modal open onClose={close} wide eyebrow={`STORY ${modal.n} OF ${stories.length} · MONTH ${modal.story.month}`} title={modal.story.title}>
          <p>{modal.story.body}</p>
          {modal.story.facts && (
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {modal.story.facts.map(([k, v]) => <div key={k} className="border-t border-black pt-2"><dt className="font-display text-[20px]">{k}</dt><dd className="text-[13px]">{v}</dd></div>)}
            </dl>
          )}
          {modal.story.note && <div className="bg-pink p-4"><p className="font-semibold">{modal.story.note[0]}</p><p className="text-[14px]">{modal.story.note[1]}</p></div>}
        </Modal>
      )}
    </div>
  );
}
