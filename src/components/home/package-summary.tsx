import type { LucideIcon } from "lucide-react";
import { formatRupiah } from "@/lib/pricing";

/** The price of a package and, when it is fixed, how its payments divide it. */
export function PriceSummary({
  label,
  amount,
  payments = [],
  note,
}: {
  label: string;
  amount: number;
  payments?: readonly (readonly [label: string, amount: number])[];
  note?: string;
}) {
  return (
    <div className="on-blue rounded-card p-glyph numeric tablet:p-card">
      <div className="@container">
        <p className="text-help text-text-inverse-secondary">{label}</p>
        <p className="price mt-1">{formatRupiah(amount)}</p>
      </div>
      {payments.length > 0 && (
        <>
          <div aria-hidden className="mt-glyph flex gap-1">
            {payments.map(([name, part], index) => (
              <span
                key={name}
                style={{ flexGrow: part }}
                className={
                  index
                    ? "h-2 rounded-button bg-separator-inverse"
                    : "h-2 rounded-button bg-canvas"
                }
              />
            ))}
          </div>
          <dl className="mt-actions grid gap-label tablet:flex tablet:gap-1">
            {payments.map(([name, part]) => (
              <div
                key={name}
                style={{ flexGrow: part }}
                className="flex flex-wrap items-baseline justify-between gap-x-label tablet:block tablet:basis-0"
              >
                <dt className="text-help text-text-inverse-secondary">
                  {name}, {Math.round((part / amount) * 100)}%
                </dt>
                <dd className="whitespace-nowrap">{formatRupiah(part)}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      {note && (
        <p className="mt-field text-help text-text-inverse-secondary">{note}</p>
      )}
    </div>
  );
}

/** Time, revisions and guarantee at a glance. */
export function Facts({
  items,
}: {
  items: readonly (readonly [LucideIcon, label: string, value: string])[];
}) {
  return (
    <dl className="grid gap-actions tablet:auto-cols-fr tablet:grid-flow-col tablet:gap-field">
      {items.map(([Icon, label, value]) => (
        <div
          key={label}
          className="flex min-w-0 items-center justify-between gap-field tablet:block"
        >
          <dt className="flex items-center gap-actions text-help text-text-secondary tablet:block">
            <Icon
              aria-hidden
              size={24}
              strokeWidth={1.75}
              className="text-link tablet:mb-label"
            />
            {label}
          </dt>
          <dd className="text-end tablet:text-start">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
