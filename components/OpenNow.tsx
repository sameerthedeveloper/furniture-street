"use client";

import { useEffect, useState } from "react";
import { shop } from "@/lib/shop";
import { useLang } from "@/lib/i18n";

type Status = "open" | "closing" | "before" | "after";

function compute(now: Date): Status {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const h = Number(parts.find((p) => p.type === "hour")?.value);
  const m = Number(parts.find((p) => p.type === "minute")?.value);
  const mins = h * 60 + m;
  const openAt = shop.hours.open.h * 60 + shop.hours.open.m;
  const closeAt = shop.hours.close.h * 60 + shop.hours.close.m;
  if (mins >= openAt && mins < closeAt) return closeAt - mins <= 60 ? "closing" : "open";
  return mins < openAt ? "before" : "after";
}

const text: Record<Status, [string, string]> = {
  open: ["Open now until 8:30 PM", "இப்போது திறந்துள்ளது, இரவு 8:30 வரை"],
  closing: ["Open now, closes at 8:30 PM", "இப்போது திறந்துள்ளது, இரவு 8:30-க்கு மூடப்படும்"],
  before: ["Closed now, opens at 10 AM", "இப்போது மூடியுள்ளது, காலை 10 மணிக்குத் திறக்கும்"],
  after: ["Closed now, opens tomorrow at 10 AM", "இப்போது மூடியுள்ளது, நாளை காலை 10 மணிக்குத் திறக்கும்"],
};

// Opening state in Chennai time, refreshed each minute.
export function OpenNow({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { t } = useLang();
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const tick = () => setStatus(compute(new Date()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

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
      {status ? t(...text[status]) : t(shop.hours.label, shop.hours.labelTa)}
    </p>
  );
}
