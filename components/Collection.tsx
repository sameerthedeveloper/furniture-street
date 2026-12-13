"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useContent } from "@/lib/content";
import type { Category } from "@/lib/cms/types";
import { ProductDialog } from "@/components/ProductDialog";
import { OpenNow } from "@/components/OpenNow";
import { RevealText } from "@/components/ui/RevealText";
import { useLang } from "@/lib/i18n";

type Tone = "light" | "dark";

function Tile({
  c,
  tone = "light",
  wide = false,
  onOpen,
}: {
  c: Category;
  tone?: Tone;
  wide?: boolean;
  onOpen: (c: Category) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // Photo drifts a little slower than the page: quiet depth, nothing showy.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const dark = tone === "dark";
  const { lang, t } = useLang();
  const { shop } = useContent();
  const name = lang === "ta" ? c.ta.name : c.name;
  const line = lang === "ta" ? c.ta.line : c.line;

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col overflow-hidden rounded-[28px] ${dark ? "bg-night text-paper" : "bg-mist text-ink"} ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      <div className="px-6 pt-12 text-center sm:px-10 sm:pt-14">
        <h3 className={`headline ${wide ? "text-[clamp(2.2rem,5vw,3.5rem)]" : "text-[clamp(2rem,4vw,2.75rem)]"}`}>
          {name}
        </h3>
        <p className={`mx-auto mt-3 max-w-[34ch] text-[1.1875rem] leading-snug ${dark ? "text-mute" : "text-soft"}`}>
          {line}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={() => onOpen(c)}
            aria-haspopup="dialog"
            className={`btn ${dark ? "btn-light" : "btn-dark"} !py-2 !text-[0.9375rem]`}
          >
            {t("Take a closer look", "அருகில் பார்க்க")}
          </button>
          <a href={shop.phoneHref} className={`chev ${dark ? "text-paper" : "text-ink"} !text-[0.9375rem]`}>
            {t("Ask about it", "விசாரிக்க")}
          </a>
        </div>
      </div>
      <motion.div
        layoutId={`photo-${c.slug}`}
        className={`relative mt-10 overflow-hidden ${wide ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[4/3]"} mx-3 mb-3 rounded-[20px]`}
      >
        <motion.div style={{ y }} className="absolute inset-[-8%_0]">
          <Image
            src={c.photo.src}
            alt={c.photo.alt}
            fill
            sizes={wide ? "(min-width: 1024px) 62rem, 94vw" : "(min-width: 768px) 31rem, 94vw"}
            className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </motion.div>
      </motion.div>
    </motion.li>
  );
}

const COUNT_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

// Tiles repeat in a run of five: wide, two halves, wide dark, half.
const PATTERN: { wide: boolean; tone: Tone }[] = [
  { wide: true, tone: "light" },
  { wide: false, tone: "light" },
  { wide: false, tone: "light" },
  { wide: true, tone: "dark" },
  { wide: false, tone: "light" },
];

export function Collection() {
  const [open, setOpen] = useState<Category | null>(null);
  const { shop, categories } = useContent();
  const { t } = useLang();
  const tiles = categories.map((c, i) => ({ c, ...PATTERN[i % PATTERN.length] }));
  // Half-width tiles left over on the last row decide whether the closing tile fills a gap or a whole row.
  const cells = tiles.reduce((n, x) => n + (x.wide ? 2 : 1), 0);
  const ctaWide = cells % 2 === 0;
  const count = COUNT_WORDS[categories.length] ?? String(categories.length);

  return (
    <section id="collection" aria-labelledby="collection-title" className="mx-auto max-w-[64rem] px-3 pt-28 sm:px-5 sm:pt-40">
      <div className="px-2 text-center">
        <p className="eyebrow">{t("The collection", "எங்கள் ஃபர்னிச்சர்")}</p>
        <h2 id="collection-title" className="headline mt-3 text-[clamp(2.6rem,6.5vw,4.75rem)]">
          <RevealText key={t("en", "ta")} text={t("Every room, one street.", "ஒவ்வொரு அறைக்கும், ஒரே தெருவில்.")} />
        </h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-[1.1875rem] leading-snug text-soft">
          {t(
            `${count} kinds of furniture on the showroom floor. Come in to see sizes, finishes and prices.`,
            "ஷோரூமில் ஐந்து வகை ஃபர்னிச்சர்கள். அளவுகள், ஃபினிஷ், விலைகளை நேரில் வந்து பாருங்கள்.",
          )}
        </p>
      </div>

      <ul className="mt-16 grid gap-3 md:grid-cols-2 md:gap-4">
        {tiles.map(({ c, wide, tone }) => (
          <Tile key={c.slug} c={c} wide={wide} tone={tone} onOpen={setOpen} />
        ))}
        <motion.li
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={`flex flex-col items-center justify-center gap-6 rounded-[28px] bg-night px-8 py-16 text-center text-paper ${
            ctaWide ? "md:col-span-2" : ""
          }`}
        >
          <h3 className="headline text-[clamp(2rem,4vw,2.75rem)]">{t("See it in person.", "நேரில் வந்து பாருங்கள்.")}</h3>
          <p className="max-w-[28ch] text-[1.1875rem] leading-snug text-mute">
            {t(
              "Sit on the sofas. Open the beros. Every piece is on the floor.",
              "சோஃபாவில் அமர்ந்து பாருங்கள். பீரோவைத் திறந்து பாருங்கள். எல்லாமே ஷோரூமில் உள்ளன.",
            )}
          </p>
          <OpenNow tone="dark" />
          <a href={shop.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">
            {t("Get directions", "வழி காட்டு")}
          </a>
        </motion.li>
      </ul>

      <AnimatePresence>{open && <ProductDialog key={open.slug} c={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
