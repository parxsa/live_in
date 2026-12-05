"use client";
// The "gallery room" from the piece page: the featured work on the back wall at true scale next to a
// 5'6" figure, with the rest of the collection hung along the side walls in perspective.
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { type Artwork, artworks } from "@/lib/data";

const PX_PER_CM = 2.28; // 168 cm figure ≈ 383 px, as in the Figma room
const ROOM_W = 1440, ROOM_H = 780;
const BACK = { left: 420, top: 110, w: 600, h: 548 }; // back wall; floor line at y = 658
const DEPTH = 820, PERSPECTIVE = 1000;

const dims = (a: Artwork) => {
  const [h, w] = a.size.replace(" cm", "").split(" × ").map(parseFloat);
  return { h, w };
};

/** Side-wall pieces are scaled down a little so big canvases don't swallow the wall. */
function sideSize(a: Artwork) {
  const { h, w } = dims(a);
  const s = Math.min(1, 230 / (Math.max(h, w) * PX_PER_CM));
  return { w: w * PX_PER_CM * s, h: h * PX_PER_CM * s };
}

function Wall({ side, pieces }: { side: "left" | "right"; pieces: Artwork[] }) {
  // Pieces are listed nearest-the-back-corner first.
  const placed = pieces.reduce<{ a: Artwork; w: number; h: number; at: number }[]>((list, a) => {
    const { w, h } = sideSize(a);
    const prev = list[list.length - 1];
    return [...list, { a, w, h, at: prev ? prev.at + prev.w + 60 : 70 }];
  }, []);
  const style =
    side === "left"
      ? { left: -DEPTH, width: DEPTH, transformOrigin: "right center", transform: "rotateY(90deg)" }
      : { left: BACK.w, width: DEPTH, transformOrigin: "left center", transform: "rotateY(-90deg)" };
  return (
    <div className="absolute top-0 h-full border-y border-black/30 bg-white" style={style}>
      {placed.map(({ a, w, h, at }) => (
        <Link key={a.slug} href={`/art/${a.slug}`} aria-label={`${a.title}, ${a.artist}`}
          className="absolute block shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition-opacity hover:opacity-90"
          style={{ width: w, height: h, top: BACK.h * 0.42 - h / 2, [side === "left" ? "right" : "left"]: at }}>
          <Image src={a.image} alt="" fill sizes="300px" className="object-cover" />
        </Link>
      ))}
    </div>
  );
}

export function GalleryRoom({ art }: { art: Artwork }) {
  const router = useRouter();
  const [showPerson, setShowPerson] = useState(true);
  const drag = useRef<number | null>(null);
  const i = artworks.findIndex((a) => a.slug === art.slug);
  const at = (k: number) => artworks[(i + k + artworks.length * 10) % artworks.length];
  const prev = at(-1), next = at(1);
  const left = [1, 2, 3, 4, 5].map((k) => at(-k));
  const right = [1, 2, 3, 4, 5].map((k) => at(k));

  const { w, h } = dims(art);
  // Very large canvases are shown at a reduced scale so they fit the back wall.
  const fit = Math.min(1, (BACK.w - 80) / (w * PX_PER_CM), 400 / (h * PX_PER_CM));
  const aw = w * PX_PER_CM * fit, ah = h * PX_PER_CM * fit;

  return (
    <div
      className="relative h-[520px] select-none overflow-hidden bg-white md:h-[780px]"
      onPointerDown={(e) => (drag.current = e.clientX)}
      onPointerUp={(e) => {
        if (drag.current === null) return;
        const dx = e.clientX - drag.current;
        drag.current = null;
        if (Math.abs(dx) > 60) router.push(`/art/${(dx < 0 ? next : prev).slug}`);
      }}
    >
      <div className="absolute left-1/2 top-0 origin-top -translate-x-1/2 max-md:scale-[0.667]" style={{ width: ROOM_W, height: ROOM_H }}>
        {/* 3D shell */}
        <div className="absolute inset-0" style={{ perspective: PERSPECTIVE, perspectiveOrigin: `${BACK.left + BACK.w / 2}px ${BACK.top + BACK.h * 0.5}px` }}>
          <div className="absolute" style={{ left: BACK.left, top: BACK.top, width: BACK.w, height: BACK.h, transformStyle: "preserve-3d" }}>
            <div className="absolute inset-0 border border-black/30 bg-white" />
            <Wall side="left" pieces={left} />
            <Wall side="right" pieces={right} />
            <div className="absolute left-0 w-full border-x border-black/20 bg-[#f7f7f5]" style={{ top: BACK.h, height: DEPTH, transformOrigin: "top center", transform: "rotateX(90deg)" }} />
            <div className="absolute left-0 w-full bg-white" style={{ top: -DEPTH, height: DEPTH, transformOrigin: "bottom center", transform: "rotateX(-90deg)" }} />
          </div>
        </div>

        {/* Featured piece, true to scale */}
        <div className="absolute border-[6px] border-black shadow-[0_14px_32px_rgba(0,0,0,0.2)]"
          style={{ width: aw + 12, height: ah + 12, left: 720 - aw / 2 - 6, top: 364 - ah / 2 - 6 }}>
          <Image src={art.image} alt={`${art.title} by ${art.artist}, hung in a gallery room`} fill sizes="400px" className="object-cover" priority />
        </div>

        {/* Scale figure */}
        {showPerson && (
          <>
            <div className="pointer-events-none absolute" style={{ left: BACK.left - 174, top: BACK.top + BACK.h - 420, width: 447, height: 447 }}>
              <Image src="/img/room/person.png" alt="" fill sizes="447px" className="object-contain" />
            </div>
            <div className="pointer-events-none absolute w-[10px]" style={{ left: BACK.left - 29, top: BACK.top + BACK.h - 383, height: 383 }}>
              <Image src="/img/room/heightLine.svg" alt="" fill unoptimized />
            </div>
            <span className="absolute rounded-full bg-black px-[10px] py-[5px] text-[13px] font-medium text-white" style={{ left: BACK.left - 83, top: BACK.top + BACK.h - 205 }}>
              5&apos;6&quot;
            </span>
            {fit < 1 && (
              <span className="absolute rounded-full bg-white px-3 py-1 text-[12px] text-muted" style={{ left: BACK.left + BACK.w / 2 - 70, top: BACK.top + 12 }}>
                Shown at {Math.round(fit * 100)}% scale
              </span>
            )}
          </>
        )}

        <button type="button" onClick={() => router.push(`/art/${prev.slug}`)} aria-label={`Previous: ${prev.title}`}
          className="absolute left-2 top-[368px] flex size-11 items-center justify-center rounded-full border border-black bg-white text-[18px] hover:bg-black hover:text-white">‹</button>
        <button type="button" onClick={() => router.push(`/art/${next.slug}`)} aria-label={`Next: ${next.title}`}
          className="absolute right-2 top-[368px] flex size-11 items-center justify-center rounded-full border border-black bg-white text-[18px] hover:bg-black hover:text-white">›</button>
        <p className="absolute left-1/2 top-[712px] -translate-x-1/2 text-[12px] text-muted">Drag or use the arrows to see what is next</p>
        <button type="button" onClick={() => setShowPerson(!showPerson)} aria-pressed={showPerson} aria-label="Show a person for scale"
          className="absolute left-[1352px] top-[704px] size-12">
          <Image src="/img/room/silhouetteButton.svg" alt="" fill unoptimized />
        </button>
      </div>
    </div>
  );
}
