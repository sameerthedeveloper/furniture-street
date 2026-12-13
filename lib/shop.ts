import type { Category, Faq, Photo, ShopInfo, SiteContent } from "@/lib/cms/types";

// Starter content. The live site reads from the CMS database when one is connected,
// and falls back to this when it isn't (or the database can't be reached).
// Public business details, taken from the shop's Google Maps listing (Dec 2026).
// Swap in owner-confirmed details before launch.
export const shop: ShopInfo = {
  name: "Furniture Street",
  tamilName: "ஃபர்னிச்சர் ஸ்ட்ரீட்",
  phoneDisplay: "044 2594 2591",
  phoneHref: "tel:+914425942591",
  addressLines: ["141, Parthasarathy Street", "Chinnasekkadu, Manali", "Chennai 600068"],
  addressLinesTa: ["141, பார்த்தசாரதி தெரு", "சின்னசேக்காடு, மணலி", "சென்னை 600068"],
  hours: {
    open: { h: 10, m: 0 },
    close: { h: 20, m: 30 },
    label: "10 AM to 8:30 PM, every day",
    labelTa: "தினமும் காலை 10 முதல் இரவு 8:30 வரை",
  },
  rating: { score: "4.6", count: "nearly 14,000", value: 4.6, reviews: 14000 },
  lat: 13.1554899,
  lng: 80.2570009,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Furniture+Street+Manali+Chennai&query_place_id=ChIJca2UWkZlUjoRnTqRdsW0bMc",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Furniture+Street+Manali+Chennai&destination_place_id=ChIJca2UWkZlUjoRnTqRdsW0bMc",
  mapEmbed: "https://maps.google.com/maps?q=13.1554899,80.2570009&z=16&output=embed",
};

// Free stock photos (Unsplash License) standing in until the shop supplies its own.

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
    ask: "The cot size that fits your mattress",
    ta: {
      name: "கட்டில்கள் & கிங் சைஸ் கட்டில்கள்",
      line: "சிங்கிள், டபுள், கிங் சைஸ் கட்டில்கள். எளிய வடிவம் முதல் வேலைப்பாடுள்ள தலைப்பகுதி வரை.",
      ask: "உங்கள் மெத்தைக்குப் பொருந்தும் கட்டில் அளவு",
    },
    photo: photos.bed,
  },
  {
    slug: "sofas",
    name: "Sofa sets",
    line: "Three-seaters, corner sets and matching chairs for the front room.",
    ask: "Number of seats and the cushion fabric",
    ta: {
      name: "சோஃபா செட்கள்",
      line: "முன் அறைக்கு மூன்று இருக்கை சோஃபாக்கள், கார்னர் செட்கள், பொருந்தும் நாற்காலிகள்.",
      ask: "இருக்கைகளின் எண்ணிக்கை, குஷன் துணி",
    },
    photo: photos.sofa,
  },
  {
    slug: "sofa-beds",
    name: "Sofa beds",
    line: "A sofa by day that opens into a bed when relatives stay over.",
    ask: "How it opens, and the bed size when open",
    ta: {
      name: "சோஃபா கம் பெட்",
      line: "பகலில் சோஃபா. உறவினர்கள் தங்கும்போது படுக்கையாக விரியும்.",
      ask: "எப்படி விரியும், விரித்தால் படுக்கை அளவு என்ன",
    },
    photo: photos.sofaBed,
  },
  {
    slug: "beros",
    name: "Beros",
    line: "Wardrobes with lockers, shelves and full-length mirrors.",
    ask: "Number of doors, the locker and the mirror",
    ta: {
      name: "பீரோக்கள்",
      line: "லாக்கர், அடுக்குகள், முழு நீளக் கண்ணாடியுடன் கூடிய பீரோக்கள்.",
      ask: "கதவுகளின் எண்ணிக்கை, லாக்கர், கண்ணாடி",
    },
    photo: photos.bero,
  },
  {
    slug: "dressing",
    name: "Dressing tables",
    line: "Mirrors, drawers and a stool to match the rest of the bedroom.",
    ask: "Mirror size and a matching stool",
    ta: {
      name: "டிரெஸ்ஸிங் டேபிள்கள்",
      line: "படுக்கையறைக்குப் பொருந்தும் கண்ணாடி, டிராயர்கள், ஸ்டூல்.",
      ask: "கண்ணாடி அளவு, பொருந்தும் ஸ்டூல்",
    },
    photo: photos.dressing,
  },
];

/** Worth asking about for every piece. */
export const commonAsks: { en: string; ta: string }[] = [
  { en: "Wood and finish", ta: "மரம் மற்றும் ஃபினிஷ்" },
  { en: "Price, and what's in stock today", ta: "விலை, இன்று இருப்பில் உள்ளவை" },
  { en: "Delivery and assembly at home", ta: "வீட்டிற்கு டெலிவரி, பொருத்துதல்" },
];

/** "{phone}" in an answer is replaced with the shop's phone number. */
export const faqs: Faq[] = [
  {
    q: ["When is the showroom open?", "ஷோரூம் எப்போது திறந்திருக்கும்?"],
    a: [
      "Every day, 10 AM to 8:30 PM. Weekday mornings are usually quieter; weekend evenings are busiest.",
      "தினமும் காலை 10 முதல் இரவு 8:30 வரை. வார நாட்களின் காலை பொதுவாக அமைதியாக இருக்கும்; வார இறுதி மாலைகளில் கூட்டம் அதிகம்.",
    ],
  },
  {
    q: ["Can it be delivered the same day?", "அன்றே டெலிவரி கிடைக்குமா?"],
    a: [
      "Same-day delivery is available. Call the showroom to check for your area and the piece you choose.",
      "அன்றே டெலிவரி கிடைக்கும். உங்கள் பகுதிக்கும், நீங்கள் தேர்ந்தெடுக்கும் பொருளுக்கும் ஷோரூமை அழைத்து உறுதி செய்யுங்கள்.",
    ],
  },
  {
    q: ["Do they assemble it at home?", "வீட்டில் பொருத்தித் தருவார்களா?"],
    a: [
      "Yes. Assembly is offered for pieces like cots, beros and sofa beds.",
      "ஆம். கட்டில், பீரோ, சோஃபா கம் பெட் போன்றவற்றுக்குப் பொருத்தும் சேவை உண்டு.",
    ],
  },
  {
    q: ["Can I take it home myself?", "நானே எடுத்துச் செல்லலாமா?"],
    a: [
      "Yes. You can collect from the showroom, and it can be brought out to your vehicle.",
      "ஆம். ஷோரூமிலிருந்து நீங்களே எடுத்துச் செல்லலாம்; உங்கள் வாகனத்திற்கே கொண்டு வந்து தருவார்கள்.",
    ],
  },
  {
    q: ["How can I pay?", "எப்படிப் பணம் செலுத்தலாம்?"],
    a: [
      "Credit card, debit card, or tap-to-pay on your phone.",
      "கிரெடிட் கார்டு, டெபிட் கார்டு, அல்லது போனில் டேப் செய்து செலுத்தலாம்.",
    ],
  },
  {
    q: ["Where can I see prices?", "விலைகளை எங்கே பார்க்கலாம்?"],
    a: [
      "Prices are on the showroom floor. Call {phone} to ask about a piece before you come.",
      "விலைகள் ஷோரூமில் உள்ளன. வருவதற்கு முன் {phone} என்ற எண்ணில் அழைத்துக் கேளுங்கள்.",
    ],
  },
  {
    q: ["Is this the shop's official website?", "இது கடையின் அதிகாரப்பூர்வ இணையதளமா?"],
    a: [
      "No. It's a concept design by Cogniheim. The details come from the shop's public Google listing.",
      "இல்லை. இது Cogniheim உருவாக்கிய மாதிரி வடிவமைப்பு. விவரங்கள் கடையின் பொது கூகுள் பட்டியலிலிருந்து எடுக்கப்பட்டவை.",
    ],
  },
];

export const staticContent: SiteContent = { shop, categories, commonAsks, faqs };

export type { Category, Photo };
