// Public business details, taken from the shop's Google Maps listing (Dec 2026).
// Swap in owner-confirmed details before launch.
export const shop = {
  name: "Furniture Street",
  tamilName: "ஃபர்னிச்சர் ஸ்ட்ரீட்",
  phoneDisplay: "044 2594 2591",
  phoneHref: "tel:+914425942591",
  addressLines: ["141, Parthasarathy Street", "Chinnasekkadu, Manali", "Chennai 600068"],
  hours: { open: { h: 10, m: 0 }, close: { h: 20, m: 30 }, label: "10 AM to 8:30 PM, every day" },
  rating: { score: "4.6", count: "nearly 14,000" },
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
};

export const categories: Category[] = [
  {
    slug: "cots",
    name: "Beds & king-size cots",
    line: "Single, double and king-size cots, from simple frames to carved headboards.",
    awning: ["var(--color-marigold)", "var(--color-board)"],
  },
  {
    slug: "sofas",
    name: "Sofa sets",
    line: "Three-seaters, corner sets and matching chairs for the front room.",
    awning: ["var(--color-teak)", "var(--color-limewash)"],
  },
  {
    slug: "sofa-beds",
    name: "Sofa beds",
    line: "A sofa by day that opens into a bed when relatives stay over.",
    awning: ["var(--color-board)", "var(--color-marigold)"],
  },
  {
    slug: "beros",
    name: "Beros",
    line: "Wardrobes with lockers, shelves and full-length mirrors.",
    awning: ["var(--color-marigold)", "var(--color-teak)"],
  },
  {
    slug: "dressing",
    name: "Dressing tables",
    line: "Mirrors, drawers and a stool to match the rest of the bedroom.",
    awning: ["var(--color-teak)", "var(--color-marigold)"],
  },
];
