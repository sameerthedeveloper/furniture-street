"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { shop } from "@/lib/shop";
import { useLang } from "@/lib/i18n";
import { RevealText } from "@/components/ui/RevealText";

const faqs: { q: [string, string]; a: [string, string] }[] = [
  {
    q: ["When is the showroom open?", "ஷோரூம் எப்போது திறந்திருக்கும்?"],
    a: [
      "Every day, 10 AM to 8:30 PM. Weekday mornings are usually quieter; weekend evenings are busiest.",
      "தினமும் காலை 10 முதல் இரவு 8:30 வரை. வார நாட்களின் காலை பொதுவாக அமைதியாக இருக்கும்; வார இறுதி மாலைகளில் கூட்டம் அதிகம்.",
    ],
  },
  {
    q: ["Can it be delivered the same day?", "அன்றே டெலிவரி கிடைக்குமா?"],
    a: [
      "Same-day delivery is available. Call the showroom to check for your area and the piece you choose.",
      "அன்றே டெலிவரி கிடைக்கும். உங்கள் பகுதிக்கும், நீங்கள் தேர்ந்தெடுக்கும் பொருளுக்கும் ஷோரூமை அழைத்து உறுதி செய்யுங்கள்.",
    ],
  },
  {
    q: ["Do they assemble it at home?", "வீட்டில் பொருத்தித் தருவார்களா?"],
    a: [
      "Yes. Assembly is offered for pieces like cots, beros and sofa beds.",
      "ஆம். கட்டில், பீரோ, சோஃபா கம் பெட் போன்றவற்றுக்குப் பொருத்தும் சேவை உண்டு.",
    ],
  },
  {
    q: ["Can I take it home myself?", "நானே எடுத்துச் செல்லலாமா?"],
    a: [
      "Yes. You can collect from the showroom, and it can be brought out to your vehicle.",
      "ஆம். ஷோரூமிலிருந்து நீங்களே எடுத்துச் செல்லலாம்; உங்கள் வாகனத்திற்கே கொண்டு வந்து தருவார்கள்.",
    ],
  },
  {
    q: ["How can I pay?", "எப்படிப் பணம் செலுத்தலாம்?"],
    a: [
      "Credit card, debit card, or tap-to-pay on your phone.",
      "கிரெடிட் கார்டு, டெபிட் கார்டு, அல்லது போனில் டேப் செய்து செலுத்தலாம்.",
    ],
  },
  {
    q: ["Where can I see prices?", "விலைகளை எங்கே பார்க்கலாம்?"],
    a: [
      `Prices are on the showroom floor. Call ${shop.phoneDisplay} to ask about a piece before you come.`,
      `விலைகள் ஷோரூமில் உள்ளன. வருவதற்கு முன் ${shop.phoneDisplay} என்ற எண்ணில் அழைத்துக் கேளுங்கள்.`,
    ],
  },
  {
    q: ["Is this the shop's official website?", "இது கடையின் அதிகாரப்பூர்வ இணையதளமா?"],
    a: [
      "No. It's a concept design by Cogniheim. The details come from the shop's public Google listing.",
      "இல்லை. இது Cogniheim உருவாக்கிய மாதிரி வடிவமைப்பு. விவரங்கள் கடையின் பொது கூகுள் பட்டியலிலிருந்து எடுக்கப்பட்டவை.",
    ],
  },
];

export function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-[48rem] px-5 py-28 sm:py-40">
      <p className="eyebrow text-center">{t("Questions", "கேள்விகள்")}</p>
      <h2 id="faq-title" className="headline mt-3 text-center text-[clamp(2.4rem,5.5vw,4rem)]">
        <RevealText text={t("Good to know.", "தெரிந்துகொள்ள வேண்டியவை.")} />
      </h2>
      <ul className="mt-14 border-t border-line">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <li key={i} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left text-[1.1875rem] font-semibold tracking-tight"
                >
                  {t(...f.q)}
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-mist text-xl font-light leading-none"
                  >
                    +
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[60ch] pb-7 pr-12 text-[1.0625rem] leading-relaxed text-soft">{t(...f.a)}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
