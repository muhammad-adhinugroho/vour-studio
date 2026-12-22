import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./select.module.css";

/** The native control with one shared chevron and list, so every dropdown looks alike. */
export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <span className="relative block min-w-0">
      <select
        className={cn(
          styles.select,
          "action-transition min-h-action w-full min-w-0 cursor-pointer truncate rounded-input border border-control-border bg-canvas py-2 ps-field pe-11 text-body text-text hover:border-text aria-invalid:border-error-border",
          className,
        )}
        {...props}
      />
      <ChevronDown
        aria-hidden
        size={20}
        className="pointer-events-none absolute end-actions top-1/2 -translate-y-1/2 text-text-secondary"
      />
    </span>
  );
}
