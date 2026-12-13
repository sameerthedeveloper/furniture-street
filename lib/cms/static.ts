import type { CmsProvider } from "./types";

const readOnly = () => {
  throw new Error("No CMS database is connected. Set the Supabase or AWS env vars first.");
};

/** Used when no database is configured: the site shows its starter content and the admin can't save. */
export const staticProvider: CmsProvider = {
  kind: "static",
  readOnly: true,
  list: async () => [],
  findBy: async () => null,
  upsert: readOnly,
  update: readOnly,
  remove: readOnly,
  uploadMedia: readOnly,
  mediaHost: () => null,
};
