"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Chip } from "@/components/ui";
import { field } from "@/components/checkout";
import { inr } from "@/lib/data";
import { useRented } from "@/lib/useRented";

const REASONS = ["Not right for the room", "Colours feel off", "Too big or too small", "Want to try something new", "Moving home", "Other"];
const DAYS = ["Mon 14 Dec", "Tue 15 Dec", "Wed 16 Dec", "Thu 17 Dec"];

export function View({ slug }: { slug: string }) {
  const { art } = useRented(slug);
  const router = useRouter();
  const [reasons, setReasons] = useState<string[]>([]);
  const [day, setDay] = useState(DAYS[0]);
  const [note, setNote] = useState("");
  const toggle = (r: string) => setReasons(reasons.includes(r) ? reasons.filter((x) => x !== r) : [...reasons, r]);
  return (
    <section className="flex flex-col gap-10 px-5 py-10 md:flex-row md:px-10">
      <div className="flex flex-1 flex-col gap-4">
        <Link href={`/collection/${art.slug}/decide`} className="text-[13px]">← Back</Link>
        <p className="text-[11px] font-medium tracking-[0.04em] text-muted">RETURN</p>
        <h1 className="font-display text-[40px] md:text-[48px]">Sending it back?</h1>
        <p className="text-[14px]">Tell us why, so your next picks get better.</p>
        <div className="flex flex-wrap gap-2">{REASONS.map((r) => <Chip key={r} selected={reasons.includes(r)} onClick={() => toggle(r)}>{r}</Chip>)}</div>
        <textarea className={`${field} h-24`} placeholder="Anything else? Optional" value={note} onChange={(e) => setNote(e.target.value)} />
        <p className="text-[13px] font-medium">Pickup date</p>
        <div className="flex flex-wrap gap-2">{DAYS.map((d) => <Chip key={d} selected={day === d} onClick={() => setDay(d)}>{d}</Chip>)}</div>
        <p className="max-w-[460px] text-[12px] text-muted">We check the condition together at pickup. Your {inr(art.price * 3)} deposit comes back after a clean return check.</p>
        <Button className="self-start" onClick={() => router.push(`/collection/${art.slug}/booked?type=return&day=${encodeURIComponent(day)}`)}>Book pickup</Button>
      </div>
      <div className="relative h-[420px] w-full max-w-[340px] self-start border-[3px] border-[#6b4a2b]">
        <Image src={art.image} alt={art.title} fill sizes="340px" className="object-cover" />
      </div>
    </section>
  );
}
