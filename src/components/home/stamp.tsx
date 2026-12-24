"use client";

import { useEffect, useRef } from "react";
import { observeMotion } from "./motion";
import styles from "./stamp.module.css";
import { cn } from "@/lib/utils";

/** Drops into the closing section like a ball once its landing spot is in view. */
export function Stamp() {
  const spot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const landing = spot.current!;
    let landed = false;
    return observeMotion(() => {
      if (landed) return () => {};
      const observer = new IntersectionObserver(
        ([{ isIntersecting }]) => {
          if (!isIntersecting) return;
          landed = true;
          landing.dataset.drop = "falling";
          observer.disconnect();
        },
        { threshold: 0.6 },
      );
      landing.dataset.drop = "waiting";
      observer.observe(landing);
      return () => {
        observer.disconnect();
        delete landing.dataset.drop;
      };
    });
  }, []);
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", styles.court)}
    >
      {/* Stays at the landing spot, so the observer never sees the fall. */}
      <div
        ref={spot}
        className="absolute end-edge bottom-group size-40 tablet:size-52 desktop:size-64"
      >
        <svg
          viewBox="0 0 200 200"
          className={cn("size-full -rotate-12 select-none", styles.ball)}
        >
          <circle cx="100" cy="100" r="100" className="fill-action" />
          <path id="stempel" d="M100 24a76 76 0 1 1-.01 0" fill="none" />
          <text
            className={cn(
              "fill-text-on-action font-heading text-[25px]",
              styles.ring,
            )}
          >
            <textPath href="#stempel" textLength="470">
              vourdev • web &amp; app studio •
            </textPath>
          </text>
          <text
            x="100"
            y="107"
            textAnchor="middle"
            className="fill-text-inverse-secondary font-heading text-[22px]"
          >
            vourdev
          </text>
        </svg>
      </div>
    </div>
  );
}
