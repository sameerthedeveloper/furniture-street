"use client";

import { motion, useReducedMotion } from "motion/react";
import { useContent } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { NumberTicker } from "@/components/ui/NumberTicker";
import { RevealText } from "@/components/ui/RevealText";
import { FadeIn } from "@/components/ui/FadeIn";

const STAR = "M12 2.5l2.94 6.1 6.56.86-4.8 4.58 1.2 6.52L12 17.4l-5.9 3.16 1.2-6.52-4.8-4.58 6.56-.86L12 2.5z";

function Stars({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const pct = `${(value / 5) * 100}%`;
  const row = (cls: string) => (
    <div className={`flex gap-1.5 ${cls}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="size-7 shrink-0 sm:size-8" aria-hidden="true">
          <path d={STAR} fill="currentColor" />
        </svg>
      ))}
    </div>
  );
  return (
    <div className="relative inline-block" role="img" aria-label={`${value} out of 5 stars`}>
      {row("text-white/15")}
      <motion.div
        className="absolute inset-y-0 left-0 overflow-hidden"
        initial={{ width: reduce ? pct : "0%" }}
        whileInView={{ width: pct }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {row("text-paper w-max")}
      </motion.div>
    </div>
  );
}

export function Reviews() {
  const { t } = useLang();
  const { shop, categories } = useContent();

  // Prompts for what to look up in the reviews. Not claims about what reviewers say.
  const topics = [
    t("Delivery", "டெலிவரி"),
    t("Assembly", "பொருத்துதல்"),
    t("Wood and finish", "மரம், பூச்சு"),
    t("Prices", "விலை"),
    t("Service", "சேவை"),
  ];

  const facts = [
    { label: t("Kinds of furniture", "ஃபர்னிச்சர் வகைகள்"), value: <NumberTicker value={categories.length} /> },
    { label: t("Open every day", "தினமும் திறந்திருக்கும்"), value: t("10 AM – 8:30 PM", "காலை 10 – இரவு 8:30") },
    { label: t("Home delivery", "வீட்டு டெலிவரி"), value: t("Same day available", "அதே நாள் கிடைக்கும்") },
  ];

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="mx-auto max-w-[64rem] px-5 pt-24 sm:pt-32">
      <p className="eyebrow">{t("Reviews", "விமர்சனங்கள்")}</p>
      <h2 id="reviews-title" className="headline mt-3 max-w-[18ch] text-[clamp(2.4rem,5.5vw,4rem)]">
        <RevealText text={t("Rated by the neighbourhood.", "அக்கம்பக்கத்தினரின் மதிப்பீடு.")} />
      </h2>

      <div className="mt-12 grid gap-4 md:grid-cols-[1.25fr_1fr]">
        <FadeIn className="relative overflow-hidden rounded-[28px] bg-night p-8 text-paper sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-white/[0.06] blur-3xl"
          />
          <p className="text-[0.9375rem] text-mute">{t("Average rating on Google", "கூகுளில் சராசரி மதிப்பீடு")}</p>
          <p className="headline mt-2 flex items-baseline gap-3 text-[clamp(5rem,13vw,8.5rem)] leading-none">
            <NumberTicker value={shop.rating.value} decimals={1} />
            <span className="text-[0.28em] font-medium tracking-normal text-mute">/ 5</span>
          </p>
          <div className="mt-6">
            <Stars value={shop.rating.value} />
          </div>
          <div className="mt-10 border-t border-white/15 pt-6">
            <p className="text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-tight">
              <span className="text-mute">{t("nearly ", "சுமார் ")}</span>
              <NumberTicker value={shop.rating.reviews} />
            </p>
            <p className="mt-1 text-[0.9375rem] text-mute">{t("reviews written by customers", "வாடிக்கையாளர் விமர்சனங்கள்")}</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.12} className="flex flex-col rounded-[28px] bg-mist p-8 sm:p-10">
          <p className="text-[1.3125rem] font-semibold leading-snug tracking-tight">
            {t("Read them before you come in.", "வருவதற்கு முன் படியுங்கள்.")}
          </p>
          <p className="mt-2 leading-relaxed text-soft">
            {t(
              "Every review is on Google, in the customer's own words. Things worth looking for:",
              "ஒவ்வொரு விமர்சனமும் கூகுளில், வாடிக்கையாளரின் சொந்த வார்த்தைகளில். கவனிக்க வேண்டியவை:",
            )}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {topics.map((topic, i) => (
              <motion.li
                key={topic}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-full border border-line bg-paper px-4 py-2 text-[0.9375rem]"
              >
                {topic}
              </motion.li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <a href={shop.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
              {t("Read reviews on Google", "கூகுளில் படிக்க")}
            </a>
            <p className="mt-4 text-xs text-mute">
              {t("Rating and count from the shop's public Google listing.", "மதிப்பீடு கடையின் பொது கூகுள் பட்டியலிலிருந்து.")}
            </p>
          </div>
        </FadeIn>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {facts.map((f, i) => (
          <FadeIn key={f.label} delay={0.08 * i} className="flex flex-col-reverse rounded-[22px] border border-line px-6 py-5">
            <dt className="mt-1 text-[0.9375rem] text-soft">{f.label}</dt>
            <dd className="text-[1.5rem] font-semibold tracking-tight">{f.value}</dd>
          </FadeIn>
        ))}
      </dl>
    </section>
  );
}
