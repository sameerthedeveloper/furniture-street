import type { AskRow, Category, Faq, FaqRow, ProductRow, SettingsRow, ShopInfo, SiteContent } from "./types";
import { staticContent } from "@/lib/shop";

const hm = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return { h: h || 0, m: m || 0 };
};
const pad = (n: number) => String(n).padStart(2, "0");
export const toHHMM = ({ h, m }: { h: number; m: number }) => `${pad(h)}:${pad(m)}`;

export function settingsToShop(r: SettingsRow): ShopInfo {
  const fallback = staticContent.shop;
  const score = r.rating_score ?? fallback.rating.value;
  const reviews = r.rating_count ?? fallback.rating.reviews;
  return {
    name: r.name,
    tamilName: r.name_ta ?? r.name,
    phoneDisplay: r.phone_display,
    phoneHref: `tel:${r.phone_e164}`,
    addressLines: r.address_lines,
    addressLinesTa: r.address_lines_ta?.length ? r.address_lines_ta : r.address_lines,
    hours: {
      open: hm(r.open_time),
      close: hm(r.close_time),
      label: r.hours_label,
      labelTa: r.hours_label_ta ?? r.hours_label,
    },
    rating: {
      score: score.toFixed(1),
      count: r.rating_count_label ?? reviews.toLocaleString("en-IN"),
      value: score,
      reviews,
    },
    lat: r.lat ?? fallback.lat,
    lng: r.lng ?? fallback.lng,
    mapsUrl: r.maps_url ?? fallback.mapsUrl,
    directionsUrl: r.directions_url ?? fallback.directionsUrl,
    mapEmbed: r.map_embed_url ?? fallback.mapEmbed,
  };
}

export function shopToSettings(s: ShopInfo): SettingsRow {
  return {
    id: 1,
    name: s.name,
    name_ta: s.tamilName,
    phone_display: s.phoneDisplay,
    phone_e164: s.phoneHref.replace(/^tel:/, ""),
    address_lines: s.addressLines,
    address_lines_ta: s.addressLinesTa,
    open_time: toHHMM(s.hours.open),
    close_time: toHHMM(s.hours.close),
    hours_label: s.hours.label,
    hours_label_ta: s.hours.labelTa,
    rating_score: s.rating.value,
    rating_count: s.rating.reviews,
    rating_count_label: s.rating.count,
    lat: s.lat,
    lng: s.lng,
    maps_url: s.mapsUrl,
    directions_url: s.directionsUrl,
    map_embed_url: s.mapEmbed,
  };
}

export function productToCategory(r: ProductRow): Category {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    line: r.line,
    ask: r.ask,
    ta: { name: r.name_ta ?? r.name, line: r.line_ta ?? r.line, ask: r.ask_ta ?? r.ask },
    photo: { src: r.image_url, alt: r.image_alt, credit: r.image_credit ?? "", page: r.image_credit_url ?? "" },
  };
}

export function faqRowToFaq(r: FaqRow): Faq {
  return { q: [r.question, r.question_ta ?? r.question], a: [r.answer, r.answer_ta ?? r.answer] };
}

export function askRowToAsk(r: AskRow) {
  return { en: r.label, ta: r.label_ta ?? r.label };
}

export function rowsToContent(
  settings: SettingsRow | null,
  products: ProductRow[],
  faqs: FaqRow[],
  asks: AskRow[],
): SiteContent {
  const visible = products.filter((p) => p.visible);
  return {
    shop: settings ? settingsToShop(settings) : staticContent.shop,
    // An empty table would leave the collection bare, so keep the starter content until something is added.
    categories: visible.length ? visible.map(productToCategory) : staticContent.categories,
    faqs: faqs.length ? faqs.filter((f) => f.visible).map(faqRowToFaq) : staticContent.faqs,
    commonAsks: asks.length ? asks.map(askRowToAsk) : staticContent.commonAsks,
  };
}
