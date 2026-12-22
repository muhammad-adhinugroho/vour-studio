import motion from "./action.module.css";
import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

type Props = ComponentProps<"a"> &
  ({ href: string; asChild?: false } | { asChild: true });

/**
 * For text links: the box is as tall as its text, so the focus ring hugs the
 * words. Margins keep the 44 px row and ::before keeps the 44 px target.
 */
export const textTarget =
  "relative my-[calc((var(--spacing-target)-1lh)/2)] before:absolute before:inset-x-0 before:inset-y-[calc((1lh-var(--spacing-target))/2)]";

/** A link inside a sentence, where a 44 px row would break the line spacing. */
export const inlineLink =
  "cursor-pointer text-link underline underline-offset-4 hover:decoration-2";

export function TextLink({ asChild, className, ...props }: Props) {
  const Component = asChild ? Slot : "a";
  return (
    <Component
      className={cn(
        motion.action,
        "action-transition",
        textTarget,
        "inline-flex min-w-target cursor-pointer items-center gap-label text-control underline underline-offset-4 hover:decoration-2",
        className,
      )}
      {...props}
    />
  );
}
