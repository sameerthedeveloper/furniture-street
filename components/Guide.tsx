"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useLang } from "@/lib/i18n";
import { RevealText } from "@/components/ui/RevealText";
import { FadeIn } from "@/components/ui/FadeIn";

const steps = [
  {
    en: ["Call or walk in", "Open 10 AM to 8:30 PM every day on Parthasarathy Street, Manali."],
    ta: ["அழையுங்கள் அல்லது நேரில் வாருங்கள்", "மணலி, பார்த்தசாரதி தெருவில் தினமும் காலை 10 முதல் இரவு 8:30 வரை திறந்திருக்கும்."],
  },
  {
    en: ["Choose on the floor", "See sizes, wood and finish in person, and ask for the price."],
    ta: ["ஷோரூமில் தேர்ந்தெடுங்கள்", "அளவு, மரம், ஃபினிஷ் ஆகியவற்றை நேரில் பார்த்து விலையைக் கேளுங்கள்."],
  },
  {
    en: ["Pay your way", "Credit card, debit card or tap-to-pay on your phone."],
    ta: ["வசதியான முறையில் பணம் செலுத்துங்கள்", "கிரெடிட் கார்டு, டெபிட் கார்டு, அல்லது போனில் டேப் செய்து செலுத்தலாம்."],
  },
  {
    en: [
      "Delivered home, or take it with you",
      "Home delivery, with same-day delivery available. Taking it yourself? It can be brought out to your vehicle.",
    ],
    ta: [
      "வீட்டிற்கே டெலிவரி, அல்லது நீங்களே எடுத்துச் செல்லலாம்",
      "வீட்டிற்கு டெலிவரி உண்டு, அன்றே டெலிவரியும் கிடைக்கும். நீங்களே எடுத்துச் சென்றால், உங்கள் வாகனத்திற்கே கொண்டு வந்து தருவார்கள்.",
    ],
  },
  {
    en: ["Assembled where it stands", "Cots, beros and sofa beds are put together in the room they're meant for."],
    ta: ["வைக்கும் இடத்திலேயே பொருத்துதல்", "கட்டில், பீரோ, சோஃபா கம் பெட் ஆகியவை வைக்கும் அறையிலேயே பொருத்தித் தரப்படும்."],
  },
];

// Common mattress sizes sold in India, in inches. The showroom confirms exact sizes.
const sizes = [
  { en: "Single", ta: "சிங்கிள்", w: 36, l: 72, fit: ["One adult, or a child", "ஒருவருக்கு, அல்லது குழந்தைக்கு"] },
  { en: "Double", ta: "டபுள்", w: 48, l: 72, fit: ["One adult with room to spare", "ஒருவருக்குத் தாராளமாக"] },
  { en: "Queen", ta: "குயின்", w: 60, l: 78, fit: ["Two adults", "இருவருக்கு"] },
  { en: "King", ta: "கிங்", w: 72, l: 78, fit: ["Two adults and a small child", "இருவருக்கும் ஒரு சிறு குழந்தைக்கும்"] },
];

const care = [
  ["Dust with a soft, dry cloth.", "மென்மையான உலர்ந்த துணியால் தூசியைத் துடையுங்கள்."],
  ["Keep it out of direct sun and away from damp walls.", "நேரடி வெயில் படாமலும், ஈரமான சுவரை ஒட்டாமலும் வையுங்கள்."],
  ["Wipe spills straight away. Use coasters under hot cups.", "சிந்தியதை உடனே துடையுங்கள். சூடான கோப்பைகளுக்குக் கீழே கோஸ்டர் வையுங்கள்."],
  ["Skip harsh cleaners. A damp cloth, then a dry one, is enough.", "கடுமையான கிளீனர்கள் வேண்டாம். ஈரத் துணி, பிறகு உலர்ந்த துணி போதும்."],
  [
    "In the monsoon, leave a small gap between the bero and the wall so air can move.",
    "மழைக்காலத்தில், காற்றோட்டத்திற்காக பீரோவுக்கும் சுவருக்கும் இடையே சிறிது இடைவெளி விடுங்கள்.",
  ],
];

function Steps() {
  const { lang, t } = useLang();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div className="grid gap-12 md:grid-cols-[1fr_1.3fr]">
      <div className="md:sticky md:top-32 md:self-start">
        <p className="eyebrow">{t("How buying works", "வாங்கும் முறை")}</p>
        <h2 id="guide-title" className="headline mt-3 text-[clamp(2.4rem,5.5vw,4rem)]">
          <RevealText text={t("From the floor to your home.", "ஷோரூமிலிருந்து உங்கள் வீட்டிற்கு.")} />
        </h2>
        <p className="mt-5 max-w-[36ch] text-[1.1875rem] leading-snug text-soft">
          {t("Five simple steps, start to finish.", "தொடக்கம் முதல் முடிவு வரை, ஐந்து எளிய படிகள்.")}
        </p>
      </div>
      <ol ref={ref} className="relative space-y-12 pl-12">
        <span aria-hidden="true" className="absolute bottom-2 left-[15px] top-2 w-px bg-line" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: line }}
          className="absolute bottom-2 left-[15px] top-2 w-px origin-top bg-ink"
        />
        {steps.map((s, i) => {
          const [title, body] = lang === "ta" ? s.ta : s.en;
          return (
            <FadeIn as="li" key={i} delay={0.05} className="relative">
              <span className="absolute -left-12 top-0 grid size-8 place-items-center rounded-full border border-ink bg-paper text-[0.8125rem] font-semibold">
                {i + 1}
              </span>
              <h3 className="text-[1.375rem] font-semibold leading-tight tracking-tight">{title}</h3>
              <p className="mt-2 max-w-[44ch] text-[1.0625rem] leading-relaxed text-soft">{body}</p>
            </FadeIn>
          );
        })}
      </ol>
    </div>
  );
}

function SizeGuide() {
  const { lang, t } = useLang();
  const [pick, setPick] = useState(2);
  const s = sizes[pick];
  const max = 78; // longest side, for scale

  return (
    <div className="grid items-center gap-12 md:grid-cols-[1fr_1.1fr]">
      <div>
        <p className="eyebrow">{t("Size guide", "அளவு வழிகாட்டி")}</p>
        <h2 className="headline mt-3 text-[clamp(2.2rem,5vw,3.5rem)]">
          <RevealText text={t("Find your cot size.", "உங்கள் கட்டில் அளவு.")} />
        </h2>
        <p className="mt-5 max-w-[42ch] text-[1.0625rem] leading-relaxed text-soft">
          {t(
            "Common mattress sizes in India, in inches. Measure your room, then confirm the exact size at the showroom.",
            "இந்தியாவில் பொதுவான மெத்தை அளவுகள் (அங்குலத்தில்). அறையை அளந்து, சரியான அளவை ஷோரூமில் உறுதி செய்யுங்கள்.",
          )}
        </p>
        <div role="tablist" aria-label={t("Mattress sizes", "மெத்தை அளவுகள்")} className="mt-8 inline-flex rounded-full bg-mist p-1">
          {sizes.map((z, i) => (
            <button
              key={z.en}
              role="tab"
              type="button"
              aria-selected={pick === i}
              onClick={() => setPick(i)}
              className={`relative rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors duration-300 ${
                pick === i ? "text-paper" : "text-soft hover:text-ink"
              }`}
            >
              {pick === i && (
                <motion.span
                  layoutId="size-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{lang === "ta" ? z.ta : z.en}</span>
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" className="flex flex-col items-center rounded-[28px] bg-mist px-6 py-10">
        <div className="relative flex aspect-square w-full max-w-[22rem] items-center justify-center">
          <motion.div
            animate={{ width: `${(s.w / max) * 100}%`, height: `${(s.l / max) * 100}%` }}
            transition={{ type: "spring", stiffness: 160, damping: 24 }}
            className="relative rounded-[14px] border-2 border-ink bg-paper shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)]"
          >
            {/* pillows */}
            <div className="absolute inset-x-[8%] top-[5%] flex gap-[6%]">
              <span className="h-5 flex-1 rounded-md bg-line" />
              {s.w >= 48 && <span className="h-5 flex-1 rounded-md bg-line" />}
            </div>
            <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[0.8125rem] tabular-nums text-soft">{s.w}″</span>
            <span className="absolute -right-9 top-1/2 -translate-y-1/2 text-[0.8125rem] tabular-nums text-soft">{s.l}″</span>
          </motion.div>
        </div>
        <motion.p key={`${pick}-${lang}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-6 text-center">
          <span className="block text-[1.5rem] font-semibold tabular-nums tracking-tight">
            {s.l} × {s.w} {t("in", "அங்குலம்")}
          </span>
          <span className="mt-1 block text-[1rem] text-soft">{t(...s.fit as [string, string])}</span>
        </motion.p>
      </div>
    </div>
  );
}

function Care() {
  const { t } = useLang();
  return (
    <div>
      <p className="eyebrow">{t("Care", "பராமரிப்பு")}</p>
      <h2 className="headline mt-3 max-w-[18ch] text-[clamp(2.2rem,5vw,3.5rem)]">
        <RevealText text={t("Looking after wood furniture.", "மர ஃபர்னிச்சரைப் பாதுகாக்க.")} />
      </h2>
      <p className="mt-5 max-w-[50ch] text-[1.0625rem] leading-relaxed text-soft">
        {t(
          "General tips that keep teak and polished wood looking good for years.",
          "தேக்கும் பாலிஷ் செய்த மரமும் பல ஆண்டுகள் அழகாக இருக்க சில பொதுவான குறிப்புகள்.",
        )}
      </p>
      <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {care.map(([en, ta], i) => (
          <FadeIn
            as="li"
            key={en}
            delay={i * 0.07}
            className={`rounded-[22px] bg-paper p-7 ring-1 ring-line/70 ${i === care.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
          >
            <span className="text-[0.8125rem] font-semibold tabular-nums text-mute">0{i + 1}</span>
            <p className="mt-3 text-[1.125rem] leading-snug">{t(en, ta)}</p>
          </FadeIn>
        ))}
      </ul>
    </div>
  );
}

export function Guide() {
  return (
    <section id="guide" aria-labelledby="guide-title">
      <div className="mx-auto max-w-[64rem] px-5 py-28 sm:py-40">
        <Steps />
      </div>
      <div className="bg-mist">
        <div className="mx-auto max-w-[64rem] space-y-32 px-5 py-28 sm:py-36">
          <SizeGuide />
          <Care />
        </div>
      </div>
    </section>
  );
}
