"use client";
import Image from "next/image";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArtCard, Button, Chip } from "@/components/ui";
import { artworks, galleries, shapeOf, tagsFor, wallOf } from "@/lib/data";

const ERAS = ["Impressionism", "Post-Impressionism", "Expressionism", "Abstract", "Modern", "Bengal School", "Folk", "Contemporary"];
const MEDIUMS = ["Oil", "Acrylic", "Watercolour", "Gouache", "Ink", "Mixed media"];
const ARTISTS = ["Vincent van Gogh", "Claude Monet", "Paul Gauguin", "Wassily Kandinsky", "Franz Marc", "Paul Signac", "Henri Rousseau"];
const WALLS = ["Small", "Medium", "Large", "Over a sofa"];
const SHAPES = ["Portrait", "Landscape", "Square"];
const LIVES = ["Wooden furniture", "White walls", "Dark sofa", "Plants"];
const OCCASIONS = ["Festive season", "Shaadi season", "New year", "Springtime", "Summer", "Monsoon", "Autumn", "Winter", "Housewarming", "Dinner party", "New job", "A gift", "Wedding"];
const MOODS = ["Calm", "Bold", "Cosy", "Playful", "Moody"];
const COLOURS: [string, string][] = [["navy", "#181a4d"], ["red", "#ff340c"], ["pink", "#f1aee0"], ["orange", "#ffae00"], ["sky", "#9ab3eb"], ["any", "#e6e6e6"]];
const FEMALE: string[] = []; // none of the current artists
const YOUNG: string[] = [];

type F = { budget: number; ready: boolean; freeSwap: boolean; medium: string[]; era: string[]; artists: string[]; galleries: string[]; colour: string | null; wall: string[]; shape: string[]; lives: string[]; occasion: string[]; mood: string[]; female: boolean; young: boolean };

// The prototype opens with this selection: "24 pieces for a calm monsoon room".
const INITIAL: F = { budget: 3500, ready: false, freeSwap: false, medium: ["Oil"], era: [], artists: [], galleries: [], colour: null, wall: [], shape: [], lives: [], occasion: ["Monsoon"], mood: ["Calm"], female: false, young: false };
const CLEAR: F = { ...INITIAL, budget: 5000, medium: [], occasion: [], mood: [] };

const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

function Section({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex flex-col gap-5 border-t border-line pb-8 pt-7">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center justify-between text-[14px] font-semibold">
        {title}
        <svg width="12" height="7" viewBox="0 0 11.6 6.6" fill="none" className={`transition-transform ${open ? "" : "rotate-180"}`} aria-hidden>
          <path d="M0.8 5.8L5.8 0.8L10.8 5.8" stroke="black" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && children}
    </div>
  );
}

function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-[10px] text-[13px] font-medium">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4 appearance-none border-[1.5px] border-black bg-white checked:bg-black checked:[background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><path d=%22M4 8l3 3 5-6%22 stroke=%22white%22 stroke-width=%221.8%22 fill=%22none%22/></svg>')]" />
      {label}
    </label>
  );
}

function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={onChange} className="flex w-full items-center justify-between text-[13px] font-medium">
      {label}
      <span className={`relative h-[22px] w-[38px] rounded-full transition-colors ${on ? "bg-black" : "bg-[#dbdbdb]"}`}>
        <span className={`absolute top-[3px] size-4 rounded-full bg-white transition-all ${on ? "left-[19px]" : "left-[3px]"}`} />
      </span>
    </button>
  );
}

function ChipGroup({ options, value, onToggle }: { options: string[]; value: string[]; onToggle: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-3">
      {options.map((o) => <Chip key={o} selected={value.includes(o)} onClick={() => onToggle(o)}>{o}</Chip>)}
    </div>
  );
}

export default function Browse() {
  const [f, setF] = useState<F>(INITIAL);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("best");
  const [showBanner, setShowBanner] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [artistQ, setArtistQ] = useState("");
  const [galleryQ, setGalleryQ] = useState("");
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const query = p.get("q"), gallery = p.get("gallery"), artist = p.get("artist");
    if (query || gallery || artist) {
      setF({ ...CLEAR, galleries: gallery ? [gallery] : [], artists: artist ? [artist] : [] });
      if (query) setQ(query);
    }
  }, []);
  const set = <K extends keyof F>(k: K, v: F[K]) => setF((p) => ({ ...p, [k]: v }));

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 2 && !["for", "the", "and", "with", "room", "living"].includes(w));
    let r = artworks.filter((a) => {
      const t = tagsFor(a.slug);
      if (a.price > f.budget) return false;
      if (f.ready && a.available === false) return false;
      if (f.medium.length && !f.medium.some((m) => a.medium.toLowerCase().startsWith(m.toLowerCase()))) return false;
      if (f.era.length && !f.era.some((e) => a.era === e || (e === "Abstract" && a.style === "Abstract") || (e === "Modern" && a.era === "Modernism"))) return false;
      if (f.artists.length && !f.artists.includes(a.artist)) return false;
      if (f.galleries.length && !f.galleries.includes(a.gallery)) return false;
      if (f.female && !FEMALE.includes(a.artist)) return false;
      if (f.young && !YOUNG.includes(a.artist)) return false;
      if (f.colour && f.colour !== "any" && !t.colours.includes(f.colour)) return false;
      if (f.wall.length && !f.wall.some((w) => (w === "Over a sofa" ? shapeOf(a) === "Landscape" : wallOf(a) === w))) return false;
      if (f.shape.length && !f.shape.includes(shapeOf(a))) return false;
      if (f.lives.length && !f.lives.some((l) => t.livesWith.includes(l))) return false;
      if (f.occasion.length && !f.occasion.some((o) => t.occasions.includes(o))) return false;
      if (f.mood.length && !f.mood.some((m) => t.mood.includes(m))) return false;
      if (words.length) {
        const hay = [a.title, a.artist, a.era, a.style, ...t.mood, ...t.occasions, ...t.livesWith, ...t.colours].join(" ").toLowerCase();
        if (!words.some((w) => hay.includes(w))) return false;
      }
      return true;
    });
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [f, q, sort]);

  const active: [string, () => void][] = [
    ...f.medium.map((m): [string, () => void] => [m, () => set("medium", toggle(f.medium, m))]),
    ...f.era.map((m): [string, () => void] => [m, () => set("era", toggle(f.era, m))]),
    ...f.artists.map((m): [string, () => void] => [m, () => set("artists", toggle(f.artists, m))]),
    ...f.galleries.map((m): [string, () => void] => [galleries.find((g) => g.slug === m)!.name, () => set("galleries", toggle(f.galleries, m))]),
    ...f.occasion.map((m): [string, () => void] => [m, () => set("occasion", toggle(f.occasion, m))]),
    ...f.mood.map((m): [string, () => void] => [m, () => set("mood", toggle(f.mood, m))]),
    ...f.wall.map((m): [string, () => void] => [`${m} wall`, () => set("wall", toggle(f.wall, m))]),
    ...f.shape.map((m): [string, () => void] => [m, () => set("shape", toggle(f.shape, m))]),
    ...f.lives.map((m): [string, () => void] => [m, () => set("lives", toggle(f.lives, m))]),
  ];
  const heading = [f.mood[0]?.toLowerCase(), f.occasion[0]?.toLowerCase()].filter(Boolean).join(" ");

  return (
    <div>
      <div className="flex flex-col gap-5 px-5 pb-6 pt-9 md:px-10">
        <h1 className="font-display text-[40px] md:text-[56px]">Find a piece for your space</h1>
        <label className="flex items-center gap-3 rounded-full border-[1.5px] border-black px-[22px] py-4">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><circle cx="7" cy="7" r="6.1" stroke="black" strokeWidth="1.8" fill="none" /></svg>
          <span className="sr-only">Search</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Try "calm for a monsoon living room" or "gift for a new job"`} className="w-full bg-transparent text-[15px] outline-none placeholder:text-muted" />
        </label>
      </div>

      {showBanner && (
        <div className="px-0 pb-14">
          <div className="relative flex flex-col gap-8 bg-sky px-5 py-12 md:flex-row md:items-center md:justify-between md:px-10 lg:h-[372px]">
            <div className="flex max-w-[948px] flex-col gap-[18px]">
              <p className="font-display text-[36px] leading-tight md:text-[53px]">See what lives well with your walls.</p>
              <p className="max-w-[830px] text-[18px] text-[#2e2b26] md:text-[20.7px]">Scan the room, get size and colour suggestions and pieces that go with your furniture and walls.</p>
              <Button href="/scan" className="self-start !px-8 !py-[19px] !text-[20.7px] !font-medium">Scan my room</Button>
            </div>
            <div className="relative h-[256px] w-full max-w-[341px] shrink-0 overflow-hidden rounded-[40%]">
              <Image src="/img/art/room.png" alt="" fill sizes="341px" className="object-cover" />
              <div className="absolute inset-0 bg-[rgba(222,201,201,0.2)]" />
            </div>
            <button type="button" onClick={() => setShowBanner(false)} aria-label="Dismiss" className="absolute right-5 top-4">
              <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden><path d="M8 8L20 20M20 8L8 20" stroke="black" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-10 px-5 pb-20 md:px-10 lg:flex-row lg:gap-[72px]">
        <button type="button" onClick={() => setShowFilters(!showFilters)} className="self-start rounded-full border border-black px-5 py-2 text-[14px] font-medium lg:hidden">
          {showFilters ? "Hide filters" : `Filters (${active.length})`}
        </button>
        <aside className={`${showFilters ? "flex" : "hidden"} w-full shrink-0 flex-col lg:flex lg:w-[280px]`} aria-label="Filters">
          <div className="flex items-center justify-between pb-6">
            <p className="text-[18px] font-semibold">Filters</p>
            <button type="button" onClick={() => setF(CLEAR)} className="text-[13px] text-muted hover:text-black">Clear all</button>
          </div>

          <p className="pb-1 pt-7 text-[11px] font-semibold tracking-[0.08em] text-muted">BUDGET AND DELIVERY</p>
          <Section title="Monthly budget">
            <div className="flex flex-col gap-3">
              <input type="range" min={500} max={5000} step={100} value={f.budget} onChange={(e) => set("budget", +e.target.value)} aria-label="Monthly budget" className="w-full accent-black" />
              <div className="flex justify-between text-[12px] text-muted">
                <span>₹500</span><span className="text-[13px] font-medium text-black">Up to ₹{f.budget.toLocaleString("en-IN")} / mo</span><span>₹5,000</span>
              </div>
            </div>
          </Section>
          <Section title="Availability">
            <div className="flex flex-wrap gap-3">
              <Chip selected={f.ready} onClick={() => set("ready", !f.ready)}>Ready to ship</Chip>
              <Chip selected={f.freeSwap} onClick={() => set("freeSwap", !f.freeSwap)}>Free swap</Chip>
            </div>
          </Section>

          <p className="pb-1 pt-7 text-[11px] font-semibold tracking-[0.08em] text-muted">THE ART</p>
          <Section title="Medium"><ChipGroup options={MEDIUMS} value={f.medium} onToggle={(v) => set("medium", toggle(f.medium, v))} /></Section>
          <Section title="Era and style"><ChipGroup options={ERAS} value={f.era} onToggle={(v) => set("era", toggle(f.era, v))} /></Section>
          <Section title="Artist">
            <div className="flex flex-col gap-[14px]">
              <Toggle on={f.female} onChange={() => set("female", !f.female)} label="Female artists" />
              <Toggle on={f.young} onChange={() => set("young", !f.young)} label="Young artists, under 35" />
            </div>
          </Section>
          <Section title="By artist">
            <div className="flex flex-col gap-[14px]">
              <input value={artistQ} onChange={(e) => setArtistQ(e.target.value)} placeholder="Search artists" className="rounded-full border border-black px-[14px] py-[9px] text-[13px] outline-none placeholder:text-muted" />
              {ARTISTS.filter((a) => a.toLowerCase().includes(artistQ.toLowerCase())).map((a) => (
                <Checkbox key={a} label={a} checked={f.artists.includes(a)} onChange={() => set("artists", toggle(f.artists, a))} />
              ))}
            </div>
          </Section>
          <Section title="Gallery">
            <div className="flex flex-col gap-[14px]">
              <input value={galleryQ} onChange={(e) => setGalleryQ(e.target.value)} placeholder="Search galleries" className="rounded-full border border-black px-[14px] py-[9px] text-[13px] outline-none placeholder:text-muted" />
              {galleries.filter((g) => g.name.toLowerCase().includes(galleryQ.toLowerCase())).map((g) => (
                <Checkbox key={g.slug} label={g.name} checked={f.galleries.includes(g.slug)} onChange={() => set("galleries", toggle(f.galleries, g.slug))} />
              ))}
            </div>
          </Section>

          <p className="pb-1 pt-7 text-[11px] font-semibold tracking-[0.08em] text-muted">YOUR SPACE AND MOMENT</p>
          <Section title="Room colour">
            <div className="flex gap-[10px]">
              {COLOURS.map(([name, hex]) => (
                <button key={name} type="button" aria-label={name === "any" ? "Neutral" : name} aria-pressed={f.colour === name}
                  onClick={() => set("colour", f.colour === name ? null : name)}
                  className={`size-[30px] rounded-full border ${f.colour === name ? "border-[2.5px] border-black" : "border-line"}`} style={{ background: hex }} />
              ))}
            </div>
          </Section>
          <Section title="Wall space"><ChipGroup options={WALLS} value={f.wall} onToggle={(v) => set("wall", toggle(f.wall, v))} /></Section>
          <Section title="Shape"><ChipGroup options={SHAPES} value={f.shape} onToggle={(v) => set("shape", toggle(f.shape, v))} /></Section>
          <Section title="Lives well with"><ChipGroup options={LIVES} value={f.lives} onToggle={(v) => set("lives", toggle(f.lives, v))} /></Section>
          <Section title="Occasion and season"><ChipGroup options={OCCASIONS} value={f.occasion} onToggle={(v) => set("occasion", toggle(f.occasion, v))} /></Section>
          <Section title="Mood"><ChipGroup options={MOODS} value={f.mood} onToggle={(v) => set("mood", toggle(f.mood, v))} /></Section>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col gap-7">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <p className="text-[18px] font-semibold">
              {results.length} {results.length === 1 ? "piece" : "pieces"}{heading ? ` for a ${heading} room` : ""}
            </p>
            <label className="text-[13px] text-muted">
              Sort:{" "}
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-transparent text-black outline-none">
                <option value="best">Best for your room</option>
                <option value="low">Price, low to high</option>
                <option value="high">Price, high to low</option>
              </select>
            </label>
            {active.length > 0 && (
              <div className="flex w-full flex-wrap items-center gap-2">
                {active.map(([label, remove]) => (
                  <Chip key={label} onClick={remove}>{label}&nbsp;&nbsp;×</Chip>
                ))}
                <button type="button" onClick={() => setF(CLEAR)} className="text-[13px] font-medium text-muted hover:text-black">Clear all</button>
              </div>
            )}
          </div>
          {results.length ? (
            <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((a) => <ArtCard key={a.slug} art={a} />)}
            </div>
          ) : (
            <div className="flex flex-col items-start gap-4 py-16">
              <p className="font-display text-[32px]">Nothing matches all of that.</p>
              <p className="text-[17px] text-muted">Try removing a filter or two.</p>
              <Button onClick={() => setF(CLEAR)}>Clear all filters</Button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
