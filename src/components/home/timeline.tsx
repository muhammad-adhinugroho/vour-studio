"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { observeMotion } from "./motion";

export function Timeline({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const node = list.current!;
    const steps = Array.from(node.children);
    return observeMotion(() => {
      node.setAttribute("data-sticky", "");
      let observer: IntersectionObserver;
      function observeCenter() {
        observer?.disconnect();
        const inset = Math.floor(window.innerHeight / 2) - 1;
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              entry.target.toggleAttribute(
                "data-current",
                entry.isIntersecting,
              );
            }
          },
          { rootMargin: `-${inset}px 0px` },
        );
        steps.forEach((step) => observer.observe(step));
      }
      observeCenter();
      window.addEventListener("resize", observeCenter);
      return () => {
        node.removeAttribute("data-sticky");
        window.removeEventListener("resize", observeCenter);
        observer.disconnect();
        steps.forEach((step) => step.removeAttribute("data-current"));
      };
    }, " and (min-width: 70rem) and (min-height: 48rem)");
  }, []);
  return (
    <ol ref={list} role="list" className="col-span-full desktop:col-span-7">
      {children}
    </ol>
  );
}
