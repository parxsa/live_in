import { Button } from "@/components/ui";
import { CARE } from "@/lib/content";

export const metadata = { title: "Delivery and care · live_in" };

export default function Care() {
  return (
    <section className="px-5 pb-20 pt-12 md:px-10">
      <p className="text-[11px] font-medium tracking-[0.04em] text-muted">DELIVERY AND CARE</p>
      <h1 className="mt-2 max-w-[900px] font-display text-[44px] leading-tight md:text-[72px]">We bring it. We hang it. We look after it.</h1>
      <div className="mt-12 grid border-l border-t border-black sm:grid-cols-2 lg:grid-cols-3">
        {CARE.map(([t, d], i) => (
          <div key={t} id={t.startsWith("Extra") ? "add-on" : undefined} className={`flex min-h-[200px] scroll-mt-24 flex-col gap-3 border-b border-r border-black p-6 ${t.startsWith("Extra") ? "bg-lime" : ""}`}>
            <span className="font-display text-[20px] text-muted">0{i + 1}</span>
            <h2 className="text-[20px] font-semibold">{t}</h2>
            <p className="text-[14px]">{d}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/collection">Book a check-in</Button>
        <Button href="/help" variant="outline" className="!font-medium">Read the FAQ</Button>
      </div>
    </section>
  );
}
