"use client";

import { motion } from "motion/react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const icons = {
  Delivery: "M3 6h11v9H3zM14 9h4l3 3v3h-7zM5 18a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M16 18a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0",
  Assembly: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z",
  Pickup: "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8",
  Payment: "M3 6h18v12H3zM3 10h18M7 15h4",
} as const;

const services: { name: keyof typeof icons; text: string }[] = [
  { name: "Delivery", text: "Delivery to your home, with same-day delivery available." },
  { name: "Assembly", text: "Cots, beros and sofa beds put together where they will stand." },
  { name: "Pickup", text: "Collect from the showroom, or have it brought out to your vehicle." },
  { name: "Payment", text: "Credit card, debit card or tap-to-pay on your phone." },
];

export function Services() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {services.map((s, i) => (
        <motion.li
          key={s.name}
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-8% 0px" }}
          transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard
            glow="rgba(154,90,46,0.16)"
            className="h-full rounded-xl border-2 border-teak/20 bg-white/60 p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-teak/50"
          >
            <span className="grid size-12 place-items-center rounded-full bg-board text-marigold transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
                <path
                  d={icons[s.name]}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3 className="display mt-5 text-2xl text-teak">{s.name}</h3>
            <p className="mt-2 text-lg leading-relaxed">{s.text}</p>
          </SpotlightCard>
        </motion.li>
      ))}
    </ul>
  );
}
