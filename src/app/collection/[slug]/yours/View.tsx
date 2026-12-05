"use client";
import { Button } from "@/components/ui";
import { Logomark } from "@/components/icons";
import { useRented } from "@/lib/useRented";

export function View({ slug }: { slug: string }) {
  const { art, gallery } = useRented(slug);
  return (
    <section className="flex flex-col gap-10 px-5 py-14 md:flex-row md:items-center md:px-10">
      <div className="flex flex-1 flex-col items-start gap-4">
        <p className="text-[11px] font-medium tracking-[0.04em] text-muted">REQUEST SENT</p>
        <h1 className="font-display text-[56px] leading-none md:text-[80px]">Almost yours.</h1>
        <p className="max-w-[440px] text-[15px]">Once {gallery.name} confirms the price and payment goes through, ownership moves to your profile with the papers. Care check-ins stay available.</p>
        <div className="flex gap-2">
          <Button href={`/collection/${art.slug}`}>Back to the piece</Button>
          <Button href="/account" variant="outline" className="!font-medium">My account</Button>
        </div>
      </div>
      <div className="flex w-full max-w-[460px] flex-col items-center gap-4 border-[6px] border-double border-black bg-[#fbf8ef] px-8 py-10 text-center">
        <Logomark className="h-12 w-12 text-navy" />
        <p className="text-[11px] font-semibold tracking-[0.12em]">CERTIFICATE OF AUTHENTICITY</p>
        <p className="font-display text-[32px] leading-tight">{art.title}</p>
        <p className="text-[13px]">{art.artist}, {art.year} · {art.medium} · {art.size}</p>
        <div className="h-px w-24 bg-black" />
        <p className="text-[12px] text-muted">Signed by {gallery.name} and held on your account.</p>
      </div>
    </section>
  );
}
