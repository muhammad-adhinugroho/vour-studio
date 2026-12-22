import { formatRupiah } from "@/lib/pricing";
import type { estimateOrder } from "@/lib/order";
import { cn } from "@/lib/utils";

type Result = ReturnType<typeof estimateOrder>;

export function price(amount: number, minimum = false) {
  return (minimum ? "Mulai " : "") + formatRupiah(amount);
}

export function laterPaymentLabel(index: number, count: number) {
  return index === count - 1 ? "Pelunasan" : "Termin kedua";
}

export function Cost({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap justify-between gap-x-field gap-y-1",
        strong && "text-control",
      )}
    >
      <dt className={strong ? "" : "text-text-secondary"}>{label}</dt>
      <dd className="ms-auto whitespace-nowrap">{value}</dd>
    </div>
  );
}

export function CostBreakdown({ result }: { result: Result }) {
  const { care, laterPayments } = result;
  const minimum = result.kind === "from";
  return (
    <dl className="grid gap-label numeric">
      <Cost label="Jasa pembuatan" value={price(result.service.price)} />
      {result.discount > 0 && (
        <Cost label="Diskon jasa" value={"−" + price(result.discount)} />
      )}
      {care && (
        <Cost
          label={`Care ${care.name} ${care.months} bulan`}
          value={price(result.prepaidCare, care.kind === "from")}
        />
      )}
      <div className="my-1 border-t border-separator" />
      <Cost
        strong
        label={care ? "Total paket" : "Total jasa"}
        value={
          result.total === null
            ? "Menunggu penawaran"
            : price(result.total, minimum)
        }
      />
      {result.developmentDP !== null && (
        <Cost label="DP jasa" value={price(result.developmentDP)} />
      )}
      {result.dueAtStart !== null && (
        <Cost
          label="Dibayar di awal"
          value={price(result.dueAtStart, minimum)}
        />
      )}
      {laterPayments.map((amount, index) => (
        <Cost
          key={index}
          label={laterPaymentLabel(index, laterPayments.length)}
          value={price(amount)}
        />
      ))}
    </dl>
  );
}
