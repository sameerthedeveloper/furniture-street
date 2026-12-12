"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { shop } from "@/lib/shop";

const links = [
  { id: "street", label: "Furniture" },
  { id: "delivery", label: "Delivery" },
  { id: "visit", label: "Visit" },
];

// Header that tucks into a floating pill once you scroll, with a sliding light under the
// section you're in (idea after 21st.dev "Limelight Nav") and a scroll progress bar.
export function SiteHeader() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [floating, setFloating] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => setFloating(y > 60));

  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < 300 && setActive(null);
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-30 flex justify-center px-3 pt-3">
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 h-1 origin-left bg-marigold"
        aria-hidden="true"
      />
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className={`flex w-full items-center justify-between gap-4 rounded-full transition-[background-color,box-shadow,padding] duration-300 ${
          floating
            ? "max-w-3xl bg-limewash/80 py-2 pl-5 pr-2 shadow-[0_10px_30px_-12px_rgba(42,26,16,0.35)] ring-1 ring-ink/10 backdrop-blur-md"
            : "max-w-6xl bg-transparent px-2 py-3 sm:px-5"
        }`}
      >
        <a href="#top" className="display text-xl text-board">
          Furniture Street
        </a>
        <nav aria-label="Main" className="flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? "location" : undefined}
              className={`relative isolate px-3 py-1.5 font-medium transition-colors hover:text-teak ${
                l.id === "visit" ? "" : "hidden sm:inline-block"
              }`}
            >
              {active === l.id && (
                <motion.span
                  layoutId="limelight"
                  className="absolute inset-0 -z-10 rounded-full bg-marigold/30"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                >
                  <span className="absolute -top-2 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-marigold shadow-[0_0_14px_4px_rgba(244,180,0,0.6)]" />
                </motion.span>
              )}
              {l.label}
            </a>
          ))}
          <a
            href={shop.phoneHref}
            className="shine ml-2 hidden rounded-full bg-board px-4 py-2 font-semibold text-limewash hover:bg-board-deep md:inline-flex"
          >
            Call the showroom
          </a>
        </nav>
      </motion.div>
    </header>
  );
}
