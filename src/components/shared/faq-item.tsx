import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./faq-item.module.css";
import { cn } from "@/lib/utils";

// Native details keep one answer open at a time through the shared name.
export function FaqItem({
  question,
  open = false,
  children,
}: {
  question: string;
  open?: boolean;
  children: ReactNode;
}) {
  return (
    <details
      data-enter
      name="faq"
      open={open}
      className={cn("group", styles.item)}
    >
      <summary className="group/question flex w-full cursor-pointer list-none items-center justify-between gap-field py-6 font-heading text-question desktop:py-group desktop:group-open:pb-glyph [&::-webkit-details-marker]:hidden">
        {question}
        <span className="action-transition grid size-[45px] shrink-0 place-items-center rounded-full border border-separator-hover group-hover/question:border-text group-open:border-transparent group-open:bg-surface-inverse group-open:text-text-inverse">
          <ChevronDown
            aria-hidden
            className="group-open:rotate-(--rotate-faq) motion-safe:transition-transform motion-safe:duration-(--motion-faq) motion-safe:ease-enter"
          />
        </span>
      </summary>
      <div className={styles.answer}>
        <div className="space-y-[1.2em] pb-6 font-heading text-lead leading-[1.4] font-normal tracking-[-0.01em] text-text-secondary numeric desktop:pb-group desktop:leading-[1.2]">
          {children}
        </div>
      </div>
    </details>
  );
}
