import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const styles = cva("text-help", {
  variants: {
    variant: {
      label: "rounded-button bg-label px-2 py-0.5",
      recommended:
        "flex items-center gap-1.5 rounded-full bg-surface-inverse px-actions py-2 leading-none whitespace-nowrap text-label",
    },
  },
  defaultVariants: { variant: "label" },
});

export function Badge({
  variant,
  className,
  ...props
}: ComponentProps<"p"> & VariantProps<typeof styles>) {
  return <p className={cn(styles({ variant }), className)} {...props} />;
}

/** Separates inline tags. */
export function Dot({ className }: { className: string }) {
  return <span aria-hidden className={cn("size-1 rounded-full", className)} />;
}
