"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { categories, type Category } from "@/lib/shop";
import Image from "next/image";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ProductDialog } from "@/components/ProductDialog";
import { RevealText } from "@/components/ui/RevealText";

function Shopfront({ c, i, onOpen }: { c: Category; i: number; onOpen: (c: Category) => void }) {
  return (
    <motion.li
      className="w-[min(82vw,22rem)] shrink-0 snap-start md:w-[21rem]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px -5% 0px 0px" }}
      transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="awning awning-sway"
        style={{ "--a1": c.awning[0], "--a2": c.awning[1], animationDelay: `${i * -0.7}s` } as React.CSSProperties}
        aria-hidden="true"
      />
      <motion.div
        layoutId={`card-${c.slug}`}
        className="mx-2 rounded-b-md border-x-[6px] border-b-[6px] border-teak bg-white/70 transition-transform duration-300 hover:-translate-y-1.5"
      >
        <SpotlightCard>
          <h3 className="display bg-ink px-4 py-3 text-[1.6rem] text-marigold">{c.name}</h3>
          <motion.div
            layoutId={`photo-${c.slug}`}
            className="relative aspect-square overflow-hidden bg-[#c9d6cf] [@media(min-width:768px)_and_(max-height:860px)]:aspect-[4/3]"
          >
            <Image
              src={c.photo.src}
              alt={c.photo.alt}
              fill
              sizes="(min-width: 768px) 21rem, 82vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            />
            <span className="absolute bottom-3 right-3 rounded-full bg-limewash/90 px-3 py-1 text-sm font-semibold text-board opacity-0 shadow transition-all duration-300 group-hover:opacity-100 group-focus-within:opacity-100 max-md:opacity-100">
              See more
            </span>
          </motion.div>
          {/* whole card opens the detail view */}
          <button
            type="button"
            onClick={() => onOpen(c)}
            aria-haspopup="dialog"
            className="absolute inset-0 z-10 cursor-pointer rounded-b-md"
          >
            <span className="sr-only">See more about {c.name}</span>
          </button>
        </SpotlightCard>
      </motion.div>
      <p className="mx-2 mt-4 max-w-[34ch] text-[1.05rem] leading-snug">{c.line}</p>
    </motion.li>
  );
}

function useWideScreen() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return wide;
}

export function Street() {
  const reduce = useReducedMotion();
  const wide = useWideScreen();
  const [open, setOpen] = useState<Category | null>(null);
  const dialog = (
    <AnimatePresence>{open && <ProductDialog key={open.slug} c={open} onClose={() => setOpen(null)} />}</AnimatePresence>
  );
  const pinned = wide && !reduce;

  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);
  const dist = useMotionValue(0);

  useEffect(() => {
    if (!pinned) return;
    const measure = () => {
      if (!track.current) return;
      const d = Math.max(0, track.current.scrollWidth - window.innerWidth + 48);
      dist.set(d);
      setDistance(d);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pinned, dist]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * dist.get());
  const laneX = useTransform(() => -scrollYProgress.get() * dist.get() * 0.6);

  const heading = (
    <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
      <div>
        <h2 id="street-title" className="display text-[clamp(2.4rem,6vw,4.5rem)] text-board">
          <RevealText text="Walk down the street" />
        </h2>
        <p className="mt-3 max-w-[52ch] text-lg leading-relaxed [@media(min-width:768px)_and_(max-height:820px)]:hidden">
          Five kinds of furniture fill the showroom, in Ghana teak and coloured wood finishes. Come in to see sizes, finishes and
          prices on the floor.
        </p>
      </div>
      {!pinned && <p className="text-sm text-teak md:hidden">Swipe to see all five</p>}
    </div>
  );

  if (!pinned) {
    return (
      <section id="street" aria-labelledby="street-title" className="py-20">
        {heading}
        <ul className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 sm:px-8">
          {categories.map((c, i) => (
            <Shopfront key={c.slug} c={c} i={i} onOpen={setOpen} />
          ))}
        </ul>
        <div className="mx-5 h-2 rounded-full bg-ink/90 sm:mx-8" aria-hidden="true" />
        {dialog}
      </section>
    );
  }

  return (
    <section
      ref={section}
      id="street"
      aria-labelledby="street-title"
      style={{ height: `calc(100vh + ${distance}px)` }}
      className="relative"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pb-8 pt-20">
        {heading}
        <motion.ul ref={track} style={{ x }} className="mt-10 flex gap-10 pl-[max(2rem,calc((100vw-72rem)/2+2rem))] pr-12">
          {categories.map((c, i) => (
            <Shopfront key={c.slug} c={c} i={i} onOpen={setOpen} />
          ))}
        </motion.ul>
        {/* the road: lane markings drift past as you walk */}
        <div className="relative mt-8 h-6 bg-ink" aria-hidden="true">
          <motion.div style={{ x: laneX }} className="lane absolute inset-y-[10px] left-0 w-[400vw]" />
        </div>
      </div>
      {dialog}
    </section>
  );
}
