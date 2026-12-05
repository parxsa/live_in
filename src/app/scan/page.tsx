"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Button } from "@/components/ui";

export default function ScanRoom() {
  const router = useRouter();
  const file = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [reading, setReading] = useState(false);

  const onFile = (f?: File) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      setPreview(r.result as string);
      try { sessionStorage.setItem("live_in.room", r.result as string); } catch { /* photo too large to keep; AR uses the sample room */ }
    };
    r.readAsDataURL(f);
  };
  const read = () => {
    setReading(true);
    setTimeout(() => router.push("/ar/two-tahitian-women"), 900);
  };

  return (
    <div className="px-5 pb-20 pt-8 md:px-10">
      <button type="button" onClick={() => router.back()} className="text-[13px] font-medium hover:underline">← Back</button>
      <p className="mt-6 text-[12px] font-medium tracking-[0.08em] text-muted">SCAN MY ROOM</p>
      <h1 className="mt-2 font-display text-[40px] md:text-[56px]">See what lives well with your walls.</h1>
      <p className="mt-2 text-[17px]">We read your wall size, colours and furniture, then suggest pieces that fit.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-4 bg-sky p-6 md:p-8">
          <h2 className="font-display text-[32px]">Use your phone</h2>
          <p className="text-[15px]">Scan this code, point your camera at the wall and move slowly.</p>
          {/* Decorative QR-style code (opens the scan page on a phone in the real product) */}
          <div className="grid size-[190px] grid-cols-9 gap-[2px] bg-white p-3" aria-label="QR code" role="img">
            {Array.from({ length: 81 }, (_, i) => {
              const x = i % 9, y = Math.floor(i / 9);
              const corner = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
              const on = corner || (x * 7 + y * 3 + x * y) % 3 === 0;
              return <span key={i} className={on ? "bg-black" : "bg-white"} />;
            })}
          </div>
          <Button onClick={read} className="self-start">{reading ? "Reading your room…" : "I have scanned it"}</Button>
        </div>
        <div className="flex flex-col gap-4 bg-pink p-6 md:p-8">
          <h2 className="font-display text-[32px]">Upload a photo</h2>
          <p className="text-[15px]">A straight on photo of the wall in daylight works best.</p>
          <button type="button" onClick={() => file.current?.click()} className="relative h-[190px] w-full max-w-[580px] overflow-hidden bg-white">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Your room" className="size-full object-cover" />
            ) : (
              <Image src="/img/art/room.png" alt="Example: a straight-on photo of a bedroom wall" fill sizes="580px" className="object-cover" />
            )}
          </button>
          <input ref={file} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
          <Button onClick={preview ? read : () => file.current?.click()} className="self-start">
            {reading ? "Reading your room…" : preview ? "Read my room" : "Upload and read my room"}
          </Button>
        </div>
      </div>
      <p className="mt-5 text-[12px] text-muted">Your room photos are only used to suggest and preview art.</p>
    </div>
  );
}
