import {
  bundleDiscountPercent,
  defaultBundleMonths,
  promoRatesApproved,
} from "@/config/maintenance";
import { websitePackages } from "@/config/pricing";
import { OrderLink } from "./order-link";
import { PriceBlock } from "./price-block";

// Care follows the recommended website, so the two never disagree.
const recommendedWebsite =
  websitePackages.find((item) => item.recommended) ?? websitePackages[0];

/** Website and care together. Rates stay hidden until the owner approves them. */
export function BundleOffer() {
  const website = recommendedWebsite;
  const durations = Object.entries(bundleDiscountPercent);
  return (
    <PriceBlock
      id="paket-hemat"
      title="Paket Hemat"
      intro="Pesan website sekaligus perawatannya untuk 3, 6, atau 12 bulan."
    >
      <article
        data-mode="bundle"
        data-package={website.id}
        className="flex flex-col gap-group rounded-card border border-separator px-card py-6 numeric desktop:flex-row desktop:items-center desktop:justify-between"
      >
        <ul
          role="list"
          className="grid flex-1 gap-field tablet:grid-cols-3 desktop:max-w-[48rem]"
        >
          {durations.map(([months, percent]) => (
            <li key={months}>
              <p className="font-heading text-package">Care {months} bulan</p>
              <p className="mt-label text-help text-text-secondary">
                {promoRatesApproved
                  ? `Diskon jasa website ${percent}%`
                  : "Harga paket lewat penawaran"}
              </p>
            </li>
          ))}
        </ul>
        <OrderLink
          service={website.id}
          withCare
          choose
          context={{
            type: "bundle",
            input: {
              serviceId: website.id,
              careId: website.minimumCare,
              months: defaultBundleMonths,
            },
          }}
          className="shrink-0 px-label max-tablet:text-help"
        >
          {promoRatesApproved ? "Susun Paket Hemat" : "Minta penawaran paket"}
        </OrderLink>
      </article>
    </PriceBlock>
  );
}
