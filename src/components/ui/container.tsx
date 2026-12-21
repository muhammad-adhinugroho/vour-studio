import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-[calc(100%_-_2_*_var(--margin))] max-w-page",
        className,
      )}
      {...props}
    />
  );
}
