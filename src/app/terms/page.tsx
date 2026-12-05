import Link from "next/link";
import { LEGAL } from "@/lib/content";

export const metadata = { title: "Terms and conditions · live_in" };

export default function Terms() {
  return (
    <section className="px-5 pb-20 pt-10 md:px-10">
      <Link href="/" className="text-[13px]">← Back</Link>
      <p className="mt-6 text-[11px] font-medium tracking-[0.04em] text-muted">LEGAL</p>
      <h1 className="mt-1 font-display text-[44px] md:text-[64px]">Terms and conditions</h1>
      <ol className="mt-10 flex max-w-[860px] flex-col">
        {LEGAL.map(([t, d], i) => (
          <li key={t} className="grid gap-2 border-t border-black py-6 md:grid-cols-[60px_220px_1fr]">
            <span className="font-display text-[24px]">{i + 1}</span>
            <h2 className="text-[17px] font-semibold">{t}</h2>
            <p className="text-[14px] leading-[1.55]">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
