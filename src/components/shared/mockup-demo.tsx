"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { observeMotion } from "@/components/home/motion";

const restMs = 4000;

function loopDemo(frame: HTMLElement) {
  let timer: number | undefined;
  let stopped = false;

  async function play() {
    frame.dataset.playing = "";
    // Each demo rests for the same interval after its last keyframe.
    const animations = frame.getAnimations({ subtree: true });
    await Promise.allSettled(animations.map((animation) => animation.finished));
    if (stopped) return;
    delete frame.dataset.playing;
    if (animations.length) timer = window.setTimeout(play, restMs);
  }

  play();
  return () => {
    stopped = true;
    window.clearTimeout(timer);
    delete frame.dataset.playing;
  };
}

export function MockupDemo({
  label,
  className,
  children,
}: {
  label: string;
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = root.current;
    if (!frame) return;
    const targets = frame.querySelectorAll("[data-demo-target]");

    // Stacked mockups share one timeline while either set of controls is visible.
    return observeMotion(() => {
      let stop: (() => void) | undefined;
      const visible = new Set<Element>();
      const threshold = 0.65;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.intersectionRatio >= threshold) visible.add(entry.target);
            else if (!entry.isIntersecting) visible.delete(entry.target);
          }
          if (visible.size) stop ??= loopDemo(frame);
          else {
            stop?.();
            stop = undefined;
          }
        },
        { threshold: [0, threshold] },
      );
      targets.forEach((target) => observer.observe(target));
      return () => {
        observer.disconnect();
        stop?.();
      };
    });
  }, []);

  return (
    <div ref={root} role="img" aria-label={label} className={className}>
      {children}
    </div>
  );
}
