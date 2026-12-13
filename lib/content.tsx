"use client";

import { createContext, useContext } from "react";
import type { SiteContent } from "@/lib/cms/types";
import { staticContent } from "@/lib/shop";

const Ctx = createContext<SiteContent>(staticContent);

/** Hands the content the server read from the CMS to every section of the site. */
export function ContentProvider({ value, children }: { value: SiteContent; children: React.ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useContent() {
  return useContext(Ctx);
}
