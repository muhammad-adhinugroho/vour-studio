"use client";

import { useEffect, useState } from "react";
import { availability } from "@/config/availability";
import { availabilityLabel, formatWib } from "@/lib/availability";

export function StudioStatus() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = window.setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);

  return (
    <div className="metadata flex flex-wrap items-center justify-between gap-label text-text-muted">
      <span>{availabilityLabel(availability, now)}</span>
      <span
        className="ms-auto min-w-[13ch] text-end whitespace-nowrap"
        aria-live="off"
      >
        {now === null ? "WIB (UTC+7)" : formatWib(now)}
      </span>
    </div>
  );
}
