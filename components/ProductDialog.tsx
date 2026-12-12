"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { shop, type Category } from "@/lib/shop";

// Closer look: the tile's photo opens out into a sheet.
export function ProductDialog({ c, onClose }: { c: Category; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = overflow;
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
        className="relative max-h-[92vh] w-full max-w-4xl overflow-auto rounded-[28px] bg-paper shadow-[0_40px_120px_-40px_rgba(0,0,0,0.5)]"
      >
        <motion.div layoutId={`photo-${c.slug}`} className="relative m-3 aspect-[16/10] overflow-hidden rounded-[20px] bg-mist">
          <Image src={c.photo.src} alt={c.photo.alt} fill sizes="(min-width: 900px) 54rem, 94vw" className="object-cover" />
        </motion.div>
        <div className="px-7 pb-9 pt-5 sm:px-10">
          <h3 id={`dlg-${c.slug}`} className="headline text-[clamp(2rem,5vw,3rem)]">
            {c.name}
          </h3>
          <p className="mt-3 max-w-[50ch] text-[1.1875rem] leading-snug text-soft">{c.line}</p>
          <p className="mt-3 max-w-[50ch] leading-relaxed text-soft">
            Sizes, finishes and prices are on the showroom floor. Call ahead to ask what&apos;s in stock today.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={shop.phoneHref} className="btn btn-dark">
              Call {shop.phoneDisplay}
            </a>
            <a href={shop.directionsUrl} target="_blank" rel="noopener noreferrer" className="chev">
              Get directions
            </a>
          </div>
          <p className="mt-8 text-xs text-mute">Stock photo by {c.photo.credit} on Unsplash, not the shop&apos;s own product.</p>
        </div>
        <button
          ref={close}
          onClick={onClose}
          aria-label="Close"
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
