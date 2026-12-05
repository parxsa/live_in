import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArtCard, Button } from "@/components/ui";
import { GalleryAbout } from "@/app/art/[slug]/details/DetailsView";
import { artworks, galleries, getGallery } from "@/lib/data";

export const generateStaticParams = () => galleries.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: PageProps<"/galleries/[slug]">): Promise<Metadata> {
  const g = getGallery((await params).slug);
  return g ? { title: g.name, description: g.tagline } : {};
}

export default async function GalleryPage({ params }: PageProps<"/galleries/[slug]">) {
  const g = getGallery((await params).slug);
  if (!g) notFound();
  const pieces = artworks.filter((a) => a.gallery === g.slug);
  return (
    <>
      <section className="flex flex-col gap-4 bg-navy px-5 pb-12 pt-12 text-white md:px-10">
        <Link href="/browse" className="text-[13px] font-medium hover:underline">← Back</Link>
        <p className="text-[12px] font-medium tracking-[0.08em] text-pink">VERIFIED GALLERY PARTNER · {g.city.toUpperCase()}</p>
        <h1 className="font-display text-[56px] leading-none md:text-[80px]">{g.name}</h1>
        <Button href={`/book-visit?gallery=${g.slug}`} variant="pink" className="mt-2 self-start !bg-lime">Book a gallery visit</Button>
      </section>
      <section className="flex flex-col gap-6 px-5 py-14 md:px-10">
        <h2 className="font-display text-[32px] md:text-[40px]">On rent from this gallery</h2>
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {pieces.map((a) => <ArtCard key={a.slug} art={a} imageHeight={400} />)}
        </div>
      </section>
      <GalleryAbout gallery={g} />
    </>
  );
}
