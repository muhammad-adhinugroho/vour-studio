import { Check, Minus } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** One titled row of a details dialog. The title moves above its content on phones. */
export function DetailRow({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-x-group gap-y-field border-t border-separator pt-glyph tablet:grid-cols-[10rem_minmax(0,1fr)]">
      <h3 className="self-start text-question tablet:sticky tablet:top-0">
        {title}
      </h3>
      {children}
    </section>
  );
}

/** What a package includes, or leaves out. */
export function Scope({
  title,
  items,
  excluded = false,
}: {
  title: string;
  items: readonly string[];
  excluded?: boolean;
}) {
  if (!items.length) return null;
  const Mark = excluded ? Minus : Check;
  return (
    <DetailRow title={title}>
      <ul
        role="list"
        className={cn("grid gap-actions", excluded && "text-text-secondary")}
      >
        {items.map((text) => (
          <li key={text} className="flex gap-actions">
            <Mark
              aria-hidden
              size={20}
              strokeWidth={1.75}
              className={cn("mt-0.5", !excluded && "text-link")}
            />
            <span className="min-w-0">{text}</span>
          </li>
        ))}
      </ul>
    </DetailRow>
  );
}
