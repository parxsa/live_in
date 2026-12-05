"use client";
import { HISTORY, type HistoryStatus } from "./data";
import { useStore } from "./store";

export type CollectionItem = { slug: string; when: string; status: HistoryStatus | "Arriving"; since: string; months: number };

/** Pieces you have lived with: your real orders first, then the prototype's sample history. */
export function useCollection(): CollectionItem[] {
  const { orders } = useStore();
  const mine: CollectionItem[] = orders.flatMap((o) =>
    o.items.map((i) => ({ slug: i.slug, when: `Arriving ${o.slot}`, status: "Arriving" as const, since: new Date(o.placedAt).toLocaleDateString("en-IN", { month: "long" }), months: i.months })),
  );
  const seen = new Set(mine.map((m) => m.slug));
  return [...mine, ...HISTORY.filter((h) => !seen.has(h.slug)).map((h) => ({ ...h, months: 3 }))];
}
