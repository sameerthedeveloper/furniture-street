// Shapes shared by the public site, the admin panel and every storage provider.
// Rows mirror the database columns (snake_case); the site uses the camelCase view.

export type Photo = { src: string; alt: string; credit: string; page: string };

export type Category = {
  id?: string;
  slug: string;
  name: string;
  line: string;
  /** One thing specific to this piece worth asking the showroom about. */
  ask: string;
  ta: { name: string; line: string; ask: string };
  photo: Photo;
};

export type ShopInfo = {
  name: string;
  tamilName: string;
  phoneDisplay: string;
  phoneHref: string;
  addressLines: string[];
  addressLinesTa: string[];
  hours: {
    open: { h: number; m: number };
    close: { h: number; m: number };
    label: string;
    labelTa: string;
  };
  rating: { score: string; count: string; value: number; reviews: number };
  lat: number;
  lng: number;
  mapsUrl: string;
  directionsUrl: string;
  mapEmbed: string;
};

export type Faq = { q: [string, string]; a: [string, string] };

export type SiteContent = {
  shop: ShopInfo;
  categories: Category[];
  commonAsks: { en: string; ta: string }[];
  faqs: Faq[];
};

// ---- database rows ----

export type SettingsRow = {
  id: number;
  name: string;
  name_ta: string | null;
  phone_display: string;
  phone_e164: string;
  address_lines: string[];
  address_lines_ta: string[] | null;
  open_time: string; // "HH:MM"
  close_time: string; // "HH:MM"
  hours_label: string;
  hours_label_ta: string | null;
  rating_score: number | null;
  rating_count: number | null;
  rating_count_label: string | null;
  lat: number | null;
  lng: number | null;
  maps_url: string | null;
  directions_url: string | null;
  map_embed_url: string | null;
  updated_at?: string;
};

export type ProductRow = {
  id: string;
  slug: string;
  name: string;
  line: string;
  ask: string;
  name_ta: string | null;
  line_ta: string | null;
  ask_ta: string | null;
  image_url: string;
  image_alt: string;
  image_credit: string | null;
  image_credit_url: string | null;
  sort: number;
  visible: boolean;
  created_at?: string;
  updated_at?: string;
};

export type FaqRow = {
  id: string;
  question: string;
  answer: string;
  question_ta: string | null;
  answer_ta: string | null;
  sort: number;
  visible: boolean;
  created_at?: string;
  updated_at?: string;
};

export type AskRow = {
  id: string;
  label: string;
  label_ta: string | null;
  sort: number;
};

export type AdminRow = {
  id: string;
  email: string;
  password_hash: string;
  failed_attempts: number;
  locked_until: string | null;
  last_login_at: string | null;
  created_at?: string;
};

export type TableName = "shop_settings" | "products" | "faqs" | "common_asks" | "admins";

export type RowOf<T extends TableName> = T extends "shop_settings"
  ? SettingsRow
  : T extends "products"
    ? ProductRow
    : T extends "faqs"
      ? FaqRow
      : T extends "common_asks"
        ? AskRow
        : AdminRow;

/** Columns each table may be written with. Used to whitelist SQL identifiers. */
export const COLUMNS: { [K in TableName]: (keyof RowOf<K> & string)[] } = {
  shop_settings: [
    "id", "name", "name_ta", "phone_display", "phone_e164", "address_lines", "address_lines_ta",
    "open_time", "close_time", "hours_label", "hours_label_ta", "rating_score", "rating_count",
    "rating_count_label", "lat", "lng", "maps_url", "directions_url", "map_embed_url", "updated_at",
  ],
  products: [
    "id", "slug", "name", "line", "ask", "name_ta", "line_ta", "ask_ta", "image_url", "image_alt",
    "image_credit", "image_credit_url", "sort", "visible", "created_at", "updated_at",
  ],
  faqs: ["id", "question", "answer", "question_ta", "answer_ta", "sort", "visible", "created_at", "updated_at"],
  common_asks: ["id", "label", "label_ta", "sort"],
  admins: ["id", "email", "password_hash", "failed_attempts", "locked_until", "last_login_at", "created_at"],
};

export type ProviderKind = "supabase" | "postgres" | "static";

/**
 * The only things a storage backend has to do. Everything else (mapping rows to the
 * site, validation, auth) sits above this, so moving from Supabase to AWS is a matter of
 * pointing env vars at a different provider.
 */
export interface CmsProvider {
  kind: ProviderKind;
  readOnly: boolean;
  list<T extends TableName>(table: T, orderBy?: string): Promise<RowOf<T>[]>;
  findBy<T extends TableName>(table: T, column: string, value: string | number): Promise<RowOf<T> | null>;
  /** Insert, or replace an existing row with the same id. Pass whole rows. */
  upsert<T extends TableName>(table: T, row: Partial<RowOf<T>>): Promise<RowOf<T>>;
  /** Change some columns of an existing row. */
  update<T extends TableName>(table: T, id: string | number, patch: Partial<RowOf<T>>): Promise<void>;
  remove(table: TableName, id: string): Promise<void>;
  /** Store an image and return its public https URL. */
  uploadMedia(key: string, bytes: Uint8Array, contentType: string): Promise<string>;
  /** Host that serves uploaded media, so an import can tell foreign images from its own. */
  mediaHost(): string | null;
}
