import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "@container min-w-0 rounded-card bg-surface p-card",
        className,
      )}
      {...props}
    />
  );
}
