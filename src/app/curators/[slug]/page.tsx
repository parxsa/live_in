import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArtCard } from "@/components/ui";
import { curators, getArtwork, getCurator } from "@/lib/data";

export const generateStaticParams = () => curators.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/curators/[slug]">): Promise<Metadata> {
  const c = getCurator((await params).slug);
  return c ? { title: `${c.name}'s picks` } : {};
}

export default async function CuratorPage({ params }: PageProps<"/curators/[slug]">) {
  const c = getCurator((await params).slug);
  if (!c) notFound();
  return (
    <>
      <section className="flex flex-col gap-4 px-5 pb-14 pt-16 md:px-10" style={{ background: c.color }}>
        <Link href="/hotlist" className="text-[13px] font-medium hover:underline">← The hotlist</Link>
        <p className="text-[12px] font-medium tracking-[0.08em]">{`${c.kind} · ${c.role} · ${c.month}`.toUpperCase()}</p>
        <h1 className="font-display text-[56px] leading-none md:text-[80px]">{c.name}</h1>
        <p className="text-[17px]">{c.blurb}</p>
      </section>
      <section className="grid gap-x-6 gap-y-14 px-5 py-14 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
        {c.picks.map((s) => <ArtCard key={s} art={getArtwork(s)!} imageHeight={400} />)}
      </section>
    </>
  );
}
