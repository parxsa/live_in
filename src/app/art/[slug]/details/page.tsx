import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { artworks, getArtwork, getGallery } from "@/lib/data";
import { DetailsView } from "./DetailsView";

export const generateStaticParams = () => artworks.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: PageProps<"/art/[slug]/details">): Promise<Metadata> {
  const a = getArtwork((await params).slug);
  return a ? { title: `${a.title} · Details` } : {};
}

export default async function DetailsPage({ params }: PageProps<"/art/[slug]/details">) {
  const art = getArtwork((await params).slug);
  if (!art) notFound();
  return <DetailsView art={art} gallery={getGallery(art.gallery)!} />;
}
