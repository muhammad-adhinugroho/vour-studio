import { Disclosure } from "@/components/ui/disclosure";
import { ChatLink } from "@/components/shared/chat-link";
import { Button } from "@/components/ui/button";
import {
  bundleDiscountPercent,
  carePlans,
  careTerms,
  defaultBundleMonths,
  promoRatesApproved,
} from "@/config/maintenance";
import { websitePackages } from "@/config/pricing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { OrderLink } from "./order-link";
import { PriceCarousel } from "@/components/shared/price-carousel";
import { PriceCard } from "@/components/shared/price-card";
import { PriceBlock } from "./price-block";

// Care follows the recommended website, so the two never disagree.
const recommendedWebsite =
  websitePackages.find((item) => item.recommended) ?? websitePackages[0];

const careAudience = {
  basic: "Untuk landing page dan portfolio yang jarang berubah.",
  business: "Untuk company profile dan katalog yang rutin diperbarui.",
  pro: "Untuk booking dan toko online dengan server dan database.",
  custom: "Untuk web app, PWA, dan aplikasi mobile.",
};

/** Monthly care for a website that already runs. */
export function CareCatalog() {
  return (
    <PriceBlock
      id="maintenance"
      title="Perawatan setelah online"
      intro="Care menjaga website tetap aman dan diperbarui. Tersedia untuk website yang sudah berjalan."
    >
      <PriceCarousel
        label="Perawatan setelah online"
        names={carePlans.map((item) => "Care " + item.name)}
        className="desktop:grid-cols-4"
      >
        {carePlans.map((plan, index) => {
          const chat = buildWhatsAppLink({
            type: "maintenance",
            serviceId: websitePackages[0].id,
            careId: plan.id,
            system: plan.id === "custom" ? "aplikasi saya" : "website saya",
          });
          // Each tier repeats the one below it, so only the additions are listed.
          const below = carePlans[index - 1];
          return (
            <PriceCard
              key={plan.id}
              name={"Care " + plan.name}
              audience={careAudience[plan.id]}
              amount={plan.monthly}
              minimum={plan.kind === "from"}
              period="/bulan"
              notes={[]}
              recommended={plan.id === recommendedWebsite.minimumCare}
              action={
                <Button asChild className="w-full px-actions">
                  <ChatLink chat={chat}>Pilih Care {plan.name}</ChatLink>
                </Button>
              }
              features={[
                ...(below ? [`Semua cakupan ${below.name}`] : []),
                ...plan.included.slice(below?.included.length ?? 0),
              ]}
            />
          );
        })}
      </PriceCarousel>
      <Disclosure
        summary="Ketentuan Care"
        className="mt-field max-w-article"
        summaryClassName="text-link"
      >
        <ul className="list-disc space-y-label ps-5 text-text-secondary">
          {careTerms.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </Disclosure>
    </PriceBlock>
  );
}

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
