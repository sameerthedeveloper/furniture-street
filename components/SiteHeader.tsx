"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { shop } from "@/lib/shop";
import { useLang, type Lang } from "@/lib/i18n";

const links = [
  { id: "collection", en: "Furniture", ta: "ஃபர்னிச்சர்" },
  { id: "guide", en: "Guide", ta: "வழிகாட்டி" },
  { id: "faq", en: "FAQ", ta: "கேள்விகள்" },
  { id: "visit", en: "Visit", ta: "முகவரி" },
];

function LangSwitch() {
  const { lang, setLang } = useLang();
  const opts: { v: Lang; label: string }[] = [
    { v: "en", label: "EN" },
    { v: "ta", label: "தமிழ்" },
  ];
  return (
    <div role="group" aria-label="Language / மொழி" className="relative flex rounded-full bg-white/10 p-0.5">
      {opts.map((o) => (
        <button
          key={o.v}
          type="button"
          lang={o.v === "ta" ? "ta" : "en"}
          aria-pressed={lang === o.v}
          onClick={() => setLang(o.v)}
          className={`relative z-10 rounded-full px-2.5 py-1 text-[0.75rem] font-medium transition-colors duration-300 ${
            lang === o.v ? "text-ink" : "text-paper/70 hover:text-paper"
          }`}
        >
          {lang === o.v && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 -z-10 rounded-full bg-paper"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          )}
          {o.label}
        </button>
      ))}
    </div>
  );
}

// A dark floating island. It settles into a tighter shape once you scroll,
// and a hairline inside it fills as you read down the page.
export function SiteHeader() {
  const { t } = useLang();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.3 });
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    const top = () => window.scrollY < 400 && setActive(null);
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", top);
      io.disconnect();
    };
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3 sm:pt-4">
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1, maxWidth: scrolled ? "44rem" : "60rem" }}
        transition={{ type: "spring", stiffness: 200, damping: 28 }}
        className="pointer-events-auto relative w-full overflow-hidden rounded-full bg-ink/85 text-paper shadow-[0_12px_40px_-12px_rgba(0,0,0,0.45)] ring-1 ring-white/10 backdrop-blur-xl backdrop-saturate-150"
      >
        <div className={`flex items-center justify-between gap-3 pl-5 pr-2 transition-[height] duration-500 ${scrolled ? "h-12" : "h-14"}`}>
          <a href="#top" className="shrink-0 text-[0.9375rem] font-semibold tracking-tight">
            Furniture Street
          </a>
          <nav aria-label={t("Main", "முதன்மை")} className="hidden items-center md:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={active === l.id ? "location" : undefined}
                className={`relative rounded-full px-3 py-1.5 text-[0.8125rem] transition-colors duration-300 ${
                  active === l.id ? "text-paper" : "text-paper/60 hover:text-paper"
                }`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/12"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{t(l.en, l.ta)}</span>
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LangSwitch />
            <a
              href={shop.phoneHref}
              className="rounded-full bg-paper px-3.5 py-1.5 text-[0.8125rem] font-medium text-ink transition-colors hover:bg-[#e8e8ed]"
            >
              {t("Call", "அழைக்க")}
            </a>
          </div>
        </div>
        <AnimatePresence>
          {scrolled && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-x-6 bottom-0 h-px bg-white/10"
            >
              <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-paper/70" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
