"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { useContent } from "@/lib/content";
import type { Category } from "@/lib/cms/types";
import { useLang } from "@/lib/i18n";

// Closer look: the tile's photo opens out into a sheet.
export function ProductDialog({ c, onClose }: { c: Category; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  const { lang, t } = useLang();
  const { shop, commonAsks } = useContent();
  const ta = lang === "ta";
  const asks = [ta ? c.ta.ask : c.ask, ...commonAsks.map((a) => (ta ? a.ta : a.en))];

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = overflow;
      document.documentElement.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-3 sm:p-6">
      <motion.div
        className="absolute inset-0 bg-night/50 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`dlg-${c.slug}`}
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="no-scrollbar relative max-h-[92vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-[28px] bg-paper shadow-[0_40px_120px_-40px_rgba(0,0,0,0.5)]"
      >
        <motion.div layoutId={`photo-${c.slug}`} className="relative m-3 aspect-[16/10] overflow-hidden rounded-[20px] bg-mist">
          <Image src={c.photo.src} alt={c.photo.alt} fill sizes="(min-width: 900px) 54rem, 94vw" className="object-cover" />
        </motion.div>
        <div className="px-7 pb-9 pt-5 sm:px-10">
          <h3 id={`dlg-${c.slug}`} className="headline text-[clamp(2rem,5vw,3rem)]">
            {ta ? c.ta.name : c.name}
          </h3>
          <p className="mt-3 max-w-[50ch] text-[1.1875rem] leading-snug text-soft">{ta ? c.ta.line : c.line}</p>
          <div className="mt-8 rounded-[20px] bg-mist p-6">
            <p className="text-[0.9375rem] font-semibold">{t("Ask the showroom about", "ஷோரூமில் கேட்க வேண்டியவை")}</p>
            <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {asks.map((a, i) => (
                <motion.li
                  key={a}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-2.5 text-[1rem] leading-snug text-soft"
                >
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                  {a}
                </motion.li>
              ))}
            </ul>
          </div>
          <p className="mt-6 max-w-[50ch] leading-relaxed text-soft">
            {t(
              "Sizes, finishes and prices are on the showroom floor. Call ahead to ask what's in stock today.",
              "அளவுகள், ஃபினிஷ், விலைகள் ஷோரூமில் உள்ளன. இன்று என்ன இருப்பில் உள்ளது என்று முன்பே அழைத்துக் கேளுங்கள்.",
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={shop.phoneHref} className="btn btn-dark">
              {t("Call", "அழைக்க")} {shop.phoneDisplay}
            </a>
            <a href={shop.directionsUrl} target="_blank" rel="noopener noreferrer" className="chev">
              {t("Get directions", "வழி காட்டு")}
            </a>
          </div>
          {c.photo.credit && (
            <p className="mt-8 text-xs text-mute">
              {t(
                `Stock photo by ${c.photo.credit}, not the shop's own product.`,
                `${c.photo.credit} எடுத்த மாதிரிப் படம். கடையின் சொந்தப் பொருள் அல்ல.`,
              )}
            </p>
          )}
        </div>
        <button
          ref={close}
          onClick={onClose}
          aria-label={t("Close", "மூடு")}
          className="absolute right-6 top-6 grid size-9 place-items-center rounded-full bg-night/60 text-paper backdrop-blur transition-colors hover:bg-night/80"
        >
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </motion.div>
    </div>
  );
}
