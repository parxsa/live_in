import Link from "next/link";
import { Button } from "@/components/ui";
import { FAQS, TIERS } from "@/lib/content";

export const metadata = { title: "How it works · live_in" };

const PHASES: { name: string; color: string; steps: [string, string][] }[] = [
  { name: "Find it", color: "bg-orange", steps: [["Take the taste quiz", "Pin the art that catches your eye. We read your board and help you put words to what you like."], ["Browse your picks", "See pieces matched to your taste, budget and space, and save the ones you keep coming back to."], ["Try it on your wall", "Scan your room and see the piece on your own wall in AR, before you decide to rent it."]] },
  { name: "Live with it", color: "bg-lime", steps: [["Delivered and hung", "We bring it home, check its condition with you and put it up, so it arrives ready to be looked at."], ["Live with it", "Keep it for at least 3 months. Scan the tag on the frame and stories about the work unlock as you go."], ["Regular check-ins", "Every 3 months we drop by to check the frame, canvas, wall, light and humidity around your piece."]] },
  { name: "Then decide", color: "bg-sky", steps: [["Extend it", "Not ready to say bye? Add 1 or 6 months, or send it back. Do neither and it renews each quarter."], ["Swap or return", "Not quite the one? In the first 2 weeks after delivery, send it back or trade it for another piece."], ["Buy it", "Can’t let it go? Ask to buy it, put your insider points toward the price and make it yours for good."]] },
];
const INCLUDED: [string, string][] = [["Delivered and hung", "Brought home, insured on the way, and put up for you."], ["Condition report", "Photographed before it leaves and again on return."], ["Certificate of authenticity", "Signed by the gallery and held on your account."], ["Maintenance check-in every 3 months", "Frame, canvas, wall, light and humidity."], ["Insured on your wall", "Fire, theft and accidental damage."], ["Gallery guarantee", "Not as described? We replace it or refund you."]];
const TIER_PERKS = [["Check-in every 3 months", "Delivery and installation included"], ["Check-in every 3 months", "1 free add-on check-in every 6 months", "Free delivery and installation"], ["Check-in every 3 months", "1 free add-on check-in every 3 months", "Free delivery and installation", "Paid access to art consultants and architects"], ["Check-in every 3 months", "2 free add-on check-ins every 3 months", "Free delivery and installation", "Paid access to art consultants and architects", "Free talks with artists and curators", "Exclusive invites to gallery events and seminars"]];

export default function HowItWorks() {
  let n = 0;
  return (
    <>
      <section className="bg-pink px-5 py-16 md:px-10">
        <p className="text-[11px] font-medium tracking-[0.04em]">HOW IT WORKS</p>
        <h1 className="mt-3 font-display text-[56px] leading-none md:text-[112px]">Live_in with it first.</h1>
        <p className="mt-6 text-[17px]">Real art on your wall, without having to buy it first.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {PHASES.map((p) => (
            <div key={p.name} className="flex flex-col gap-2 bg-white p-5">
              <h2 className="font-display text-[26px]">{p.name}</h2>
              {p.steps.map(([t]) => <p key={t} className="border-t border-line pt-2 text-[14px]">{t}</p>)}
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 md:px-10">
        <h2 className="font-display text-[40px] md:text-[56px]">Still wondering?</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {[["How live_in works", "live_in is an art rental service partnered with trusted, verified and prominent galleries across the country. We want to make art accessible, and the process of living with it and buying it simple."], ["The galleries", "We source the finest authentic art from trusted galleries across the country, so what reaches your wall is some of the best it has to offer. We help you find your piece, bring it home and hang it, then help you look after it for as long as it stays with you."], ["You", "You bring the wall and your taste. Pick the piece that pulls you in, live with it at your own pace and decide where it goes next."]].map(([t, d]) => (
            <div key={t} className="border-t-[3px] border-black pt-4"><h3 className="text-[19px] font-semibold">{t}</h3><p className="mt-2 text-[14px] leading-[1.55]">{d}</p></div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16 md:px-10">
        <h2 className="font-display text-[40px] md:text-[56px]">It’s easy to live_in</h2>
        <p className="text-[15px]">Having art in your home shouldn’t be rocket science.</p>
        {PHASES.map((p, pi) => (
          <div key={p.name} className="mt-10">
            <span className={`rounded-full px-4 py-1 text-[13px] font-medium ${p.color}`}>{p.name}</span>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {p.steps.map(([t, d], i) => {
                if (pi < 2 || i === 0) n++;
                return (
                  <div key={t} className="flex flex-col gap-2 border-[1.5px] border-black p-5">
                    <span className="font-display text-[32px]">{pi === 2 && i > 0 ? "or" : n}</span>
                    <h3 className="text-[18px] font-semibold">{t}</h3>
                    <p className="text-[14px]">{d}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <section className="bg-navy px-5 py-16 text-white md:px-10">
        <p className="text-[11px] font-medium tracking-[0.04em] text-sky">WHILE IT’S ON YOUR WALL</p>
        <h2 className="mt-2 font-display text-[40px] md:text-[56px]">All of this comes with your rent.</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INCLUDED.map(([t, d], i) => (
            <li key={t} className="flex gap-4 border-t border-white/30 pt-4"><span className="font-display text-[28px] text-pink">{i + 1}</span><span><strong className="block text-[16px]">{t}</strong><span className="text-[13px] text-white/80">{d}</span></span></li>
          ))}
        </ol>
        <p className="mt-8 text-[13px] text-white/80">Scan the tag on the frame and stories about the work unlock as you live with it.</p>
      </section>

      <section className="px-5 py-16 md:px-10">
        <p className="text-[11px] font-medium tracking-[0.04em] text-muted">THE LIVE_IN INSIDER PROGRAMME</p>
        <h2 className="mt-2 max-w-[760px] font-display text-[40px] leading-tight md:text-[56px]">The longer you live with art, the more you get.</h2>
        <p className="mt-4 max-w-[560px] text-[14px]">Every month of renting earns points, and higher value art earns more. Your lifetime points move you up the tiers. Spend points on rent, or take them off the price if you buy.</p>
        <Link href="/tiers" className="mt-4 inline-block text-[14px] font-semibold hover:underline">Explore the loyalty programme →</Link>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TIERS.map((t, i) => (
            <div key={t.name} className={`flex flex-col gap-2 p-5 ${t.color}`}>
              <h3 className="font-display text-[28px]">{t.name}</h3><p className="text-[12px]">{t.range}</p>
              <ul className="mt-2 flex flex-col gap-1 text-[13px]">{TIER_PERKS[i].map((x) => <li key={x}>✓ {x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16 md:px-10">
        <h2 className="font-display text-[40px]">FAQs</h2>
        <div className="mt-6 border-t border-black">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group border-b border-black">
              <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-[17px] font-semibold">{q}<span className="text-[22px] font-normal group-open:rotate-45">+</span></summary>
              <p className="pb-5 text-[14px] leading-[1.6]">{a}</p>
            </details>
          ))}
        </div>
        <Button href="/quiz" className="mt-10">Take the taste quiz</Button>
      </section>
    </>
  );
}
