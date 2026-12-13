"use client";

import { useEffect, useState } from "react";
import { useContent } from "@/lib/content";
import { useLang } from "@/lib/i18n";

type Status = "open" | "closing" | "before" | "after";

type Hours = { open: { h: number; m: number }; close: { h: number; m: number } };

function compute(now: Date, hours: Hours): Status {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const h = Number(parts.find((p) => p.type === "hour")?.value);
  const m = Number(parts.find((p) => p.type === "minute")?.value);
  const mins = h * 60 + m;
  const openAt = hours.open.h * 60 + hours.open.m;
  const closeAt = hours.close.h * 60 + hours.close.m;
  if (mins >= openAt && mins < closeAt) return closeAt - mins <= 60 ? "closing" : "open";
  return mins < openAt ? "before" : "after";
}

/** 20:30 -> "8:30 PM", 10:00 -> "10 AM". */
function clock({ h, m }: { h: number; m: number }) {
  const hr = h % 12 === 0 ? 12 : h % 12;
  return `${hr}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`;
}

function texts(hours: Hours): Record<Status, [string, string]> {
  const o = clock(hours.open);
  const c = clock(hours.close);
  return {
    open: [`Open now until ${c}`, `இப்போது திறந்துள்ளது, ${c} வரை`],
    closing: [`Open now, closes at ${c}`, `இப்போது திறந்துள்ளது, ${c}-க்கு மூடப்படும்`],
    before: [`Closed now, opens at ${o}`, `இப்போது மூடியுள்ளது, ${o} மணிக்குத் திறக்கும்`],
    after: [`Closed now, opens tomorrow at ${o}`, `இப்போது மூடியுள்ளது, நாளை ${o} மணிக்குத் திறக்கும்`],
  };
}

// Opening state in Chennai time, refreshed each minute.
export function OpenNow({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { t } = useLang();
  const { shop } = useContent();
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const tick = () => setStatus(compute(new Date(), shop.hours));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [shop.hours]);

  const open = status === "open" || status === "closing";

  return (
    <p
      className={`inline-flex items-center gap-2 text-[0.9375rem] ${tone === "dark" ? "text-paper" : "text-ink"}`}
      aria-live="polite"
    >
      <span
        className={`size-2 rounded-full ${
          status === null ? "bg-current opacity-30" : open ? "pulse-dot bg-current text-current" : "border border-current opacity-60"
        }`}
        aria-hidden="true"
      />
      {status ? t(...texts(shop.hours)[status]) : t(shop.hours.label, shop.hours.labelTa)}
    </p>
  );
}
