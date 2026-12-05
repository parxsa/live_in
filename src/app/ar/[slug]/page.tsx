import { notFound } from "next/navigation";
import { artworks, getArtwork } from "@/lib/data";
import { ArView } from "./ArView";

export const generateStaticParams = () => artworks.map((a) => ({ slug: a.slug }));

export default async function ArPage({ params }: PageProps<"/ar/[slug]">) {
  const art = getArtwork((await params).slug);
  if (!art) notFound();
  return <ArView art={art} />;
}
