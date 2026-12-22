"use client";

import { useEffect, useState } from "react";
import { availability } from "@/config/availability";
import {
  availabilityLabel,
  availabilityOpen,
  formatWib,
} from "@/lib/availability";
import { cn } from "@/lib/utils";

export function StatusIndicator() {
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
    <div className="flex flex-wrap items-center gap-x-field gap-y-label text-control numeric">
      <span className="min-w-[12ch] whitespace-nowrap" aria-live="off">
        {now === null ? "WIB (UTC+7)" : formatWib(now)}
      </span>
      <span
        aria-hidden
        className="hidden h-4 border-s border-separator-hover tablet:block"
      />
      <span className="flex items-center gap-label text-text-secondary">
        <span
          aria-hidden
          className={cn(
            "size-2.5 shrink-0 rounded-full border border-action",
            availabilityOpen(availability, now) && "bg-action",
          )}
        />
        {availabilityLabel(availability, now)}
      </span>
    </div>
  );
}
