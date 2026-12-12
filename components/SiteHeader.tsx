"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { shop } from "@/lib/shop";

const links = [
  { id: "collection", label: "Collection" },
  { id: "service", label: "Service" },
  { id: "visit", label: "Visit" },
];

// Thin translucent bar. Turns solid with a hairline once the page moves; a 1px progress line tracks the read.
export function SiteHeader() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.3 });
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-500 ${
        scrolled ? "bg-paper/72 shadow-[0_1px_0_rgba(0,0,0,0.08)] backdrop-blur-xl backdrop-saturate-150" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-12 max-w-[64rem] items-center justify-between px-5">
        <a href="#top" className="text-[1.0625rem] font-semibold tracking-tight">
          Furniture Street
        </a>
        <nav aria-label="Main" className="flex items-center gap-1 text-[0.8125rem]">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? "location" : undefined}
              className={`rounded-full px-3 py-1.5 transition-colors duration-300 ${
                active === l.id ? "text-ink" : "text-soft hover:text-ink"
              } ${l.id === "visit" ? "" : "hidden sm:inline-block"}`}
            >
              {l.label}
            </a>
          ))}
          <a href={shop.phoneHref} className="btn btn-dark ml-2 !px-3.5 !py-1 !text-[0.8125rem]">
            Call
          </a>
        </nav>
      </div>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className={`h-px origin-left bg-ink transition-opacity duration-500 ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
    </header>
  );
}
