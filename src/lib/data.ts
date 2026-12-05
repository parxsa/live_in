// Artwork and gallery catalogue, taken from the live_in Figma prototype.
export type Gallery = { slug: string; name: string; city: string; tagline: string; body: string[]; goodFor: string; area: string; hours: string; email: string; phone: string; website: string; color: string };
export type Artwork = { slug: string; title: string; artist: string; year: string; era: string; style: string; medium: string; size: string; madeIn: string; gallery: string; price: number; originalValue: number; image: string; available?: boolean };

const galleryColors: Record<string, string> = { "studio-meler": "#9ab3eb", "saltline-studio": "#c7e53d", "gulmohar-room": "#f1aee0", "north-window": "#ffae00" };

export const galleries: Gallery[] = [
  {
    "slug": "studio-meler",
    "name": "Studio Meler",
    "city": "Mumbai",
    "tagline": "It started above a hardware shop, with friends borrowing pictures off the wall.",
    "body": [
      "Meler began as a two person print studio. People kept asking to take something home for a few weeks, and somewhere along the way the lending became the whole business.",
      "They hang work under daylight wherever they can, so what you see on a visit is close to what you get at home. Ask nicely and they will pull out the canvas racks."
    ],
    "goodFor": "Figures, still lifes and lots of colour",
    "area": "Kala Ghoda, Mumbai",
    "hours": "Tue to Sun, 11 to 7",
    "email": "hello@studiomeler.example",
    "phone": "+91 00000 00000",
    "website": "www.studiomeler.example"
  },
  {
    "slug": "saltline-studio",
    "name": "Saltline Studio",
    "city": "Pune",
    "tagline": "A garage, a shutter and some very loud paintings.",
    "body": [
      "Saltline started as a framing workshop, which is why they fuss over edges, mounts and how a heavy piece actually sits on a wall. The shutter is still on.",
      "They keep the big personalities: blue horses, fields that will not sit still, abstract work that takes over a room."
    ],
    "goodFor": "Bold colour, movement and big walls",
    "area": "Koregaon Park, Pune",
    "hours": "Mon to Sat, 11 to 7",
    "email": "hello@saltline.example",
    "phone": "+91 00000 00000",
    "website": "www.saltline.example"
  },
  {
    "slug": "gulmohar-room",
    "name": "Gulmohar Room",
    "city": "Bengaluru",
    "tagline": "A living room that never got turned back.",
    "body": [
      "The gallery sits in an old bungalow with a gulmohar tree out front. Nothing hangs in a white cube. Pieces go above a sofa, next to a bookshelf or at the end of a corridor, so you judge them the way you would at home.",
      "Their soft spot is water and weather: ports, ponds, mornings that have not fully started."
    ],
    "goodFor": "Water, soft light and quiet rooms",
    "area": "Indiranagar, Bengaluru",
    "hours": "Wed to Mon, 10 to 6",
    "email": "hello@gulmoharroom.example",
    "phone": "+91 00000 00000",
    "website": "www.gulmoharroom.example"
  },
  {
    "slug": "north-window",
    "name": "North Window",
    "city": "Delhi",
    "tagline": "Named after the one window they refuse to cover.",
    "body": [
      "North light stays steady through the day, so the whole viewing room is built around a single tall window. They would rather you came twice, once at noon and once at dusk.",
      "The collection leans towards streets and night scenes, the kind of paintings that change when the lamp comes on."
    ],
    "goodFor": "Night scenes, streets and evenings",
    "area": "Hauz Khas, Delhi",
    "hours": "Tue to Sat, 12 to 8",
    "email": "hello@northwindow.example",
    "phone": "+91 00000 00000",
    "website": "www.northwindow.example"
  }
].map((g) => ({ ...g, color: galleryColors[g.slug] }));

export const artworks: Artwork[] = [
  {
    "slug": "two-tahitian-women",
    "title": "Two Tahitian Women",
    "artist": "Paul Gauguin",
    "year": "1899",
    "era": "Post-Impressionism",
    "style": "Symbolism and Primitivism",
    "medium": "Oil on canvas",
    "size": "94 × 72 cm",
    "madeIn": "Tahiti",
    "gallery": "studio-meler",
    "price": 2900,
    "originalValue": 58000,
    "image": "/img/art/two-tahitian-women.jpg"
  },
  {
    "slug": "wheat-field-with-cypresses",
    "title": "Wheat Field with Cypresses",
    "artist": "Vincent van Gogh",
    "year": "1889",
    "era": "Post-Impressionism",
    "style": "Impasto landscape",
    "medium": "Oil on canvas",
    "size": "73 × 93 cm",
    "madeIn": "Saint-Rémy, France",
    "gallery": "studio-meler",
    "price": 2600,
    "originalValue": 52000,
    "image": "/img/art/wheat-field-with-cypresses.jpg"
  },
  {
    "slug": "blue-horse-i",
    "title": "Blue Horse I",
    "artist": "Franz Marc",
    "year": "1911",
    "era": "Expressionism",
    "style": "Der Blaue Reiter",
    "medium": "Oil on canvas",
    "size": "112 × 85 cm",
    "madeIn": "Germany",
    "gallery": "saltline-studio",
    "price": 2500,
    "originalValue": 50000,
    "image": "/img/art/blue-horse-i.jpg"
  },
  {
    "slug": "the-port-of-saint-tropez",
    "title": "The Port of Saint-Tropez",
    "artist": "Paul Signac",
    "year": "1901",
    "era": "Post-Impressionism",
    "style": "Neo-Impressionism",
    "medium": "Oil on canvas",
    "size": "131 × 161.5 cm",
    "madeIn": "Saint-Tropez, France",
    "gallery": "gulmohar-room",
    "price": 2300,
    "originalValue": 46000,
    "image": "/img/art/the-port-of-saint-tropez.jpg"
  },
  {
    "slug": "sunflowers",
    "title": "Sunflowers",
    "artist": "Vincent van Gogh",
    "year": "1888",
    "era": "Post-Impressionism",
    "style": "Still life",
    "medium": "Oil on canvas",
    "size": "92.2 × 73 cm",
    "madeIn": "Arles, France",
    "gallery": "studio-meler",
    "price": 2700,
    "originalValue": 54000,
    "image": "/img/art/sunflowers.jpg"
  },
  {
    "slug": "the-dream",
    "title": "The Dream",
    "artist": "Henri Rousseau",
    "year": "1910",
    "era": "Post-Impressionism",
    "style": "Naïve art",
    "medium": "Oil on canvas",
    "size": "204.5 × 298.5 cm",
    "madeIn": "Paris, France",
    "gallery": "studio-meler",
    "price": 1900,
    "originalValue": 38000,
    "image": "/img/art/the-dream.jpg"
  },
  {
    "slug": "water-lilies",
    "title": "Water Lilies",
    "artist": "Claude Monet",
    "year": "1906",
    "era": "Impressionism",
    "style": "Water landscape",
    "medium": "Oil on canvas",
    "size": "89.9 × 94.1 cm",
    "madeIn": "Giverny, France",
    "gallery": "gulmohar-room",
    "price": 2400,
    "originalValue": 48000,
    "image": "/img/art/water-lilies.jpg"
  },
  {
    "slug": "composition-vii",
    "title": "Composition VII",
    "artist": "Wassily Kandinsky",
    "year": "1913",
    "era": "Modernism",
    "style": "Abstract",
    "medium": "Oil on canvas",
    "size": "200.6 × 302.2 cm",
    "madeIn": "Munich, Germany",
    "gallery": "saltline-studio",
    "price": 3200,
    "originalValue": 64000,
    "image": "/img/art/composition-vii.jpg"
  },
  {
    "slug": "the-yellow-house",
    "title": "The Yellow House",
    "artist": "Vincent van Gogh",
    "year": "1888",
    "era": "Post-Impressionism",
    "style": "Street scene",
    "medium": "Oil on canvas",
    "size": "72 × 91.5 cm",
    "madeIn": "Arles, France",
    "gallery": "north-window",
    "price": 2100,
    "originalValue": 42000,
    "image": "/img/art/the-yellow-house.jpg"
  },
  {
    "slug": "cafe-terrace-at-night",
    "title": "Cafe Terrace at Night",
    "artist": "Vincent van Gogh",
    "year": "1888",
    "era": "Post-Impressionism",
    "style": "Night scene",
    "medium": "Oil on canvas",
    "size": "81 × 65.5 cm",
    "madeIn": "Arles, France",
    "gallery": "north-window",
    "price": 3000,
    "originalValue": 60000,
    "image": "/img/art/cafe-terrace-at-night.jpg"
  },
  {
    "slug": "green-field",
    "title": "Green Field",
    "artist": "Vincent van Gogh",
    "year": "1889",
    "era": "Post-Impressionism",
    "style": "Landscape",
    "medium": "Oil on canvas",
    "size": "73 × 92.5 cm",
    "madeIn": "Saint-Rémy, France",
    "gallery": "saltline-studio",
    "price": 2200,
    "originalValue": 44000,
    "image": "/img/art/green-field.jpg"
  },
  {
    "slug": "starry-night-over-the-rhone",
    "title": "Starry Night Over the Rhône",
    "artist": "Vincent van Gogh",
    "year": "1888",
    "era": "Post-Impressionism",
    "style": "Night scene",
    "medium": "Oil on canvas",
    "size": "72.5 × 92 cm",
    "madeIn": "Arles, France",
    "gallery": "north-window",
    "price": 2800,
    "originalValue": 56000,
    "image": "/img/art/starry-night-over-the-rhone.jpg"
  },
  {
    "slug": "impression-sunrise",
    "title": "Impression, Sunrise",
    "artist": "Claude Monet",
    "year": "1872",
    "era": "Impressionism",
    "style": "Marine",
    "medium": "Oil on canvas",
    "size": "48 × 63 cm",
    "madeIn": "Le Havre, France",
    "gallery": "gulmohar-room",
    "price": 3400,
    "originalValue": 68000,
    "image": "/img/art/impression-sunrise.jpg"
  }
];

// Water Lilies shows "Remind me" in the browse grid: currently out on rent.
artworks.find((a) => a.slug === "water-lilies")!.available = false;

export const getArtwork = (slug: string) => artworks.find((a) => a.slug === slug);
export const getGallery = (slug: string) => galleries.find((g) => g.slug === slug);
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const RENTAL_PERIODS = [3, 6, 9, 12] as const;

// Filter tags for Browse. Shape is worked out from the size (height × width).
const TAGS: Record<string, { mood: string[]; colours: string[]; livesWith: string[]; occasions: string[] }> = {
  "two-tahitian-women": { mood: ["Calm", "Cosy"], colours: ["orange", "red"], livesWith: ["Wooden furniture", "Plants"], occasions: ["Monsoon", "Housewarming", "Summer"] },
  "wheat-field-with-cypresses": { mood: ["Calm", "Playful"], colours: ["sky", "orange"], livesWith: ["White walls", "Wooden furniture"], occasions: ["Monsoon", "Summer", "New job"] },
  "water-lilies": { mood: ["Calm"], colours: ["sky", "pink"], livesWith: ["White walls", "Plants"], occasions: ["Monsoon", "Springtime"] },
  "starry-night-over-the-rhone": { mood: ["Calm", "Moody"], colours: ["navy", "orange"], livesWith: ["Dark sofa", "White walls"], occasions: ["Monsoon", "Winter", "Dinner party"] },
  "composition-vii": { mood: ["Bold", "Playful"], colours: ["red", "navy"], livesWith: ["White walls"], occasions: ["New year", "New job"] },
  "blue-horse-i": { mood: ["Bold", "Playful"], colours: ["navy", "red"], livesWith: ["White walls", "Dark sofa"], occasions: ["A gift", "Housewarming"] },
  "sunflowers": { mood: ["Cosy", "Playful"], colours: ["orange"], livesWith: ["Wooden furniture", "Plants"], occasions: ["Festive season", "Summer", "A gift"] },
  "cafe-terrace-at-night": { mood: ["Cosy", "Moody"], colours: ["navy", "orange"], livesWith: ["Dark sofa", "Wooden furniture"], occasions: ["Dinner party", "Winter", "Festive season"] },
  "the-dream": { mood: ["Moody", "Calm"], colours: ["navy", "pink"], livesWith: ["Plants", "Dark sofa"], occasions: ["Monsoon", "Autumn"] },
  "the-yellow-house": { mood: ["Playful", "Cosy"], colours: ["orange", "sky"], livesWith: ["White walls", "Wooden furniture"], occasions: ["Housewarming", "Summer"] },
  "impression-sunrise": { mood: ["Calm", "Moody"], colours: ["sky", "orange"], livesWith: ["White walls", "Dark sofa"], occasions: ["Monsoon", "New year", "Wedding"] },
  "green-field": { mood: ["Calm", "Playful"], colours: ["sky"], livesWith: ["Plants", "Wooden furniture"], occasions: ["Springtime", "Monsoon", "Shaadi season"] },
  "the-port-of-saint-tropez": { mood: ["Calm", "Playful"], colours: ["pink", "sky"], livesWith: ["White walls", "Plants"], occasions: ["Summer", "Wedding", "Shaadi season"] },
};
export const tagsFor = (slug: string) => TAGS[slug];

export function shapeOf(a: Artwork): "Portrait" | "Landscape" | "Square" {
  const [h, w] = a.size.replace(" cm", "").split(" × ").map(parseFloat);
  if (Math.abs(h - w) / Math.max(h, w) < 0.08) return "Square";
  return h > w ? "Portrait" : "Landscape";
}
export function wallOf(a: Artwork): "Small" | "Medium" | "Large" {
  const [h, w] = a.size.replace(" cm", "").split(" × ").map(parseFloat);
  const m = Math.max(h, w);
  return m < 80 ? "Small" : m < 140 ? "Medium" : "Large";
}

// One-line descriptions for the piece page. The first is from the Figma file; the rest follow its voice.
export const BLURBS: Record<string, string> = {
  "two-tahitian-women": "Two women and a tray of mango blossoms, painted in Tahiti.",
  "wheat-field-with-cypresses": "A summer wheat field under rolling clouds, with a dark cypress rising like a flame.",
  "water-lilies": "Lilies drifting on the pond at Giverny, with the sky caught in the water.",
  "starry-night-over-the-rhone": "Gas lamps and stars reflected in the river at Arles, with a couple walking the bank.",
  "composition-vii": "A storm of colour and line that Kandinsky planned over thirty sketches.",
  "blue-horse-i": "A young blue horse standing among bright, rolling hills.",
  "sunflowers": "Fourteen sunflowers in a yellow vase, from full bloom to seed.",
  "cafe-terrace-at-night": "A lit café terrace on a cobbled street, under a deep blue night sky.",
  "the-dream": "A woman on a velvet sofa, dreaming herself into a moonlit jungle.",
  "the-yellow-house": "The house in Arles that Van Gogh rented, under a hard blue sky.",
  "impression-sunrise": "The port of Le Havre at dawn, the orange sun just breaking through the mist.",
  "green-field": "A young wheat field in spring, rippling under a sky full of cloud.",
  "the-port-of-saint-tropez": "Sailing boats at rest in the harbour, painted in small dabs of pure colour.",
};

export type Curator = { slug: string; name: string; role: string; kind: string; month: string; blurb: string; picks: string[]; color: string };
export const curators: Curator[] = [
  { slug: "meera-kulkarni", name: "Meera Kulkarni", kind: "Guest curator", role: "Artist", month: "December 2026", blurb: "Expert picks from the curator of CSMVS, Mumbai", color: "#9ab3eb",
    picks: ["blue-horse-i", "sunflowers", "two-tahitian-women", "starry-night-over-the-rhone", "wheat-field-with-cypresses"] },
  { slug: "arjun-dalvi", name: "Arjun Dalvi", kind: "live_in Insider", role: "Designer", month: "November 2026", blurb: "Four pieces for rooms that get the evening light.", color: "#c7e53d",
    picks: ["starry-night-over-the-rhone", "green-field", "wheat-field-with-cypresses", "the-port-of-saint-tropez"] },
  { slug: "tara-menon", name: "Tara Menon", kind: "Guest curator", role: "Art Influencer", month: "October 2026", blurb: "Cosy, moody picks for the first cold evenings.", color: "#f1aee0",
    picks: ["cafe-terrace-at-night", "water-lilies", "the-dream", "the-yellow-house"] },
];
export const getCurator = (slug: string) => curators.find((c) => c.slug === slug);

// Sample rental history used for the collection and For you screens (from the prototype).
export type HistoryStatus = "Living with now" | "Kept" | "Swapped" | "Returned";
export const HISTORY: { slug: string; when: string; status: HistoryStatus; since: string }[] = [
  { slug: "two-tahitian-women", when: "August to November", status: "Living with now", since: "August" },
  { slug: "wheat-field-with-cypresses", when: "January to December", status: "Kept", since: "January" },
  { slug: "water-lilies", when: "October to December", status: "Returned", since: "October" },
  { slug: "starry-night-over-the-rhone", when: "July", status: "Swapped", since: "July" },
  { slug: "composition-vii", when: "April", status: "Returned", since: "April" },
];

// "Stories behind the work" for a rented piece. Two Tahitian Women's are from the prototype.
export type Story = { title: string; month: number; teaser: string; body: string; facts?: [string, string][]; note?: [string, string] };
export function storiesFor(slug: string): Story[] {
  const a = getArtwork(slug)!;
  if (slug === "two-tahitian-women") {
    return [
      { title: "Why he left Paris", month: 1, teaser: "Gauguin left for Tahiti in search of a life he felt Europe had lost.",
        body: "Money was tight and city life wore on him. Gauguin went looking for a simpler life that he felt Europe had lost, far from urban France.",
        facts: [["1891", "First sails from France to Tahiti."], ["1893", "Returns to Paris with the Tahiti work."], ["1895", "Goes back to Tahiti, this time for good."], ["1899", "Paints Two Tahitian Women."]],
        note: ["Before you picture paradise", "French colonial rule had already changed the Tahiti he found. Much of what he painted was his own idealised version of it."] },
      { title: "The two women", month: 2, teaser: "Who sat for the painting and how it was made.",
        body: "Two women stand close against a dappled yellow and green ground. One holds a tray of red mango blossoms.",
        facts: [["Painted", "1899"], ["Medium", "Oil on canvas"], ["Size", "94 × 72 cm"]],
        note: ["You can find them again", "The same two figures appear in Faa Iheihe (1898) and Rupe Rupe (1899). Museums today also question how freely Gauguin shaped images of Indigenous women."] },
      { title: "Unlocks soon!", month: 3, teaser: "Keep renting to read the next story.", body: "" },
    ];
  }
  return [
    { title: `How ${a.artist.split(" ").pop()} painted it`, month: 1, teaser: BLURBS[slug], body: `${BLURBS[slug]} ${a.artist} painted it in ${a.madeIn}, in ${a.year}.`, facts: [["Painted", a.year], ["Medium", a.medium], ["Size", a.size]] },
    { title: "Where it hung before", month: 2, teaser: "The rooms and walls it has lived on.", body: "" },
    { title: "Unlocks soon!", month: 3, teaser: "Keep renting to read the next story.", body: "" },
  ];
}
