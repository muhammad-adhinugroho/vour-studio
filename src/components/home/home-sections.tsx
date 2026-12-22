"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { observeMotion } from "./motion";
import styles from "./sections.module.css";

export function HomeSections({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = root.current!.querySelectorAll(
      ":scope > section:not(#hero, #projects), #projects > div, #projects li",
    );
    const seen = new Set<Element>();
    return observeMotion(() => {
      const observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          seen.add(target);
          target.classList.add(styles.enter);
        }
      });
      for (const section of sections) {
        if (!seen.has(section)) observer.observe(section);
      }
      return () => {
        observer.disconnect();
        seen.forEach((section) => section.classList.remove(styles.enter));
      };
    });
  }, []);

  return <Container ref={root}>{children}</Container>;
}
