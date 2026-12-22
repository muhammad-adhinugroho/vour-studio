import motion from "./action.module.css";
import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const styles = cva(
  "action-transition inline-flex min-h-action min-w-target items-center justify-center gap-label rounded-pill border px-button py-2 text-control text-center cursor-pointer disabled:cursor-not-allowed disabled:bg-surface disabled:text-text-muted disabled:border-control-border [&_svg]:size-5",
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-action text-text-on-action hover:bg-action-hover active:bg-action-pressed",
        secondary:
          "border-control-border bg-canvas text-text hover:bg-hover-neutral active:bg-surface",
        inverse:
          "border-transparent bg-brand-on-dark text-text-on-brand hover:bg-canvas active:bg-canvas",
        link: "border-transparent px-0 text-link underline underline-offset-4 hover:text-action-hover active:text-action-pressed",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type Props = ComponentProps<"button"> &
  VariantProps<typeof styles> & { asChild?: boolean };
export function Button({ asChild, variant, className, type, ...props }: Props) {
  const Component = asChild ? Slot : "button";
  return (
    <Component
      type={asChild ? undefined : (type ?? "button")}
      className={cn(motion.action, styles({ variant }), className)}
      {...props}
    />
  );
}
