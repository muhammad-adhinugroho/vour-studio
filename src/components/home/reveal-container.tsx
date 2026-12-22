"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { revealOnScroll } from "./motion";
import styles from "./reveal.module.css";
import { cn } from "@/lib/utils";

// Marked items enter one by one. A section without marks enters as a whole.
const targets = "[data-enter], :scope > section:not(#hero, :has([data-enter]))";

export function RevealContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(
    () =>
      revealOnScroll([
        ...root.current!.querySelectorAll<HTMLElement | SVGElement>(targets),
      ]),
    [],
  );
  return (
    <Container ref={root} className={cn(styles.root, className)}>
      {children}
    </Container>
  );
}
