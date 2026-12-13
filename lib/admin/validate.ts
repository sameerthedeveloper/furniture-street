// Small form helpers shared by the admin server actions.

export class FormError extends Error {}

export function text(fd: FormData, name: string, opts: { required?: boolean; max?: number; label?: string } = {}) {
  const v = String(fd.get(name) ?? "").trim();
  const label = opts.label ?? name;
  if (opts.required && !v) throw new FormError(`${label} is required.`);
  if (v.length > (opts.max ?? 2000)) throw new FormError(`${label} is too long.`);
  return v;
}

export const orNull = (v: string) => (v ? v : null);

export function int(fd: FormData, name: string, label = name) {
  const raw = String(fd.get(name) ?? "").trim();
  if (!raw) return 0;
  const n = Number(raw);
  if (!Number.isInteger(n) || Math.abs(n) > 1_000_000) throw new FormError(`${label} must be a whole number.`);
  return n;
}

export function num(fd: FormData, name: string, label = name) {
  const raw = String(fd.get(name) ?? "").trim();
  if (!raw) return null;
  const n = Number(raw);
  if (!Number.isFinite(n)) throw new FormError(`${label} must be a number.`);
  return n;
}

export function httpsUrl(v: string, label: string) {
  if (!v) return v;
  try {
    const u = new URL(v);
    if (u.protocol !== "https:") throw new Error();
    return u.toString();
  } catch {
    throw new FormError(`${label} must be a full https:// link.`);
  }
}

export function lines(fd: FormData, name: string) {
  return String(fd.get(name) ?? "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 20);
}

export function hhmm(fd: FormData, name: string, label: string) {
  const v = text(fd, name, { required: true, label });
  if (!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(v)) throw new FormError(`${label} must look like 20:30.`);
  return v;
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function email(fd: FormData, name = "email") {
  const v = text(fd, name, { required: true, max: 254, label: "Email" }).toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) throw new FormError("Enter a valid email.");
  return v;
}

const SIGNATURES: [string, (b: Uint8Array) => boolean][] = [
  ["image/jpeg", (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff],
  ["image/png", (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47],
  ["image/webp", (b) => String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP"],
  ["image/avif", (b) => String.fromCharCode(...b.slice(4, 12)).startsWith("ftypavi")],
];
const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };

export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

/** Checks the file's real bytes, not just its name, and returns its type and extension. */
export function sniffImage(bytes: Uint8Array) {
  if (bytes.byteLength > MAX_IMAGE_BYTES) throw new FormError("Image must be 4 MB or smaller.");
  const hit = SIGNATURES.find(([, test]) => test(bytes));
  if (!hit) throw new FormError("Image must be a JPEG, PNG, WebP or AVIF file.");
  return { type: hit[0], ext: EXT[hit[0]] };
}
