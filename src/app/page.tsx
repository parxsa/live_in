import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui";

const A = (s: string) => `/img/art/${s}.jpg`;

// Scattered thumbnails around the hero headline: [image, left, top, width, height, opacity] on a 1440×880 canvas.
const SCATTER: [string, number, number, number, number, number][] = [
  ["composition-vii", 932, 473, 36, 24, 0.15], ["the-dream", 649, 520, 38, 26, 0.18], ["starry-night-over-the-rhone", 418, 427, 40, 31, 0.21],
  ["water-lilies", 469, 285, 42, 40, 0.24], ["the-yellow-house", 750, 240, 44, 35, 0.27], ["impression-sunrise", 979, 329, 46, 36, 0.3],
  ["wheat-field-with-cypresses", 1146, 500, 54, 43, 0.45], ["green-field", 809, 663, 57, 47, 0.52], ["composition-vii", 383, 612, 60, 39, 0.59],
  ["the-dream", 189, 377, 63, 43, 0.66], ["the-kiss", 370, 130, 66, 66, 0.73], ["starry-night-over-the-rhone", 791, 75, 69, 54, 0.8],
  ["the-port-of-saint-tropez", 1132, 232, 72, 58, 0.87], ["blue-horse-i", 1354, 267, 92, 123, 1], ["the-kiss", 1116, 642, 96, 96, 1],
  ["sunflowers", 434, 694, 100, 125, 1], ["cafe-terrace-at-night", -12, 395, 104, 133, 1], ["two-tahitian-women", 222, 31, 108, 138, 1],
  ["the-port-of-saint-tropez", 900, -11, 112, 89, 1],
];

// Art strip: [image, width, height, top]
const STRIP: [string, number, number, number][] = [
  ["two-tahitian-women", 200, 260, 26], ["wheat-field-with-cypresses", 300, 226, 71], ["blue-horse-i", 200, 266, 23],
  ["starry-night-over-the-rhone", 300, 232, 68], ["sunflowers", 200, 254, 29], ["composition-vii", 300, 200, 84], ["water-lilies", 240, 240, 36],
];

function Steps({ steps }: { steps: [string, string, string][] }) {
  return (
    <ol className="flex w-full max-w-[492px] flex-col">
      {steps.map(([n, t, d], i) => (
        <li key={t} className={`flex gap-6 py-6 ${i > 0 ? "border-t border-black/25" : ""}`}>
          <span className={`w-11 shrink-0 font-display leading-none ${n === "or" ? "pt-2 text-[24px]" : "text-[46px]"}`}>{n}</span>
          <span className="flex flex-col gap-1">
            <span className="text-[21.6px] font-semibold">{t}</span>
            <span className="text-[17.5px]">{d}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function Framed({ src, w, h, border = 9, rotate = 0, className = "" }: { src: string; w: number; h: number; border?: number; rotate?: number; className?: string }) {
  return (
    <div className={`absolute shadow-[0_18px_31px_rgba(0,0,0,0.25)] ${className}`} style={{ width: w, height: h, borderWidth: border, borderColor: "white", transform: `rotate(${rotate}deg)` }}>
      <Image src={src} alt="" fill sizes="300px" className="object-cover" />
    </div>
  );
}

function Pill({ children, className, rotate }: { children: React.ReactNode; className: string; rotate: number }) {
  return (
    <span className={`absolute flex h-[62px] w-[156px] items-center justify-center rounded-full border text-[22px] font-semibold shadow-[0_18px_31px_rgba(0,0,0,0.25)] ${className}`} style={{ transform: `rotate(${rotate}deg)` }}>
      {children}
    </span>
  );
}

const FEATURES = [
  { tag: "The hotlist", n: "01", bg: "bg-olive", img: "impression-sunrise", title: "Picks from people you trust", body: "Monthly picks by artists, designers and curators. See what the people you love are loving!", cta: "See this month’s picks →", href: "/hotlist" },
  { tag: "Taste quiz", n: "02", bg: "bg-pink", img: "the-kiss", title: "Learn about the art you’re drawn to", body: "Pin the art styles you are drawn to. We analyse your taste and tell you more about it.", cta: "Take the taste quiz →", href: "/quiz" },
  { tag: "For you", n: "03", bg: "bg-orange", img: "the-yellow-house", title: "What should your next piece be?", body: "Recommendations that learn from what you rented, kept, swapped and returned.", cta: "See what is next →", href: "/for-you" },
];

export default function Landing() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[640px] overflow-hidden md:h-[880px]">
        <div className="absolute left-1/2 top-0 h-[880px] w-[1440px] -translate-x-1/2 max-md:scale-75 max-md:origin-top" aria-hidden>
          {SCATTER.map(([s, l, t, w, h, o], i) => (
            <div key={i} className="absolute" style={{ left: l, top: t, width: w, height: h, opacity: o }}>
              <Image src={A(s)} alt="" fill sizes="120px" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="relative z-10 mx-auto flex h-full flex-col items-center justify-center gap-6 px-5 text-center">
          <h1 className="font-display text-[48px] leading-none tracking-[-0.04em] md:text-[84px] md:whitespace-nowrap">
            live_in with your art,<br />before you commit.
          </h1>
          <p className="max-w-[582px] text-[19px] leading-[1.4] tracking-[-0.01em]">No pressure. No commitments. Just you and your piece.</p>
          <div className="flex flex-wrap justify-center gap-[10px]">
            <Button href="/hotlist" className="!px-[22px] !py-[13px]">See this month’s hotlist →</Button>
            <Button href="/quiz" variant="outline" className="!py-[13px] !font-medium">Take the taste quiz</Button>
          </div>
        </div>
      </section>

      {/* Art strip */}
      <Link href="/browse" className="block h-[340px] overflow-hidden bg-navy" aria-label="Browse all art">
        <div className="animate-marquee relative flex h-full w-max">
          {[0, 1].map((k) => (
            <div key={k} className="flex h-full gap-12 pl-6 pr-6">
              {STRIP.map(([s, w, h, t]) => (
                <div key={s} className="relative shrink-0 border-8 border-white shadow-[0_14px_24px_rgba(0,0,0,0.25)]" style={{ width: w, height: h, marginTop: t }}>
                  <Image src={A(s)} alt="" fill sizes="300px" className="object-cover" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </Link>

      {/* How renting works */}
      <section className="flex flex-col items-center pb-20">
        <Link href="/how-it-works" className="flex flex-col items-center gap-[14px] px-5 pb-12 pt-[88px] text-center">
          <h2 className="font-display text-[48px] md:text-[72px]">It’s easy to live_in</h2>
          <p className="text-[18px] text-muted">Having art in your home shouldn’t be rocket science.</p>
        </Link>

        <div className="w-full">
          {/* Find it */}
          <Link href="/quiz" className="flex flex-col items-center gap-8 bg-pink px-5 py-12 md:h-[560px] md:flex-row md:justify-center md:gap-[84px] md:py-5">
            <div className="relative h-[520px] w-[572px] shrink-0 max-md:scale-[0.6] max-md:-my-28">
              <Framed src={A("sunflowers")} w={195} h={250} rotate={-10} className="left-[101px] top-[135px]" />
              <Framed src={A("blue-horse-i")} w={195} h={255} rotate={10} className="left-[281px] top-[135px]" />
              <Framed src={A("two-tahitian-women")} w={231} h={299} border={10} className="left-[170px] top-[114px]" />
              <span className="absolute left-[340px] top-[428px] flex h-[52px] w-[195px] -rotate-6 items-center justify-center rounded-full border border-white bg-black text-[17px] font-semibold text-white">♥ Strong match</span>
            </div>
            <div className="flex w-full max-w-[540px] flex-col gap-6">
              <h3 className="font-display text-[48px] md:text-[64px]">Find it</h3>
              <Steps steps={[["1", "Take the taste quiz", "Tell us what you like."], ["2", "Browse your picks", "Matched to your taste, budget and space."], ["3", "Try it on your wall", "See it in your room with AR."]]} />
            </div>
          </Link>

          {/* Live with it */}
          <Link href="/delivery-and-care" className="flex flex-col-reverse items-center gap-8 bg-orange px-5 py-12 md:h-[560px] md:flex-row md:justify-center md:gap-[152px] md:py-5">
            <div className="flex w-full max-w-[540px] flex-col gap-6">
              <h3 className="font-display text-[48px] md:text-[64px]">Live with it</h3>
              <Steps steps={[["4", "Delivered and hung", "It arrives ready on your wall."], ["5", "Live with it", "Keep it for at least 3 months."], ["6", "Regular check-ins", "Care visits keep it in shape."]]} />
            </div>
            <div className="relative h-[481px] w-full max-w-[520px] shrink-0">
              <Image src="/img/art/room.png" alt="A bedroom with Wheat Field with Cypresses hung above the bed" fill sizes="520px" className="object-cover" />
              <div className="absolute left-[31%] top-[16%] h-[32%] w-[37.5%] border-[8px] border-black shadow-[0_18px_31px_rgba(0,0,0,0.25)]">
                <Image src={A("wheat-field-with-cypresses")} alt="" fill sizes="200px" className="object-cover" />
              </div>
              <span className="absolute -bottom-6 right-0 rounded-full bg-white px-[61px] py-[15px] text-[17px] font-semibold">✓ Hung for you</span>
            </div>
          </Link>

          {/* Then decide */}
          <Link href="/collection" className="flex flex-col items-center gap-8 bg-lime px-5 py-12 md:h-[560px] md:flex-row md:justify-center md:gap-[84px] md:py-5">
            <div className="relative h-[520px] w-[572px] shrink-0 max-md:scale-[0.6] max-md:-my-28">
              <Framed src={A("starry-night-over-the-rhone")} w={325} h={255} border={10} rotate={-3} className="left-[123px] top-[132px]" />
              <Pill className="left-[81px] top-[88px] bg-black border-white text-white" rotate={-8}>Extend</Pill>
              <Pill className="left-[340px] top-[99px] bg-pink border-black" rotate={7}>Swap</Pill>
              <Pill className="left-[208px] top-[380px] bg-white border-black" rotate={3}>Buy</Pill>
            </div>
            <div className="flex w-full max-w-[540px] flex-col gap-6">
              <h3 className="font-display text-[48px] md:text-[64px]">Then decide</h3>
              <Steps steps={[["7", "Extend it", "Add 1 or 6 months."], ["or", "Swap or return", "In the first 2 weeks after delivery."], ["or", "Buy it", "Make it yours for good."]]} />
            </div>
          </Link>
        </div>

        <Link href="/how-it-works" className="group flex h-[180px] w-full items-center justify-between bg-navy px-5 text-white md:px-[100px]">
          <span className="font-display text-[36px] md:text-[48px]">See how it works</span>
          <span className="font-display text-[64px] text-pink transition-transform group-hover:translate-x-2">→</span>
        </Link>
      </section>

      {/* Feature cards */}
      <section className="px-5 pb-20 md:px-10">
        <div className="grid gap-5 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.n} className={`${f.bg} flex flex-col gap-5 px-7 pb-8 pt-7`}>
              <div className="flex items-start justify-between">
                <span className="rounded-full border border-black px-3 py-[6px] text-[13px] font-medium">{f.tag}</span>
                <span className="font-display text-[28px] leading-none tracking-[-0.03em]">{f.n}</span>
              </div>
              <Link href={f.href} className="relative block h-[250px] w-full">
                <Image src={A(f.img)} alt="" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
              </Link>
              <p className="font-display text-[40px] leading-none tracking-[-0.04em] xl:text-[52px]">{f.title}</p>
              <p className="text-[17px] leading-[1.4] tracking-[-0.01em]">{f.body}</p>
              <div className="flex-1" />
              <Button href={f.href} className="self-start">{f.cta}</Button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
