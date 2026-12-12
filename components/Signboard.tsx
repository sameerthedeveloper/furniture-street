"use client";

import { motion, useReducedMotion } from "motion/react";
import { shop } from "@/lib/shop";
import Image from "next/image";
import { photos } from "@/lib/shop";

const bolts = ["left-3 top-3", "right-3 top-3", "left-3 bottom-3", "right-3 bottom-3"];

export function Signboard() {
  const reduce = useReducedMotion();

  // One orchestrated moment: the sign gets painted in, word by word, then the cot is set down.
  const paint = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { clipPath: "inset(0 100% 0 0)" },
          animate: { clipPath: "inset(0 0% 0 0)" },
          transition: { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] as const },
        };

  return (
    <div className="relative overflow-hidden rounded-[10px] bg-board px-6 pb-8 pt-10 shadow-[0_2px_0_#092a20,0_18px_40px_-20px_rgba(14,59,46,0.6)] sm:px-10 sm:pb-10 md:px-14 md:pt-14">
      {bolts.map((b) => (
        <span
          key={b}
          aria-hidden="true"
          className={`absolute ${b} size-2.5 rounded-full bg-[radial-gradient(circle_at_35%_35%,#d8dcd6,#6f7a74)]`}
        />
      ))}
      <div className="grid items-end gap-6 md:grid-cols-[1.25fr_1fr]">
        <h1 className="text-marigold">
          <span className="sr-only">Furniture Street, Manali, Chennai</span>
          <motion.span aria-hidden="true" className="sign-type block text-[clamp(4rem,15vw,11.5rem)]" {...paint(0.15)}>
            Furniture
          </motion.span>
          <motion.span aria-hidden="true" className="sign-type block text-[clamp(4rem,15vw,11.5rem)]" {...paint(0.75)}>
            Street
          </motion.span>
        </h1>
        <motion.div
          className="relative"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[4/3] w-full max-w-[30rem] overflow-hidden rounded-md border-4 border-marigold md:ml-auto">
            <Image
              src={photos.bed.src}
              alt={photos.bed.alt}
              fill
              priority
              sizes="(min-width: 768px) 30rem, 92vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
      <motion.div
        className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t-2 border-marigold/40 pt-4 text-limewash"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.3 }}
      >
        <p lang="ta" className="font-[family-name:var(--font-tamil)] text-lg text-marigold sm:text-xl">
          {shop.tamilName}
        </p>
        <p className="text-base sm:text-lg">Parthasarathy Street, Manali, Chennai</p>
      </motion.div>
    </div>
  );
}
