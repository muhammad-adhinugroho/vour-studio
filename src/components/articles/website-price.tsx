import type { customPackages, websitePackages } from "@/config/pricing";
import { estimate, formatRupiah } from "@/lib/pricing";

export function WebsitePrice({
  service,
}: {
  service:
    | (typeof websitePackages)[number]["id"]
    | (typeof customPackages)[number]["id"];
}) {
  const result = estimate({ serviceId: service, mode: "service" });
  if (result.total === null) return null;
  return (
    <span className="numeric whitespace-nowrap">
      {result.kind === "from"
        ? `mulai ${formatRupiah(result.total)}`
        : formatRupiah(result.total)}
    </span>
  );
}
