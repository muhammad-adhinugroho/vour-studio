import type { ReactNode } from "react";

/** Centers the message and its one action in the area the list would fill. */
export function EmptyState({
  children,
  action,
}: {
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mt-intro grid min-h-80 place-content-center justify-items-center gap-glyph text-center">
      <p className="max-w-description text-text-secondary">{children}</p>
      {action}
    </div>
  );
}
