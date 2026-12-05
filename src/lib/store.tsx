"use client";
// Prototype state (cart, wishlist, account, orders), kept in localStorage.
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartItem = { slug: string; months: number };
export type Order = { id: string; items: CartItem[]; placedAt: string; address: string; slot: string };
export type User = { name: string; email: string; phone?: string; tier: "Insider" | "Collector" | "Patron"; points: number };

type State = { cart: CartItem[]; wishlist: string[]; user: User | null; orders: Order[]; tasteProfile: string[] };
const empty: State = { cart: [], wishlist: [], user: null, orders: [], tasteProfile: [] };

type Store = State & {
  addToCart: (slug: string, months: number) => void;
  removeFromCart: (slug: string) => void;
  setMonths: (slug: string, months: number) => void;
  toggleWishlist: (slug: string) => void;
  signIn: (u: Partial<User> & { email: string }) => void;
  signOut: () => void;
  placeOrder: (o: Omit<Order, "id" | "placedAt" | "items">) => Order;
  setTasteProfile: (t: string[]) => void;
};

const Ctx = createContext<Store | null>(null);
const KEY = "live_in.state.v1";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(empty);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setS({ ...empty, ...JSON.parse(raw) });
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(s));
  }, [s, loaded]);

  const store: Store = {
    ...s,
    addToCart: (slug, months) =>
      setS((p) => ({ ...p, cart: [...p.cart.filter((c) => c.slug !== slug), { slug, months }] })),
    removeFromCart: (slug) => setS((p) => ({ ...p, cart: p.cart.filter((c) => c.slug !== slug) })),
    setMonths: (slug, months) =>
      setS((p) => ({ ...p, cart: p.cart.map((c) => (c.slug === slug ? { ...c, months } : c)) })),
    toggleWishlist: (slug) =>
      setS((p) => ({
        ...p,
        wishlist: p.wishlist.includes(slug) ? p.wishlist.filter((w) => w !== slug) : [...p.wishlist, slug],
      })),
    signIn: (u) =>
      setS((p) => ({
        ...p,
        user: { name: u.name || p.user?.name || u.email.split("@")[0], email: u.email, phone: u.phone, tier: "Insider", points: p.user?.points ?? 120 },
      })),
    signOut: () => setS((p) => ({ ...p, user: null })),
    placeOrder: (o) => {
      const order: Order = { ...o, items: s.cart, id: "LI-" + Math.floor(100000 + Math.random() * 900000), placedAt: new Date().toISOString() };
      setS((p) => ({ ...p, orders: [order, ...p.orders], cart: [] }));
      return order;
    },
    setTasteProfile: (t) => setS((p) => ({ ...p, tasteProfile: t })),
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore outside StoreProvider");
  return c;
}
