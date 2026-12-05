import { notFound } from "next/navigation";
import { artworks, getArtwork, getGallery } from "@/lib/data";
import { RentedPiece } from "./RentedPiece";

export const generateStaticParams = () => artworks.map((a) => ({ slug: a.slug }));

export default async function Page({ params }: PageProps<"/collection/[slug]">) {
  const art = getArtwork((await params).slug);
  if (!art) notFound();
  return <RentedPiece art={art} gallery={getGallery(art.gallery)!} />;
}
