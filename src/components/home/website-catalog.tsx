import styles from "./catalog.module.css";
import Link from "next/link";
import { CalendarDays, PencilRuler, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DetailsDialog } from "@/components/ui/dialog";
import {
  studentPackages,
  websitePackages,
  websiteTerms,
  type WebsitePackage,
} from "@/config/pricing";
import { estimate, lowestPrice } from "@/lib/pricing";
import { BundleOffer } from "./bundling-catalog";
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

/** Audience, card highlights and a live website of the same kind. */
const summaries: Record<
  Package["id"],
  {
    audience: string;
    suitableFor?: string;
    features: readonly string[];
    example?: { name: string; href: string };
  }
> = {
  "landing-page": {
    audience:
      "Halaman promosi satu halaman untuk campaign, produk, atau event. Didesain untuk konversi tinggi dengan animasi modern dan form lead capture.",
    suitableFor: "Campaign iklan, launching produk, event, jasa personal",
    features: [
      "1 halaman full (maksimal 8 section)",
      "Gratis domain .my.id / .biz.id",
      "Gratis hosting 1 tahun",
      "Integrasi tombol WhatsApp CTA & formulir kontak",
      "Dukungan pemeliharaan 1 bulan",
      "Revisi sampai sesuai",
    ],
    example: {
      name: "GoTravel",
      href: "https://gotravel-landing-page.vercel.app",
    },
  },
  "personal-portfolio": {
    audience:
      "Tampilkan karya terbaik Anda dengan website portfolio yang elegan dan profesional.",
    suitableFor: "Freelancer, desainer, fotografer, arsitek, kreator konten",
    features: [
      "3 halaman utama: Home, Projects/Karya, & Contact",
      "Tombol Unduh CV (PDF)",
      "Gratis domain .com 1 tahun",
      "Gratis hosting 1 tahun & SSL gratis",
      "Integrasi tombol WhatsApp CTA & formulir kontak",
      "Desain responsif (mobile & desktop) + SEO dasar",
      "Dukungan pemeliharaan 1 bulan",
    ],
    example: { name: "Adhi Nugroho", href: "https://adhinugroho.tech" },
  },
  "company-profile": {
    audience:
      "Bangun kesan profesional perusahaan dengan website yang informatif dan mudah dikelola. Dilengkapi CMS agar konten bisa diedit sendiri tanpa coding.",
    suitableFor: "Perusahaan, CV/PT, UMKM, kontraktor, jasa logistik",
    features: [
      "Hingga 7–8 halaman utama (Home, Tentang Kami, Layanan, Produk, Berita, Galeri, & Kontak) + halaman detail otomatis dari CMS",
      "Sistem CMS dinamis (Berita, Produk, atau Layanan — maks. 2–3 modul CRUD)",
      "Gratis domain .com 1 tahun",
      "Gratis hosting 1 tahun & SSL gratis",
      "Gratis email bisnis (hingga 3–5 akun @namaperusahaan.com)",
      "Embed Google Maps lokasi kantor, tombol WhatsApp CTA, formulir kontak, & tautan media sosial",
      "Desain responsif (mobile & desktop) + SEO dasar",
      "Dukungan pemeliharaan 2 bulan",
    ],
    example: {
      name: "Agency AI",
      href: "https://agency-ai-six-black.vercel.app",
    },
  },
  "toko-online": {
    audience: "Untuk toko yang mengelola pembayaran dan stok online.",
    features: ["50 produk dengan varian", "Midtrans dan pelacakan RajaOngkir"],
  },
};

function WebsiteCard({ item }: { item: Package }) {
  const pkg: WebsitePackage = item;
  const { audience, suitableFor, features, example } = summaries[item.id];
  const { total, developmentDP, laterPayments } = estimate({
    mode: "service",
    serviceId: item.id,
  });
  const days =
    pkg.workingDaysLabel ?? `${pkg.workingDays.join("–")} hari kerja`;
  const cardFeatures =
    pkg.revisionsLabel || pkg.supportLabel
      ? features
      : [
          ...features,
          `Revisi minor ${pkg.minorRevisions}x, garansi ${pkg.warrantyDays} hari`,
        ];
  const excludedItems = [
    ...pkg.excluded,
    ...(pkg.includesInitialInfrastructure
      ? []
      : [websiteTerms.clientHostingExcluded]),
    ...websiteTerms.excluded,
  ];
  return (
    <PriceCard
      id={item.id}
      name={item.name}
      audience={audience}
      suitableFor={suitableFor}
      amount={total}
      recommended={item.recommended}
      notes={[
        pkg.workingDaysLabel ? `Waktu pengerjaan ${days}` : `Selesai ${days}`,
      ]}
      action={
        <OrderLink service={item.id} className="w-full">
          Pesan {item.name}
        </OrderLink>
      }
      features={cardFeatures}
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
                pkg.revisionsLabel
                  ? [PencilRuler, "Revisi", pkg.revisionsLabel]
                  : [PencilRuler, "Revisi minor", `${pkg.minorRevisions}x`],
                pkg.supportLabel
                  ? [ShieldCheck, "Pemeliharaan", pkg.supportLabel]
                  : [
                      ShieldCheck,
                      "Garansi",
                      `${pkg.warrantyDays} hari kalender`,
                    ],
              ]}
            />
            <Scope title="Fitur paket" items={pkg.included} />
            <Scope
              title="Termasuk di semua paket"
              items={websiteTerms.included}
            />
            <Scope excluded title="Di luar paket" items={excludedItems} />
            <DetailRow title="Pembayaran">
              <div className="grid gap-actions text-text-secondary">
                <p>{websiteTerms.payment}</p>
                {pkg.hostingNote && <p>{pkg.hostingNote}</p>}
                <p>
                  Jika kamu memilih Care, biaya perawatan dibayar penuh di muka.
                </p>
              </div>
            </DetailRow>
          </div>
        </DetailsDialog>
        {example && (
          <Button asChild variant="underline">
            <a href={example.href} target="_blank" rel="noopener">
              <span>
                Lihat konsep
                <span className="sr-only">
                  {" "}
                  {item.name}, contoh website {example.name} di tab baru
                </span>
              </span>
            </a>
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
        intro="Setiap paket punya rincian cakupan dan jadwal pembayaran. Perawatan Care bisa kamu tambahkan saat memesan."
      />
      <OrderArea>
        <PriceBlock
          id="harga-website"
          title="Paket website"
          intro="Harga jasa pembuatan. Template kami sesuaikan dengan brand kamu."
        >
          <PriceCarousel
            label="Paket website"
            names={websitePackages.map((item) => item.name)}
            className="desktop:grid-cols-4"
          >
            {websitePackages.map((item) => (
              <WebsiteCard key={item.id} item={item} />
            ))}
          </PriceCarousel>
          {websitePackages
            .filter(
              (item): item is Package & { hostingNote: string } =>
                "hostingNote" in item && Boolean(item.hostingNote),
            )
            .map((item) => (
              <p
                key={item.id}
                className="mt-field max-w-article text-help text-text-secondary"
              >
                <strong className="font-medium text-text">
                  Ketentuan {item.name}:
                </strong>{" "}
                {item.hostingNote}
              </p>
            ))}
        </PriceBlock>
        <CustomCatalog />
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
