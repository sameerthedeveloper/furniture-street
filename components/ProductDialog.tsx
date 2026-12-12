"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { shop, type Category } from "@/lib/shop";

// Expanding detail view for a shopfront (idea after 21st.dev expandable cards).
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
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <motion.div
        className="absolute inset-0 bg-board-deep/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`dlg-${c.slug}`}
        layoutId={`card-${c.slug}`}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className="relative grid max-h-[92vh] w-full max-w-4xl overflow-auto rounded-xl bg-limewash shadow-2xl md:grid-cols-[1.2fr_1fr]"
      >
        <motion.div layoutId={`photo-${c.slug}`} className="relative aspect-[4/3] bg-[#c9d6cf] md:aspect-auto md:min-h-[28rem]">
          <Image src={c.photo.src} alt={c.photo.alt} fill sizes="(min-width: 768px) 34rem, 92vw" className="object-cover" />
        </motion.div>
        <motion.div
          className="flex flex-col gap-5 p-6 sm:p-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
        >
          <div
            className="awning -mx-6 -mt-6 sm:-mx-8 sm:-mt-8"
            style={{ "--a1": c.awning[0], "--a2": c.awning[1] } as React.CSSProperties}
            aria-hidden="true"
          />
          <h3 id={`dlg-${c.slug}`} className="display text-4xl text-board">
            {c.name}
          </h3>
          <p className="text-lg leading-relaxed">{c.line}</p>
          <p className="leading-relaxed text-ink/75">
            Sizes, finishes and prices are on the showroom floor. Call ahead to ask what&apos;s in stock today.
          </p>
          <div className="mt-auto flex flex-wrap gap-3">
            <a href={shop.phoneHref} className="shine rounded-full bg-marigold px-5 py-3 font-semibold text-ink">
              Ask about {c.name.toLowerCase()}
            </a>
            <a
              href={shop.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-board px-5 py-[10px] font-semibold text-board hover:bg-board/5"
            >
              Get directions
            </a>
          </div>
          <p className="text-xs text-ink/55">Stock photo by {c.photo.credit} on Unsplash, not the shop&apos;s own product.</p>
        </motion.div>
        <button
          ref={close}
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-ink/80 text-limewash hover:bg-ink"
        >
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </motion.div>
    </div>
  );
}
