import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cmsEnabled, getProvider } from "@/lib/cms";
import type { AdminRow } from "@/lib/cms/types";

const COOKIE = "fs_admin";
const TTL_S = 60 * 60 * 12; // 12 hours

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("ADMIN_SESSION_SECRET must be set (32+ random characters).");
  return s;
}

const b64 = (s: string) => Buffer.from(s).toString("base64url");
const sign = (body: string) => createHmac("sha256", secret()).update(body).digest("base64url");

export function sessionConfigured() {
  const s = process.env.ADMIN_SESSION_SECRET;
  return Boolean(s && s.length >= 32);
}

export async function startSession(admin: Pick<AdminRow, "id" | "email">) {
  const body = b64(JSON.stringify({ sub: admin.id, email: admin.email, exp: Math.floor(Date.now() / 1000) + TTL_S }));
  (await cookies()).set(COOKIE, body + "." + sign(body), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: TTL_S,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

async function readSession(): Promise<{ sub: string; email: string } | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw || !sessionConfigured()) return null;
  const [body, mac] = raw.split(".");
  if (!body || !mac) return null;
  const want = Buffer.from(sign(body));
  const got = Buffer.from(mac);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString());
    if (typeof data.exp !== "number" || data.exp < Date.now() / 1000) return null;
    return { sub: String(data.sub), email: String(data.email) };
  } catch {
    return null;
  }
}

/** Signed-in admin, re-checked against the database so removing an admin ends their access at once. */
export async function currentAdmin(): Promise<AdminRow | null> {
  const s = await readSession();
  if (!s) return null;
  const p = getProvider();
  if (p.readOnly) return null;
  const row = (await p.findBy("admins", "id", s.sub)) as AdminRow | null;
  return row && row.email === s.email ? row : null;
}

/** For pages and server actions: sends anyone not signed in to the login page. */
export async function requireAdmin(): Promise<AdminRow> {
  if (!cmsEnabled()) notFound();
  const a = await currentAdmin();
  if (!a) redirect("/admin/login");
  return a;
}
