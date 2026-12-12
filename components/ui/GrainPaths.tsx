"use client";

import { motion } from "motion/react";

// Slow-drawing wood-grain lines behind a section (idea after 21st.dev "Background Paths").
export function GrainPaths({ className = "" }: { className?: string }) {
  const paths = Array.from({ length: 14 }, (_, i) => {
    const o = i * 26;
    return `M-80 ${60 + o} C 180 ${-20 + o}, 360 ${160 + o}, 620 ${70 + o} S 1040 ${10 + o}, 1320 ${110 + o}`;
  });
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1240 460"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={1 + (i % 3) * 0.4}
          initial={{ pathLength: 0.2, opacity: 0.25 }}
          animate={{ pathLength: [0.2, 1, 0.2], opacity: [0.15, 0.4, 0.15], pathOffset: [0, 0.3, 0] }}
          transition={{ duration: 18 + i * 1.3, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}
