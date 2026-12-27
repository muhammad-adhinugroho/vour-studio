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
  suitableFor,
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
  suitableFor?: string;
  amount: number;
  minimum?: boolean;
  period?: string;
  notes: string[];
  action?: ReactNode;
  features: readonly string[];
  recommended?: boolean;
  heading?: "h3" | "h4";
  /** Underlined buttons below the main action. */
  children?: ReactNode;
}) {
  return (
    <article
      data-package={id}
      data-price={id && amount}
      data-mode={mode}
      className={cn(
        "@container-normal relative grid min-w-0 grid-rows-[auto_auto_1fr] tablet:row-span-3 tablet:grid-rows-subgrid gap-y-0 rounded-card border px-field py-6 numeric tablet:px-card",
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
      <div className="mt-actions grid content-start gap-label text-help text-text-secondary">
        <p>{audience}</p>
        {suitableFor && <p>Cocok untuk: {suitableFor}</p>}
      </div>
      <div className="flex min-w-0 flex-col">
        <div className="@container mt-glyph">
          <p className="text-help text-text-secondary tablet:min-h-[1lh]">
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
        <ul role="list" className="mt-glyph grid gap-field">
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
          <div className="mt-auto pt-6">
            <div className="@container grid gap-actions [&>a]:px-label @max-[14.5rem]:[&>a]:text-help">
              {action}
              {children}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
