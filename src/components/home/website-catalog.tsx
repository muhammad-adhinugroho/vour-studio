import styles from "./catalog.module.css";
import Link from "next/link";
import { CalendarDays, PencilRuler, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DetailsDialog } from "@/components/ui/dialog";
import {
  studentPackages,
  websitePackages,
  websiteTerms,
} from "@/config/pricing";
import { estimate, lowestPrice } from "@/lib/pricing";
import { BundleOffer, CareCatalog } from "./bundling-catalog";
import { laterPaymentLabel } from "./cost-breakdown";
import { CustomCatalog } from "./custom-catalog";
import { OrderArea } from "./order-dialog";
import { OrderLink } from "./order-link";
import { PriceCarousel } from "@/components/shared/price-carousel";
import { PriceCard } from "@/components/shared/price-card";
import { SectionHeader } from "@/components/shared/section-header";
import { PriceBlock } from "./price-block";
import { Facts, PriceSummary } from "./package-summary";
import { DetailRow, Scope } from "./scope";
import { cn } from "@/lib/utils";

type Package = (typeof websitePackages)[number];

/** Audience, two highlights and a concept project of the same kind. */
const summaries: Record<
  Package["id"],
  { audience: string; features: [string, string]; example?: string }
> = {
  "landing-page": {
    audience: "Untuk promosi satu produk atau acara.",
    features: ["1 halaman dengan 6 bagian", "Formulir langsung ke WhatsApp"],
    example: "rona-coffee",
  },
  "personal-portfolio": {
    audience: "Untuk pekerja lepas yang ingin memamerkan karya.",
    features: [
      "3 halaman dengan 10 karya",
      "Galeri dengan filter dan detail karya",
    ],
  },
  "company-profile": {
    audience: "Untuk perusahaan yang ingin mengenalkan layanan dan tim.",
    features: ["5 halaman fleksibel", "Galeri proyek dan peta lokasi"],
    example: "arunika-living",
  },
  "katalog-produk": {
    audience: "Untuk toko yang menerima pesanan lewat WhatsApp.",
    features: ["30 produk dalam 5 kategori", "Pesan berisi produk dan varian"],
    example: "nusa-goods",
  },
  "booking-reservasi": {
    audience: "Untuk usaha yang menerima janji temu.",
    features: ["10 layanan dalam 1 kalender", "Pemeriksaan jadwal bentrok"],
    example: "ruang-barber",
  },
  "toko-online": {
    audience: "Untuk toko yang mengelola pembayaran dan stok online.",
    features: ["50 produk dengan varian", "Midtrans dan pelacakan RajaOngkir"],
    example: "forma-supply",
  },
};

function WebsiteCard({ item }: { item: Package }) {
  const { audience, features, example } = summaries[item.id];
  const { total, developmentDP, laterPayments } = estimate({
    mode: "service",
    serviceId: item.id,
  });
  const days = `${item.workingDays.join("–")} hari kerja`;
  return (
    <PriceCard
      id={item.id}
      name={item.name}
      audience={audience}
      amount={total}
      recommended={item.recommended}
      notes={[`Selesai ${days}`]}
      action={
        <OrderLink service={item.id} className="w-full">
          Pesan {item.name}
        </OrderLink>
      }
      features={[
        ...features,
        `Revisi minor ${item.minorRevisions}x, garansi ${item.warrantyDays} hari`,
      ]}
    >
      <div className="flex flex-wrap justify-center gap-x-actions @min-[14.5rem]:gap-x-glyph">
        <DetailsDialog
          name={item.name}
          eyebrow="Rincian paket"
          footer={
            <OrderLink service={item.id} variant="blue" className="w-full">
              Pesan {item.name}
            </OrderLink>
          }
        >
          <div className="grid gap-glyph numeric">
            <PriceSummary
              label="Total jasa"
              amount={total}
              payments={[
                ["DP di awal", developmentDP],
                ...laterPayments.map(
                  (amount, index) =>
                    [
                      laterPaymentLabel(index, laterPayments.length),
                      amount,
                    ] as const,
                ),
              ]}
            />
            <Facts
              items={[
                [CalendarDays, "Pengerjaan", days],
                [PencilRuler, "Revisi minor", `${item.minorRevisions}x`],
                [ShieldCheck, "Garansi", `${item.warrantyDays} hari kalender`],
              ]}
            />
            <Scope title="Fitur paket" items={item.included} />
            <Scope
              title="Termasuk di semua paket"
              items={websiteTerms.included}
            />
            <Scope
              excluded
              title="Di luar paket"
              items={[...item.excluded, ...websiteTerms.excluded]}
            />
            <DetailRow title="Pembayaran">
              <div className="grid gap-actions text-text-secondary">
                <p>{websiteTerms.payment}</p>
                <p>
                  Jika kamu memilih Care, biaya perawatan dibayar penuh di muka.
                </p>
              </div>
            </DetailRow>
          </div>
        </DetailsDialog>
        {example && (
          <Button asChild variant="underline">
            <Link href={`/projects/${example}`}>
              <span>
                Lihat konsep<span className="sr-only"> {item.name}</span>
              </span>
            </Link>
          </Button>
        )}
      </div>
    </PriceCard>
  );
}

/** One page of prices in buying order: build, then maintain. */
export function WebsiteCatalog() {
  return (
    <section id="harga" className={cn("mt-section", styles.catalog)}>
      <SectionHeader
        title="Layanan dan harga"
        intro="Pilih paket dan lihat rincian pembayaran. Kamu bisa menambahkan Care untuk perawatan setelah website diluncurkan."
      />
      <OrderArea>
        <PriceBlock
          id="harga-website"
          title="Paket website"
          intro="Harga jasa untuk website yang memakai template sesuai brand kamu."
        >
          <PriceCarousel
            label="Paket website"
            names={websitePackages.map((item) => item.name)}
            className="desktop:grid-cols-3"
          >
            {websitePackages.map((item) => (
              <WebsiteCard key={item.id} item={item} />
            ))}
          </PriceCarousel>
        </PriceBlock>
        <CustomCatalog />
        <CareCatalog />
        <BundleOffer />
      </OrderArea>
      <aside
        data-enter
        className="inverse mt-gutter flex flex-col items-start gap-group rounded-card p-card tablet:flex-row tablet:items-center tablet:justify-between"
      >
        <div>
          <h3>Student Pack</h3>
          <p className="mt-label text-text-inverse-secondary">
            Belajar membuat aplikasi dengan template dan pendampingan.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-field desktop:flex-row desktop:items-center desktop:gap-group">
          <p className="numeric">Mulai {lowestPrice(studentPackages)}</p>
          <Button asChild variant="white">
            <Link href="/student-pack">Lihat Student Pack</Link>
          </Button>
        </div>
      </aside>
    </section>
  );
}
