import { annualRates } from "@/config/infrastructure";
import { estimate, formatRupiah } from "@/lib/pricing";

export function WebsitePrice({
  service,
  field,
}: {
  service: string;
  field: "service" | "domain" | "hosting" | "total" | "renewal";
}) {
  const example = estimate({
    serviceId: service,
    mode: "online",
    hosting: "none",
    ownsDomain: false,
  });
  const amounts = {
    service: example.service.price,
    domain: annualRates.domain,
    hosting: annualRates.hosting[example.requiredHosting].price,
    total: example.total,
    renewal: example.annualRenewal,
  };
  return (
    <span className="numeric whitespace-nowrap">
      {formatRupiah(amounts[field])}
    </span>
  );
}
