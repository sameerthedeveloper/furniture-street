"use client";

import { useEffect, useState } from "react";
import { shop } from "@/lib/shop";

type State = { open: boolean; text: string } | null;

function compute(now: Date): State {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const h = Number(parts.find((p) => p.type === "hour")?.value);
  const m = Number(parts.find((p) => p.type === "minute")?.value);
  const mins = h * 60 + m;
  const { open, close } = shop.hours;
  const openAt = open.h * 60 + open.m;
  const closeAt = close.h * 60 + close.m;
  if (mins >= openAt && mins < closeAt) {
    const left = closeAt - mins;
    return { open: true, text: left <= 60 ? `Open now, closes at 8:30 PM` : "Open now until 8:30 PM" };
  }
  return { open: false, text: mins < openAt ? "Closed now, opens at 10 AM" : "Closed now, opens tomorrow at 10 AM" };
}

export function OpenNow({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [state, setState] = useState<State>(null);

  useEffect(() => {
    const tick = () => setState(compute(new Date()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  const base = tone === "dark" ? "text-paper" : "text-ink";

  return (
    <p className={`inline-flex items-center gap-2 text-[0.9375rem] ${base}`} aria-live="polite">
      <span
        className={`size-2.5 rounded-full ${
          state === null ? "bg-current opacity-30" : state.open ? "pulse-dot bg-current text-current" : "border border-current opacity-60"
        }`}
        aria-hidden="true"
      />
      {state?.text ?? shop.hours.label}
    </p>
  );
}
