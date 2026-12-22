import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "action-transition min-h-action w-full min-w-0 rounded-input border border-control-border bg-canvas px-field py-2 text-control text-text placeholder:text-text-hint enabled:hover:border-text aria-invalid:border-error-border disabled:cursor-not-allowed disabled:bg-surface disabled:text-text-secondary",
        className,
      )}
      {...props}
    />
  );
}
