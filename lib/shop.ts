// Public business details, taken from the shop's Google Maps listing (Dec 2026).
// Swap in owner-confirmed details before launch.
export const shop = {
  name: "Furniture Street",
  tamilName: "ஃபர்னிச்சர் ஸ்ட்ரீட்",
  phoneDisplay: "044 2594 2591",
  phoneHref: "tel:+914425942591",
  addressLines: ["141, Parthasarathy Street", "Chinnasekkadu, Manali", "Chennai 600068"],
  hours: { open: { h: 10, m: 0 }, close: { h: 20, m: 30 }, label: "10 AM to 8:30 PM, every day" },
  rating: { score: "4.6", count: "nearly 14,000", value: 4.6, reviews: 14000 },
  lat: 13.1554899,
  lng: 80.2570009,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Furniture+Street+Manali+Chennai&query_place_id=ChIJca2UWkZlUjoRnTqRdsW0bMc",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Furniture+Street+Manali+Chennai&destination_place_id=ChIJca2UWkZlUjoRnTqRdsW0bMc",
  mapEmbed: "https://maps.google.com/maps?q=13.1554899,80.2570009&z=16&output=embed",
} as const;

export type Category = {
  slug: "cots" | "sofas" | "sofa-beds" | "beros" | "dressing";
  name: string;
  line: string;
  awning: [string, string];
  photo: Photo;
};

// Free stock photos (Unsplash License) standing in until the shop supplies its own.
export type Photo = { src: string; alt: string; credit: string; page: string };

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75&w=1600`;

export const photos = {
  bed: {
    src: u("photo-1688384452844-8364c3e2fc28"),
    alt: "Double bed with a solid wood frame and headboard, made up with pillows and a quilt",
    credit: "Slaapwijsheid.nl",
    page: "https://unsplash.com/photos/GJW6b9vim1s",
  },
  sofa: {
    src: u("photo-1550581190-9c1c48d21d6c"),
    alt: "Dark grey L-shaped sofa set with cushions and a matching ottoman",
    credit: "Sven Brandsma",
    page: "https://unsplash.com/photos/GZ5cKOgeIB0",
  },
  sofaBed: {
    src: u("photo-1787784543471-7a0ee77be322"),
    alt: "Metal-frame sofa bed with a long back cushion, beside a grey sofa and a round wooden table",
    credit: "Shiv Eshwath Aadhi",
    page: "https://unsplash.com/photos/1r0vpyFaQvs",
  },
  bero: {
    src: u("photo-1558997519-83ea9252edf8"),
    alt: "Tall two-door wooden wardrobe with two drawers below",
    credit: "Rumman Amin",
    page: "https://unsplash.com/photos/3fFBoEHee28",
  },
  dressing: {
    src: u("photo-1520783077-5c05dd1fdc99"),
    alt: "Wooden dressing table with a drawer and a framed mirror",
    credit: "Alex Lopez",
    page: "https://unsplash.com/photos/JR1ChBgzJvQ",
  },
} satisfies Record<string, Photo>;

export const categories: Category[] = [
  {
    slug: "cots",
    name: "Beds & king-size cots",
    line: "Single, double and king-size cots, from simple frames to carved headboards.",
    awning: ["var(--color-marigold)", "var(--color-board)"],
    photo: photos.bed,
  },
  {
    slug: "sofas",
    name: "Sofa sets",
    line: "Three-seaters, corner sets and matching chairs for the front room.",
    awning: ["var(--color-teak)", "var(--color-limewash)"],
    photo: photos.sofa,
  },
  {
    slug: "sofa-beds",
    name: "Sofa beds",
    line: "A sofa by day that opens into a bed when relatives stay over.",
    awning: ["var(--color-board)", "var(--color-marigold)"],
    photo: photos.sofaBed,
  },
  {
    slug: "beros",
    name: "Beros",
    line: "Wardrobes with lockers, shelves and full-length mirrors.",
    awning: ["var(--color-marigold)", "var(--color-teak)"],
    photo: photos.bero,
  },
  {
    slug: "dressing",
    name: "Dressing tables",
    line: "Mirrors, drawers and a stool to match the rest of the bedroom.",
    awning: ["var(--color-teak)", "var(--color-marigold)"],
    photo: photos.dressing,
  },
];
