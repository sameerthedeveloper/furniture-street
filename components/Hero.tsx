"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useContent } from "@/lib/content";
import { OpenNow } from "@/components/OpenNow";
import { useLang } from "@/lib/i18n";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  const { t } = useLang();
  const { shop, categories } = useContent();
  const heroPhoto = categories[0]?.photo;
  const frame = useRef<HTMLDivElement>(null);
  // The photo opens out to full width as it reaches the top, the way a product shot settles in.
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "start 0.15"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [36, 20]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "0%"]);

  return (
    <section aria-labelledby="hero-title" className="overflow-hidden pt-32 sm:pt-40">
      <div className="mx-auto max-w-[64rem] px-5 text-center">
        <motion.p className="eyebrow" {...rise(0.05)}>
          {t("Manali, Chennai", "மணலி, சென்னை")}
        </motion.p>
        <motion.h1 id="hero-title" className="headline mt-4 text-[clamp(3.2rem,10vw,7.5rem)]" {...rise(0.15)}>
          {t("Furniture Street.", "ஃபர்னிச்சர் ஸ்ட்ரீட்.")}
        </motion.h1>
        <motion.p
          className="mx-auto mt-5 max-w-[30ch] text-[clamp(1.3rem,2.6vw,1.75rem)] leading-snug text-soft"
          {...rise(0.3)}
        >
          {t(
            "Beds, sofas, beros and dressing tables, in Ghana teak and coloured wood.",
            "கானா தேக்கு மற்றும் வண்ண மரத்தில் கட்டில்கள், சோஃபாக்கள், பீரோக்கள், டிரெஸ்ஸிங் டேபிள்கள்.",
          )}
        </motion.p>
        <motion.div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4" {...rise(0.45)}>
          <a href={shop.phoneHref} className="btn btn-dark">
            {t("Call the showroom", "ஷோரூமை அழைக்க")}
          </a>
          <a href={shop.directionsUrl} target="_blank" rel="noopener noreferrer" className="chev text-ink">
            {t("Get directions", "வழி காட்டு")}
          </a>
        </motion.div>
        <motion.div className="mt-6 flex justify-center" {...rise(0.55)}>
          <OpenNow />
        </motion.div>
      </div>

      <motion.div
        ref={frame}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="mx-auto mt-16 max-w-[80rem] px-3 sm:mt-20 sm:px-5"
      >
        <motion.div
          style={{ scale, borderRadius: radius }}
          className="relative aspect-[4/3] overflow-hidden bg-mist sm:aspect-[16/9]"
        >
          <motion.div style={{ y: imgY }} className="absolute inset-[-6%_0]">
            {heroPhoto && (
              <Image
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                fill
                priority
                sizes="(min-width: 1280px) 78rem, 96vw"
                className="object-cover"
              />
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
