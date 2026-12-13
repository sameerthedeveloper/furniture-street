"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useContent } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { RevealText } from "@/components/ui/RevealText";

export function Faq() {
  const { t } = useLang();
  const { shop, faqs: raw } = useContent();
  const phone = (x: string) => x.replaceAll("{phone}", shop.phoneDisplay);
  const faqs = raw.map((f) => ({ q: f.q, a: [phone(f.a[0]), phone(f.a[1])] as [string, string] }));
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
