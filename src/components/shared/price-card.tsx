import { BadgeCheck, Star } from "lucide-react";
import type { ReactNode } from "react";
import { formatRupiah } from "@/lib/pricing";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** Name, audience, price, what is included, then the actions on one shared bottom edge. */
export function PriceCard({
  id,
  mode,
  name,
  audience,
  amount,
  minimum = false,
  period,
  notes,
  action,
  features,
  recommended = false,
  heading: Heading = "h4",
  children,
}: {
  id?: string;
  mode?: string;
  name: string;
  audience: string;
  amount: number;
  minimum?: boolean;
  period?: string;
  notes: string[];
  action?: ReactNode;
  features: readonly string[];
  recommended?: boolean;
  heading?: "h3" | "h4";
  /** Outline buttons below the main action. */
  children?: ReactNode;
}) {
  return (
    <article
      data-package={id}
      data-price={id && amount}
      data-mode={mode}
      className={cn(
        "@container-normal relative row-span-3 grid min-w-0 grid-rows-subgrid gap-y-0 rounded-card border px-card py-10 numeric",
        recommended
          ? "card-blue border-transparent"
          : "border-separator bg-canvas",
      )}
    >
      <div>
        {recommended && (
          // Our advice, not a sales claim.
          <Badge
            variant="recommended"
            className="mb-field w-fit tablet:absolute tablet:top-0 tablet:left-1/2 tablet:mb-0 tablet:-translate-1/2"
          >
            <Star aria-hidden size={14} fill="currentColor" />
            Rekomendasi
          </Badge>
        )}
        <Heading className="font-heading text-package">{name}</Heading>
      </div>
      <p className="mt-actions text-help text-text-secondary">{audience}</p>
      <div className="flex min-w-0 flex-col">
        <div className="@container mt-group">
          <p className="min-h-[1lh] text-help text-text-secondary">
            {minimum && "Mulai "}
          </p>
          <p
            className={cn(
              "price mt-1",
              period && "text-[clamp(1.5rem,11cqi,3rem)]",
            )}
          >
            {formatRupiah(amount)}
            {period && (
              <span className="font-sans text-help tracking-normal">
                {period}
              </span>
            )}
          </p>
          {notes.map((note) => (
            <p key={note} className="mt-label text-help">
              {note}
            </p>
          ))}
        </div>
        <ul role="list" className="mt-group grid gap-field">
          {features.map((text) => (
            <li key={text} className="flex gap-actions">
              <BadgeCheck
                aria-hidden
                size={20}
                strokeWidth={1.75}
                className="mt-0.5 text-text-secondary"
              />
              <span className="min-w-0">{text}</span>
            </li>
          ))}
        </ul>
        {(action || children) && (
          <div className="mt-auto pt-10">
            <div className="grid gap-actions">
              {action}
              {children}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
