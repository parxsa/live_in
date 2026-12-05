import { Button } from "@/components/ui";
import { TIER_ROWS, TIERS } from "@/lib/content";

export const metadata = { title: "Insider tiers · live_in" };

const STEPS = [["Rent", "Every month a piece hangs on your wall, you earn points. Higher value art earns more."], ["Collect", "Points add up over time. Cross a threshold and you move up a tier with better perks."], ["Spend", "Use points to cut your rent, or take them off the price when you decide to buy the piece."]];

export default function Tiers() {
  return (
    <>
      <section className="bg-navy px-5 py-16 text-white md:px-10">
        <p className="text-[11px] font-medium tracking-[0.04em] text-sky">THE LIVE_IN INSIDER PROGRAM</p>
        <h1 className="mt-3 font-display text-[56px] leading-none md:text-[96px]">Become an insider.</h1>
        <p className="mt-6 max-w-[520px] text-[15px]">Every month of renting earns you points. Points move you up the tiers and take money off, whether you are paying rent or buying the piece you have been living with.</p>
      </section>
      <section className="grid gap-4 px-5 py-12 md:grid-cols-3 md:px-10">
        {STEPS.map(([t, d], i) => (
          <div key={t} className="flex flex-col gap-2 border-t-[3px] border-black pt-4">
            <p className="text-[11px] font-medium tracking-[0.04em] text-muted">STEP {i + 1}</p>
            <h2 className="font-display text-[32px]">{t}</h2>
            <p className="text-[14px]">{d}</p>
          </div>
        ))}
      </section>
      <section className="px-5 pb-16 md:px-10">
        <h2 className="font-display text-[36px] md:text-[48px]">Work your way to the inside</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TIERS.map((t) => (
            <div key={t.n} className="flex flex-col border-[1.5px] border-black">
              <div className={`${t.color} p-5`}>
                <p className="text-[11px] font-medium tracking-[0.04em]">TIER {t.n}</p>
                <h3 className="font-display text-[32px]">{t.name}</h3>
                <p className="text-[13px]">{t.range}</p>
              </div>
              <dl className="flex flex-col p-5">
                {TIER_ROWS.map((r, i) => (
                  <div key={r} className="border-b border-line py-2 last:border-0">
                    <dt className="text-[11px] text-muted">{r}</dt>
                    <dd className={`text-[14px] ${t.perks[i] === "Not included" ? "text-muted" : "font-semibold"}`}>{t.perks[i]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <Button href="/browse" className="mt-10">Start earning points</Button>
      </section>
    </>
  );
}
