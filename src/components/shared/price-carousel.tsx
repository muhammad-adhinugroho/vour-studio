"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

function cardStep(row: HTMLDivElement) {
  const [first, second] = row.children as Iterable<HTMLElement>;
  return second ? second.offsetLeft - first.offsetLeft : 0;
}

export function PriceCarousel({
  label,
  names,
  className,
  children,
}: {
  label: string;
  names: string[];
  className?: string;
  children: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const navigating = useRef(false);
  const [active, setActive] = useState(0);

  function show(index: number) {
    const row = track.current!;
    // Skip intermediate indicators when a tap jumps across several cards.
    navigating.current = "onscrollend" in row && index !== active;
    setActive(index);
    row.scrollTo({ left: index * cardStep(row) });
  }

  function syncActive(row: HTMLDivElement) {
    const step = cardStep(row);
    if (!step) return;
    const index = Math.round(row.scrollLeft / step);
    setActive(Math.max(0, Math.min(names.length - 1, index)));
  }

  return (
    <>
      <div
        ref={track}
        role="group"
        aria-label={label}
        className={cn(
          "relative grid gap-gutter tablet:grid-cols-2",
          "max-tablet:-mx-margin max-tablet:auto-cols-[clamp(86%,242px,95%)] max-tablet:grid-flow-col",
          "max-tablet:snap-x max-tablet:snap-mandatory max-tablet:scroll-px-margin",
          "max-tablet:overflow-x-auto max-tablet:overscroll-x-contain max-tablet:px-margin max-tablet:motion-safe:scroll-smooth max-tablet:[&>article]:snap-start [@media(scripting:enabled)]:[scrollbar-width:none]",
          className,
        )}
        onScroll={({ currentTarget }) => {
          if (!navigating.current) syncActive(currentTarget);
        }}
        onScrollEnd={({ currentTarget }) => {
          navigating.current = false;
          syncActive(currentTarget);
        }}
      >
        {children}
      </div>
      <div className="mt-label flex justify-center tablet:hidden [@media(scripting:none)]:hidden">
        {names.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-label={`Tampilkan ${name}`}
            aria-current={active === index ? "true" : undefined}
            onClick={() => show(index)}
            className="grid h-target cursor-pointer place-items-center rounded-button px-1.5 focus-visible:-outline-offset-2"
          >
            <span
              className={cn(
                "h-3 rounded-full motion-safe:transition-[width,background-color] motion-safe:duration-(--motion-action) motion-safe:ease-enter",
                active === index ? "w-8 bg-action" : "w-3 bg-action/30",
              )}
            />
          </button>
        ))}
      </div>
    </>
  );
}
