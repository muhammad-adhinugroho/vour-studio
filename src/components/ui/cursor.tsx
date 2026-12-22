"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./cursor.module.css";
import { cn } from "@/lib/utils";

/**
 * A blue disc that follows the mouse over any descendant with `data-cursor`.
 * It is decoration: the link or track underneath keeps its own semantics.
 */
export function CursorArea({
  label,
  replace = false,
  className,
  children,
}: {
  label: ReactNode;
  /** Hide the system cursor, for areas that are dragged instead of clicked. */
  replace?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const area = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = area.current!;
    const disc = bubble.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let frame = 0;

    function draw() {
      const ease = still.matches ? 1 : 0.18;
      at.x += (target.x - at.x) * ease;
      at.y += (target.y - at.y) * ease;
      disc.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
      const settled =
        Math.abs(target.x - at.x) + Math.abs(target.y - at.y) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(draw);
    }
    function hide() {
      delete disc.dataset.shown;
      delete disc.dataset.pressed;
      delete root.dataset.hideCursor;
    }
    function move(event: PointerEvent) {
      const over =
        event.pointerType === "mouse" &&
        document
          .elementFromPoint(event.clientX, event.clientY)
          ?.closest("[data-cursor]");
      const inside = !!over && root.contains(over);
      // A drag may leave the area while the button is still down.
      const dragging = event.buttons > 0 && disc.dataset.shown !== undefined;
      if (!inside && !dragging) return hide();
      target.x = event.clientX;
      target.y = event.clientY;
      if (disc.dataset.shown === undefined) {
        // Grow where the pointer entered instead of flying in from afar.
        Object.assign(at, target);
        disc.dataset.shown = "";
        if (replace) root.dataset.hideCursor = "";
      }
      frame ||= requestAnimationFrame(draw);
    }
    function press(event: PointerEvent) {
      if (event.pointerType === "mouse") disc.dataset.pressed = "";
    }
    function release() {
      delete disc.dataset.pressed;
    }
    function leave(event: PointerEvent) {
      if (!event.buttons) hide();
    }
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("pointerdown", press);
    root.addEventListener("pointerup", release);
    root.addEventListener("pointercancel", hide);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("pointerdown", press);
      root.removeEventListener("pointerup", release);
      root.removeEventListener("pointercancel", hide);
    };
  }, [replace]);

  return (
    <div ref={area} className={cn(styles.area, className)}>
      {children}
      <div ref={bubble} aria-hidden="true" className={styles.bubble}>
        <div className={styles.disc}>{label}</div>
      </div>
    </div>
  );
}
