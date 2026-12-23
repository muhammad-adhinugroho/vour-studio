import motion from "./action.module.css";
import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { textTarget } from "./text-link";

const styles = cva(
  "action-transition inline-flex min-h-action min-w-target items-center justify-center gap-label rounded-button border px-button py-3 text-control text-center cursor-pointer disabled:cursor-not-allowed disabled:bg-surface disabled:text-text-muted disabled:border-control-border [&_svg]:size-5",
  {
    variants: {
      variant: {
        blue: "border-transparent bg-action text-text-on-action hover:bg-surface-inverse",
        default:
          "border-transparent bg-(--button) text-text-inverse hover:bg-(--button-hover) hover:text-(--button-hover-text)",
        white:
          "border-transparent bg-canvas text-(--ink) hover:bg-action hover:text-text-on-action",
        "light-gray":
          "border-transparent bg-surface text-text hover:bg-action hover:text-text-on-action",
        outline:
          "border-text/25 bg-transparent text-text hover:border-transparent hover:bg-(--button-hover) hover:text-(--button-hover-text)",
        underline: cn(
          textTarget,
          "min-h-0 rounded-none border-0 border-b border-text/40 bg-transparent px-0 pt-0 pb-1 text-body text-text hover:border-current hover:text-link",
        ),
      },
    },
    defaultVariants: { variant: "default" },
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
