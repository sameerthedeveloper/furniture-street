"use client";

import { createContext, useCallback, useContext } from "react";

// English only for now. Tamil copy stays beside each string so it can come back
// with a switch if the shop asks for it.
export type Lang = "en" | "ta";

const Ctx = createContext<{ lang: Lang }>({ lang: "en" });

export function LangProvider({ children }: { children: React.ReactNode }) {
  return <Ctx.Provider value={{ lang: "en" }}>{children}</Ctx.Provider>;
}

export function useLang() {
  const { lang } = useContext(Ctx);
  const t = useCallback((en: string, ta: string) => (lang === "ta" ? ta : en), [lang]);
  return { lang, t };
}
