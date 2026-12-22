import type { websitePackages } from "@/config/pricing";
import { estimate, formatRupiah } from "@/lib/pricing";

export function WebsitePrice({
  service,
}: {
  service: (typeof websitePackages)[number]["id"];
}) {
  const result = estimate({ serviceId: service, mode: "service" });
  return (
    <span className="numeric whitespace-nowrap">
      {formatRupiah(result.total)}
    </span>
  );
}
