"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, type ComponentProps, type ReactNode } from "react";
import { type Artwork, inr } from "@/lib/data";
import { useStore } from "@/lib/store";
import { HeartIcon } from "./icons";
import { Modal } from "./Modal";

type BtnProps = { href?: string; variant?: "black" | "outline" | "olive" | "white" | "pink"; size?: "sm" | "md" | "lg"; className?: string; children: ReactNode } & Omit<ComponentProps<"button">, "className">;

const variants = {
  black: "bg-black text-white hover:bg-[#2b2b2b]",
  outline: "border border-black text-black hover:bg-black hover:text-white",
  olive: "bg-olive text-black hover:brightness-95",
  white: "bg-white text-black border border-black hover:bg-black hover:text-white",
  pink: "bg-pink text-black hover:brightness-95",
};
const sizes = { sm: "px-4 py-2 text-[14px]", md: "px-5 py-[11px] text-[15px] font-semibold", lg: "px-7 py-4 text-[15px]" };

/** Pill button from the Figma "Button / …" components. Renders a Link when given href. */
export function Button({ href, variant = "black", size = "md", className = "", children, ...rest }: BtnProps) {
  const cls = `inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium leading-[1.3] tracking-[-0.01em] transition-colors disabled:opacity-40 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button className={cls} {...rest}>{children}</button>;
}

/** Filter chip: black when selected, outlined otherwise. */
export function Chip({ selected, onClick, children, className = "" }: { selected?: boolean; onClick?: () => void; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-full px-[14px] py-2 text-[13px] font-medium whitespace-nowrap border transition-colors ${selected ? "bg-black text-white border-black" : "bg-white text-black border-black hover:bg-black/5"} ${className}`}
    >
      {children}
    </button>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[11px] font-semibold tracking-[0.08em] text-muted uppercase ${className}`}>{children}</p>;
}

export function WishlistButton({ slug, className = "" }: { slug: string; className?: string }) {
  const { wishlist, toggleWishlist } = useStore();
  const saved = wishlist.includes(slug);
  return (
    <button type="button" onClick={() => toggleWishlist(slug)} aria-label={saved ? "Remove from wishlist" : "Save to wishlist"} aria-pressed={saved} className={`p-1 ${className}`}>
      <HeartIcon filled={saved} />
    </button>
  );
}

/** Artwork card used in Browse, Hotlist, For you and Wishlist grids. */
export function ArtCard({ art, imageHeight = 360, cta = true }: { art: Artwork; imageHeight?: number; cta?: boolean }) {
  const { addToCart } = useStore();
  const available = art.available !== false;
  return (
    <div className="flex flex-col gap-[18px] bg-white">
      <Link href={`/art/${art.slug}`} className="relative block w-full overflow-hidden group" style={{ height: imageHeight }}>
        <Image src={art.image} alt={`${art.title} by ${art.artist}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        {!available && <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[12px] font-semibold">Out on rent</span>}
      </Link>
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3 text-black">
          <Link href={`/art/${art.slug}`} className="text-[17px] font-semibold hover:underline">{art.title}</Link>
          <div className="flex flex-col items-end gap-[2px] whitespace-nowrap">
            <p className="text-[15px]">{inr(art.price)} / mo</p>
            <p className="text-[12px]">Original value {inr(art.originalValue)}</p>
          </div>
        </div>
        <p className="text-[15px]">{art.artist}</p>
        {cta && (
          <div className="flex items-center gap-5">
            {available ? (
              <Link href="/cart" onClick={() => addToCart(art.slug, 3)} className="rounded-full bg-black px-5 py-[9px] text-[14px] font-medium text-white hover:bg-[#2b2b2b]">
                Rent now
              </Link>
            ) : (
              <RemindButton art={art} />
            )}
            <div className="flex-1" />
            <WishlistButton slug={art.slug} />
          </div>
        )}
      </div>
    </div>
  );
}

/** "Remind me" for a piece that is out on rent: saves it to the wishlist and confirms in a modal. */
export function RemindButton({ art }: { art: Artwork }) {
  const { wishlist, toggleWishlist } = useStore();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size="sm" variant="outline" className="!px-5 !py-[9px]" onClick={() => { if (!wishlist.includes(art.slug)) toggleWishlist(art.slug); setOpen(true); }}>Remind me</Button>
      <Modal open={open} onClose={() => setOpen(false)} eyebrow="REMINDER SET" title="We will tell you.">
        <p>{art.title} is currently rented. We will let you know by email and in the app the moment it comes back.</p>
      </Modal>
    </>
  );
}
