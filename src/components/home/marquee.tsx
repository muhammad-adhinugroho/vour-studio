"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import styles from "./marquee.module.css";

export function Marquee({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const [motion, setMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = section.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    );
    const update = () => setMotion(preference.matches);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(node);
    update();
    preference.addEventListener("change", update);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
    };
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
