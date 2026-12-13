"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cmsEnabled, getProvider } from "@/lib/cms";
import type { AdminRow, AskRow, FaqRow, ProductRow, SettingsRow } from "@/lib/cms/types";
import { hashPassword, PASSWORD_MIN, verifyPassword } from "./password";
import { endSession, requireAdmin, sessionConfigured, startSession } from "./session";
import { FormError, email, hhmm, httpsUrl, int, lines, num, orNull, slugify, sniffImage, text } from "./validate";
import { importBundle, parseBundle } from "./transfer";

export type FormState = { ok?: string; error?: string } | null;

const now = () => new Date().toISOString();

async function guard<T>(fn: () => Promise<T>): Promise<T | FormState> {
  if (!cmsEnabled()) return { error: "The CMS is switched off." };
  try {
    return await fn();
  } catch (e) {
    if (e instanceof FormError) return { error: e.message };
    // redirect() throws a special error that must keep travelling.
    if (e && typeof e === "object" && "digest" in e && String((e as { digest: unknown }).digest).startsWith("NEXT_")) throw e;
    console.error(e);
    return { error: "That didn't save. Check the details and try again." };
  }
}

function refreshSite() {
  revalidatePath("/", "layout");
}

// ---------- sign-in ----------

const MAX_TRIES = 5;
const LOCK_MIN = 15;

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  if (!cmsEnabled()) return { error: "The CMS is switched off." };
  const p = getProvider();
  if (p.readOnly) return { error: "No database is connected yet, so there are no admins to sign in." };
  if (!sessionConfigured()) return { error: "ADMIN_SESSION_SECRET isn't set on the server." };

  const mail = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  const wrong: FormState = { error: "Email or password is wrong." };
  if (!mail || !password || password.length > 512) return wrong;

  const admin = (await p.findBy("admins", "email", mail)) as AdminRow | null;
  if (!admin) {
    // Spend about the same time as a real check so an unknown email isn't obvious.
    await verifyPassword(password, "scrypt$16384$8$1$AAAAAAAAAAAAAAAAAAAAAA==$AAAA");
    return wrong;
  }
  if (admin.locked_until && new Date(admin.locked_until) > new Date()) {
    return { error: `Too many wrong tries. Try again after ${LOCK_MIN} minutes.` };
  }
  if (!(await verifyPassword(password, admin.password_hash))) {
    const tries = admin.failed_attempts + 1;
    await p.update("admins", admin.id, {
      failed_attempts: tries >= MAX_TRIES ? 0 : tries,
      locked_until: tries >= MAX_TRIES ? new Date(Date.now() + LOCK_MIN * 60_000).toISOString() : null,
    });
    return wrong;
  }
  await p.update("admins", admin.id, { failed_attempts: 0, locked_until: null, last_login_at: now() });
  await startSession(admin);
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

// ---------- shop details ----------

export async function saveSettings(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  return guard(async () => {
    const phone = text(fd, "phone_e164", { required: true, label: "Phone for calling" }).replace(/[\s-]/g, "");
    if (!/^\+?[0-9]{6,15}$/.test(phone)) throw new FormError("Phone for calling must be digits, like +914425942591.");
    const score = num(fd, "rating_score", "Rating");
    if (score !== null && (score < 0 || score > 5)) throw new FormError("Rating must be between 0 and 5.");
    const row: SettingsRow = {
      id: 1,
      name: text(fd, "name", { required: true, max: 120, label: "Shop name" }),
      name_ta: orNull(text(fd, "name_ta", { max: 120 })),
      phone_display: text(fd, "phone_display", { required: true, max: 40, label: "Phone as shown" }),
      phone_e164: phone,
      address_lines: lines(fd, "address_lines"),
      address_lines_ta: lines(fd, "address_lines_ta"),
      open_time: hhmm(fd, "open_time", "Opens at"),
      close_time: hhmm(fd, "close_time", "Closes at"),
      hours_label: text(fd, "hours_label", { required: true, max: 120, label: "Hours, in words" }),
      hours_label_ta: orNull(text(fd, "hours_label_ta", { max: 200 })),
      rating_score: score,
      rating_count: num(fd, "rating_count", "Review count"),
      rating_count_label: orNull(text(fd, "rating_count_label", { max: 40 })),
      lat: num(fd, "lat", "Latitude"),
      lng: num(fd, "lng", "Longitude"),
      maps_url: orNull(httpsUrl(text(fd, "maps_url", { max: 600 }), "Google listing link")),
      directions_url: orNull(httpsUrl(text(fd, "directions_url", { max: 600 }), "Directions link")),
      map_embed_url: orNull(httpsUrl(text(fd, "map_embed_url", { max: 600 }), "Map embed link")),
      updated_at: now(),
    };
    if (!row.address_lines.length) throw new FormError("Add at least one address line.");
    if (row.open_time >= row.close_time) throw new FormError("Closing time must be after opening time.");
    await getProvider().upsert("shop_settings", row);
    refreshSite();
    return { ok: "Shop details saved. The site shows them now." };
  });
}

export async function saveAsks(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  return guard(async () => {
    const p = getProvider();
    const wanted = lines(fd, "asks").slice(0, 10);
    const existing = (await p.list("common_asks", "sort")) as AskRow[];
    for (const a of existing) await p.remove("common_asks", a.id);
    let sort = 10;
    for (const label of wanted) {
      await p.upsert("common_asks", { id: randomUUID(), label: label.slice(0, 120), label_ta: null, sort });
      sort += 10;
    }
    refreshSite();
    return { ok: "Saved." };
  });
}

// ---------- products ----------

async function storeImage(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const { type, ext } = sniffImage(bytes);
  const p = getProvider();
  try {
    return await p.uploadMedia(`products/${randomUUID()}.${ext}`, bytes, type);
  } catch (e) {
    console.error(e);
    const why = p.kind === "postgres" && !process.env.S3_BUCKET ? " Photo storage (S3_BUCKET) isn't set up yet." : "";
    throw new FormError(`The photo couldn't be uploaded.${why} Try again, or paste a photo link instead.`);
  }
}

export async function saveProduct(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const result = await guard(async () => {
    const p = getProvider();
    const id = String(fd.get("id") ?? "") || randomUUID();
    const name = text(fd, "name", { required: true, max: 80, label: "Name" });
    const slug = slugify(text(fd, "slug", { max: 60 }) || name);
    if (!slug) throw new FormError("Give it a short web name, like sofa-sets.");
    const clash = (await p.findBy("products", "slug", slug)) as ProductRow | null;
    if (clash && clash.id !== id) throw new FormError(`Another piece already uses the web name "${slug}".`);

    let image = httpsUrl(text(fd, "image_url", { max: 600 }), "Photo link");
    const file = fd.get("image_file");
    if (file instanceof File && file.size > 0) image = await storeImage(file);
    if (!image) throw new FormError("Add a photo: upload one or paste a link.");

    const row: ProductRow = {
      id,
      slug,
      name,
      line: text(fd, "line", { max: 240 }),
      ask: text(fd, "ask", { max: 160 }),
      name_ta: orNull(text(fd, "name_ta", { max: 120 })),
      line_ta: orNull(text(fd, "line_ta", { max: 400 })),
      ask_ta: orNull(text(fd, "ask_ta", { max: 240 })),
      image_url: image,
      image_alt: text(fd, "image_alt", { required: true, max: 240, label: "Photo description" }),
      image_credit: orNull(text(fd, "image_credit", { max: 120 })),
      image_credit_url: orNull(httpsUrl(text(fd, "image_credit_url", { max: 600 }), "Credit link")),
      sort: int(fd, "sort", "Order"),
      visible: fd.get("visible") === "on",
      updated_at: now(),
    };
    await p.upsert("products", row);
    refreshSite();
    return null;
  });
  if (result) return result;
  redirect("/admin/products?saved=1");
}

export async function deleteProduct(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id") ?? "");
  if (id) await getProvider().remove("products", id);
  refreshSite();
  redirect("/admin/products");
}

export async function moveProduct(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id") ?? "");
  const dir = fd.get("dir") === "up" ? -1 : 1;
  const p = getProvider();
  const rows = (await p.list("products", "sort")) as ProductRow[];
  const i = rows.findIndex((r) => r.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= rows.length) return;
  [rows[i], rows[j]] = [rows[j], rows[i]];
  // Renumber in steps of 10 so a later insert can sit between two pieces.
  for (let k = 0; k < rows.length; k++) {
    const sort = (k + 1) * 10;
    if (rows[k].sort !== sort) await p.update("products", rows[k].id, { sort, updated_at: now() });
  }
  refreshSite();
  revalidatePath("/admin/products");
}

// ---------- FAQ ----------

export async function saveFaq(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  return guard(async () => {
    const id = String(fd.get("id") ?? "") || randomUUID();
    const row: FaqRow = {
      id,
      question: text(fd, "question", { required: true, max: 200, label: "Question" }),
      answer: text(fd, "answer", { required: true, max: 1200, label: "Answer" }),
      question_ta: orNull(text(fd, "question_ta", { max: 300 })),
      answer_ta: orNull(text(fd, "answer_ta", { max: 2000 })),
      sort: int(fd, "sort", "Order"),
      visible: fd.get("visible") === "on",
      updated_at: now(),
    };
    await getProvider().upsert("faqs", row);
    refreshSite();
    revalidatePath("/admin/faq");
    return { ok: "Saved." };
  });
}

export async function deleteFaq(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id") ?? "");
  if (id) await getProvider().remove("faqs", id);
  refreshSite();
  revalidatePath("/admin/faq");
}

// ---------- admins ----------

export async function addAdmin(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  return guard(async () => {
    const mail = email(fd);
    const pw = String(fd.get("password") ?? "");
    if (pw.length < PASSWORD_MIN) throw new FormError(`Password needs at least ${PASSWORD_MIN} characters.`);
    const p = getProvider();
    if (await p.findBy("admins", "email", mail)) throw new FormError("That email is already an admin.");
    await p.upsert("admins", { id: randomUUID(), email: mail, password_hash: await hashPassword(pw), failed_attempts: 0 });
    revalidatePath("/admin/admins");
    return { ok: `${mail} can now sign in.` };
  });
}

export async function removeAdmin(fd: FormData) {
  const me = await requireAdmin();
  const id = String(fd.get("id") ?? "");
  if (!id || id === me.id) return; // nobody removes their own access by accident
  await getProvider().remove("admins", id);
  revalidatePath("/admin/admins");
}

export async function changePassword(_: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  return guard(async () => {
    const current = String(fd.get("current") ?? "");
    const next = String(fd.get("next") ?? "");
    if (!(await verifyPassword(current, me.password_hash))) throw new FormError("Current password is wrong.");
    if (next.length < PASSWORD_MIN) throw new FormError(`New password needs at least ${PASSWORD_MIN} characters.`);
    await getProvider().update("admins", me.id, { password_hash: await hashPassword(next), failed_attempts: 0, locked_until: null });
    return { ok: "Password changed." };
  });
}

// ---------- move between backends ----------

export async function importData(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  return guard(async () => {
    const file = fd.get("bundle");
    if (!(file instanceof File) || file.size === 0) throw new FormError("Choose the export file first.");
    if (file.size > 2 * 1024 * 1024) throw new FormError("That file is too big to be an export.");
    const bundle = parseBundle(await file.text());
    const report = await importBundle(getProvider(), bundle, { copyImages: fd.get("copy_images") === "on" });
    refreshSite();
    return { ok: report };
  });
}
