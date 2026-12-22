import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A section title with an optional sentence and action. The columns follow
 * from what is given: title and sentence, all three, or title and action.
 */
export function SectionHeader({
  id,
  title,
  intro,
  action,
  heading: Heading = "h2",
}: {
  id?: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  /** An h3 is smaller, so its sentence already sits beside it on tablets. */
  heading?: "h2" | "h3";
}) {
  if (!intro)
    return (
      <div className="flex flex-wrap items-end justify-between gap-glyph">
        <Heading id={id} data-enter>
          {title}
        </Heading>
        {action}
      </div>
    );
  if (action)
    return (
      <div className="page-grid items-end gap-y-glyph">
        <Heading
          id={id}
          data-enter
          className="col-span-full tablet:col-span-4 desktop:col-span-5"
        >
          {title}
        </Heading>
        <p
          data-enter
          className="col-span-full max-w-[36ch] text-text-secondary tablet:col-span-4 desktop:col-span-4"
        >
          {intro}
        </p>
        <div
          data-enter
          className="col-span-full desktop:col-span-3 desktop:justify-self-end"
        >
          {action}
        </div>
      </div>
    );
  const compact = Heading === "h3";
  return (
    <div data-enter className="page-grid items-end gap-y-actions">
      <Heading
        id={id}
        className={cn(
          "col-span-full desktop:col-span-7",
          compact && "max-w-[18ch] tablet:col-span-4",
        )}
      >
        {title}
      </Heading>
      <p
        className={cn(
          "col-span-full max-w-description text-text-secondary desktop:col-span-4 desktop:col-start-9",
          compact && "tablet:col-span-4",
        )}
      >
        {intro}
      </p>
    </div>
  );
}
