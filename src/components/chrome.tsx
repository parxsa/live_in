"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { BagIcon, HeartIcon, Logomark } from "./icons";

const NAV = [
  { href: "/browse", label: "Browse art", match: ["/browse", "/art", "/scan", "/ar", "/galleries"], color: "bg-orange" },
  { href: "/hotlist", label: "The hotlist", match: ["/hotlist", "/curators"], color: "bg-olive" },
  { href: "/how-it-works", label: "How it works", match: ["/how-it-works"], color: "bg-pink" },
];

export function Header() {
  const path = usePathname();
  const { user, cart, wishlist } = useStore();
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-black bg-white px-5 py-[18px] md:px-10">
      <Link href="/" className="font-display text-[28px] leading-none md:text-[34px]">live_in</Link>
      <nav className="hidden items-center gap-2 md:flex" aria-label="Main">
        {NAV.map((n) => {
          const active = n.match.some((m) => path.startsWith(m));
          return (
            <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors ${active ? n.color : "hover:bg-black/5"}`}>
              {n.label}
            </Link>
          );
        })}
      </nav>
      {user ? (
        <div className="flex items-center gap-3 md:gap-5">
          <Link href="/wishlist" aria-label={`Wishlist (${wishlist.length})`} className="relative">
            <HeartIcon box={36} className="size-9" />
          </Link>
          <Link href="/account" aria-label="My account" className="flex size-9 items-center justify-center rounded-full bg-pink text-[14px] font-semibold text-navy">
            {user.name.charAt(0).toUpperCase()}
          </Link>
          <Link href="/cart" aria-label={`Cart (${cart.length})`} className="relative">
            <BagIcon />
            {cart.length > 0 && (
              <span className="absolute -right-1 -top-1 flex size-[18px] items-center justify-center rounded-full bg-hot text-[11px] font-semibold text-white">{cart.length}</span>
            )}
          </Link>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Link href="/login" className="rounded-full px-4 py-2 text-[14px] font-medium hover:bg-black/5">Log in</Link>
          <Link href="/signup" className="rounded-full bg-olive px-4 py-2 text-[14px] font-semibold hover:brightness-95">Start renting</Link>
        </div>
      )}
    </header>
  );
}

// Footer colour changes per section in the prototype.
function footerTheme(path: string) {
  if (/^\/art\/[^/]+\/details/.test(path)) return { bg: "bg-hot", logo: "text-navy" };
  if (path.startsWith("/cart") || path.startsWith("/checkout/payment")) return { bg: "bg-orange", logo: "text-[#273287]" };
  if (path.startsWith("/checkout/delivery")) return { bg: "bg-navy", logo: "text-pink" };
  if (path.startsWith("/checkout/confirmed")) return { bg: "bg-[#0f4a42]", logo: "text-pink" };
  if (path.startsWith("/quiz")) return { bg: "bg-pink", logo: "text-[#0f4a42]" };
  if (path.startsWith("/for-you")) return { bg: "bg-[#e00a0f]", logo: "text-pink" };
  if (path.startsWith("/track")) return { bg: "bg-pink", logo: "text-[#0f4a42]" };
  if (path.startsWith("/book-visit")) return { bg: "bg-[#e00a0f]", logo: "text-pink" };
  if (/^\/collection\/[^/]+\/(decide|return|swap)/.test(path)) return { bg: "bg-red", logo: "text-[#4a1200]" };
  if (/^\/collection\/[^/]+\/buy/.test(path)) return { bg: "bg-orange", logo: "text-[#273287]" };
  if (path.startsWith("/collection")) return { bg: "bg-hot", logo: "text-navy" };
  if (path.startsWith("/wishlist")) return { bg: "bg-sky", logo: "text-navy" };
  if (path.startsWith("/tiers")) return { bg: "bg-lime", logo: "text-navy" };
  if (path.startsWith("/account")) return { bg: "bg-[#0f4a42]", logo: "text-pink" };
  if (path.startsWith("/how-it-works")) return { bg: "bg-pink", logo: "text-[#0f4a42]" };
  if (path.startsWith("/art/")) return { bg: "bg-olive", logo: "text-navy" };
  if (path.startsWith("/hotlist")) return { bg: "bg-[#0f4a42]", logo: "text-white" };
  if (path.startsWith("/curators")) return { bg: "bg-red", logo: "text-[#4a1200]" };
  if (path.startsWith("/galleries")) return { bg: "bg-[#273287]", logo: "text-sky" };
  return { bg: "bg-navy", logo: "text-[#e0e0e0]" };
}

const FOOTER = [
  { title: "Discover", links: [["The hotlist", "/hotlist"], ["Taste quiz", "/quiz"], ["For you", "/for-you"]] },
  { title: "live_in", links: [["How it works", "/how-it-works"], ["Tiers", "/tiers"], ["Delivery and care", "/delivery-and-care"]] },
  { title: "Help", links: [["Contact", "/help#contact"], ["FAQ", "/help"], ["Terms", "/terms"]] },
];

export function Footer() {
  const path = usePathname();
  const t = footerTheme(path);
  if (["/signup", "/verify", "/login"].includes(path)) return null; // full-bleed auth screens
  return (
    <footer className={`${t.bg} flex flex-col gap-12 px-5 pb-10 pt-16 md:px-10 ${["bg-pink", "bg-lime", "bg-sky", "bg-orange"].includes(t.bg) ? "text-black" : "text-white"}`}>
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <Link href="/" className={t.logo}><Logomark className="h-[160px] w-[156px] md:h-[216px] md:w-[210px]" /></Link>
        <p className="w-[320px] text-[22px] font-medium leading-[1.3] tracking-[-0.02em]">No pressure. No commitments. Just you and your piece.</p>
      </div>
      <div className="h-px w-full bg-current opacity-25" />
      <div className="flex flex-wrap gap-x-20 gap-y-8">
        {FOOTER.map((col) => (
          <div key={col.title} className="flex flex-col gap-[10px]">
            <p className="text-[13px] font-medium">{col.title}</p>
            {col.links.map(([label, href]) => (
              <Link key={href} href={href} className="text-[16px] leading-[1.3] tracking-[-0.01em] hover:underline">{label}</Link>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}
