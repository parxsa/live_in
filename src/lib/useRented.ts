"use client";
import { notFound } from "next/navigation";
import { getArtwork, getGallery } from "./data";

/** The rented piece behind a /collection/[slug] sub-page. */
export function useRented(slug: string) {
  const art = getArtwork(slug);
  if (!art) notFound();
  return { art, gallery: getGallery(art.gallery)! };
}
