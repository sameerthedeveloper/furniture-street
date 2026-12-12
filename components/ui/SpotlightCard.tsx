"use client";

import { useRef } from "react";

// Card with a soft marigold light that follows the pointer (idea after 21st.dev "Spotlight Card").
export function SpotlightCard({
  children,
  className = "",
  glow = "rgba(244,180,0,0.22)",
}: {
  children: React.ReactNode;
  className?: string;
  glow?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onPointerMove={move}
      className={`spotlight group relative overflow-hidden ${className}`}
      style={{ "--glow": glow } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
