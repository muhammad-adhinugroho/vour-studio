"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { observeMotion } from "./motion";
import styles from "./marquee.module.css";

export function Marquee({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const [motion, setMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    return observeMotion(() => {
      const observer = new IntersectionObserver(([entry]) => {
        setMotion(true);
        setVisible(entry.isIntersecting);
      });
      observer.observe(node);
      return () => {
        observer.disconnect();
        setMotion(false);
      };
    });
  }, []);

  return (
    <section
      ref={section}
      aria-labelledby="teknologi"
      className={`mt-section ${styles.strip}`}
    >
      <div className="flex min-h-action flex-wrap items-center justify-between gap-actions">
        <h2 id="teknologi" className="text-lead font-medium">
          Teknologi yang kami gunakan
        </h2>
        {motion && (
          <Button
            variant="link"
            className="px-0!"
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
            {paused ? "Lanjutkan gerakan" : "Jeda gerakan"}
          </Button>
        )}
      </div>
      <div className="mt-group overflow-hidden">
        <div
          className={motion ? styles.track : undefined}
          data-running={visible && !paused}
        >
          <ul role="list" className={styles.logos}>
            {children}
          </ul>
          {motion && (
            <ul aria-hidden className={styles.logos}>
              {children}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
