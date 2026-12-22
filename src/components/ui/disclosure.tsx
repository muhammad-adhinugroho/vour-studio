import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { textTarget } from "./text-link";

/** Terms behind an underlined summary, without JavaScript. */
export function Disclosure({
  summary,
  className,
  summaryClassName,
  children,
}: {
  summary: string;
  className?: string;
  summaryClassName?: string;
  children: ReactNode;
}) {
  return (
    <details className={cn("text-help", className)}>
      <summary
        className={cn(
          textTarget,
          "flex w-fit cursor-pointer items-center underline underline-offset-4",
          summaryClassName,
        )}
      >
        {summary}
      </summary>
      {children}
    </details>
  );
}
