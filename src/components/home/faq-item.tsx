"use client";

import { Minus, Plus } from "lucide-react";
import { useState, type ReactNode } from "react";
import styles from "./faq.module.css";

export function FaqItem({
  question,
  children,
}: {
  question: string;
  children: ReactNode;
}) {
  // Before hydration, summary exposes the native disclosure state.
  const [expanded, setExpanded] = useState<boolean>();
  return (
    <details
      className={`group border-b border-separator ${styles.item}`}
      ref={(node) => {
        if (node) setExpanded(node.open);
      }}
      onToggle={(event) => setExpanded(event.currentTarget.open)}
    >
      <summary
        aria-expanded={expanded}
        className="flex min-h-action w-full cursor-pointer list-none items-center justify-between gap-field py-glyph text-lead font-medium focus-visible:outline-offset-0 [&::-webkit-details-marker]:hidden"
      >
        {question}
        <span className="shrink-0 motion-safe:transition-transform motion-safe:duration-(--motion-faq) group-open:rotate-90">
          <Plus className="group-open:hidden" aria-hidden />
          <Minus className="hidden -rotate-90 group-open:block" aria-hidden />
        </span>
      </summary>
      <div className="max-w-article space-y-field pb-glyph text-text-muted numeric">
        {children}
      </div>
    </details>
  );
}
