"use client";
import { useEffect, useState } from "react";
import { useStore } from "./store";

/** The order named by ?order= in the URL, or the most recent one. */
export function useOrder() {
  const { orders } = useStore();
  const [id, setId] = useState<string | null>(null);
  useEffect(() => setId(new URLSearchParams(window.location.search).get("order")), []);
  return orders.find((o) => o.id === id) ?? orders[0] ?? null;
}
