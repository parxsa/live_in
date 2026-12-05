"use client";
import { useState } from "react";
import { Modal } from "@/components/Modal";
import { Button } from "@/components/ui";
import { field, label } from "@/components/checkout";
import { FAQS } from "@/lib/content";
import { useStore } from "@/lib/store";

export default function Help() {
  const { user } = useStore();
  const [open, setOpen] = useState(0);
  const [sent, setSent] = useState(false);
  return (
    <section className="flex flex-col gap-14 px-5 pb-20 pt-12 md:px-10 lg:flex-row">
      <div className="flex-1">
        <p className="text-[11px] font-medium tracking-[0.04em] text-muted">HELP</p>
        <h1 className="mt-2 font-display text-[48px] md:text-[72px]">Ask us anything.</h1>
        <div className="mt-8 border-t border-black">
          {FAQS.map(([q, a], i) => (
            <div key={q} className="border-b border-black">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between py-5 text-left text-[17px] font-semibold">
                {q}<span className="text-[22px] font-normal">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && <p className="pb-5 text-[14px] leading-[1.6]">{a}</p>}
            </div>
          ))}
        </div>
      </div>
      <form id="contact" onSubmit={(e) => { e.preventDefault(); setSent(true); e.currentTarget.reset(); }} className="flex w-full scroll-mt-24 flex-col gap-4 self-start bg-pink p-6 lg:w-[420px]">
        <h2 className="font-display text-[32px]">Write to us</h2>
        <label className="flex flex-col gap-1"><span className={label}>Your email</span><input required type="email" className={`${field} bg-white`} placeholder="you@email.com" defaultValue={user?.email} /></label>
        <label className="flex flex-col gap-1"><span className={label}>What is it about?</span>
          <select required className={`${field} bg-white`} defaultValue=""><option value="" disabled>Order, visit, care or something else</option>{["Order", "Visit", "Care", "Something else"].map((o) => <option key={o}>{o}</option>)}</select>
        </label>
        <label className="flex flex-col gap-1"><span className={label}>Message</span><textarea required className={`${field} h-32 bg-white`} placeholder="Write here" /></label>
        <Button type="submit" className="self-start">Send message</Button>
      </form>
      <Modal open={sent} onClose={() => setSent(false)} eyebrow="MESSAGE SENT" title="Thanks, we got it.">
        <p>We reply within one working day, by email.</p>
      </Modal>
    </section>
  );
}
