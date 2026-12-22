import styles from "./catalog.module.css";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  studentPackages,
  websitePackages,
  websiteTerms,
} from "@/config/pricing";
import { estimate, formatRupiah } from "@/lib/pricing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { CustomCatalog } from "./custom-catalog";
import { PackageDetails } from "./package-details";
import { PricingTabs } from "./pricing-tabs";

type Package = (typeof websitePackages)[number];

const summaries: Record<Package["id"], [string, string]> = {
  "landing-page": [
    "Untuk promosi satu produk atau acara.",
    "Formulir langsung ke WhatsApp",
  ],
  "personal-portfolio": [
    "Untuk pekerja lepas yang ingin memamerkan karya.",
    "Galeri dengan filter dan detail karya",
  ],
  "company-profile": [
    "Untuk perusahaan yang ingin mengenalkan layanan dan tim.",
    "Galeri proyek dan peta lokasi",
  ],
  "katalog-produk": [
    "Untuk toko yang menerima pesanan lewat WhatsApp.",
    "Pesan berisi produk dan varian pilihan",
  ],
  "booking-reservasi": [
    "Untuk usaha yang menerima janji temu.",
    "Pemeriksaan jadwal yang bentrok",
  ],
  "toko-online": [
    "Untuk toko yang mengelola pembayaran dan stok online.",
    "Midtrans dan pelacakan RajaOngkir",
  ],
};

function PackageChat({ item }: { item: Package }) {
  const chat = buildWhatsAppLink({ type: "website", serviceId: item.id });
  return chat.href ? (
    <Button variant="secondary" asChild className="w-full">
      <a href={chat.href}>
        Chat via WhatsApp<span className="sr-only"> {item.name}</span>
        <ArrowUpRight aria-hidden />
      </a>
    </Button>
  ) : (
    <details>
      <Button variant="secondary" asChild className="w-full">
        <summary className="list-none [&::-webkit-details-marker]:hidden">
          <MessageCircle aria-hidden /> Pratinjau pesan
          <span className="sr-only"> {item.name}</span>
        </summary>
      </Button>
      <p className="mt-field numeric">{chat.message}</p>
    </details>
  );
}

function Scope({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-label list-disc space-y-label ps-5 text-text-muted">
        {items.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
    </div>
  );
}

function WebsiteCard({ item }: { item: Package }) {
  const [audience, feature] = summaries[item.id];
  const { total, developmentDP, dueAtStart, laterPayments } = estimate({
    mode: "service",
    serviceId: item.id,
  });
  const payments: [string, number][] = [
    ["Total jasa", total],
    ["DP jasa", developmentDP],
    ["Dibayar di awal", dueAtStart],
  ];
  laterPayments.forEach((amount, index) => {
    const final = index === laterPayments.length - 1;
    payments.push([final ? "Pelunasan" : "Termin kedua", amount]);
  });
  const action = <PackageChat item={item} />;
  return (
    <Card className="@container-normal row-span-2 grid grid-rows-subgrid gap-y-0">
      <article
        data-package={item.id}
        data-price={total}
        className="row-span-2 grid grid-rows-subgrid gap-y-0 numeric"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-label">
            <h3 className="text-package">{item.name}</h3>
            {item.recommended && (
              <span className="rounded-pill bg-action px-3 py-1 text-help text-text-on-action">
                Rekomendasi
              </span>
            )}
          </div>
          <p className="mt-label text-text-muted">{audience}</p>
        </div>
        <div className="@container flex min-w-0 flex-col">
          <p className="price mt-group">{formatRupiah(total)}</p>
          <p className="text-help text-text-muted">Biaya jasa per proyek</p>
          <p className="my-glyph">{feature}</p>
          <dl className="mt-auto space-y-label border-t border-separator pt-field text-help">
            <div className="flex flex-wrap justify-between gap-label">
              <dt>Pengerjaan</dt>
              <dd>{item.workingDays.join("–")} hari kerja</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-label">
              <dt>Revisi minor</dt>
              <dd>{item.minorRevisions} putaran</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-label">
              <dt>Garansi</dt>
              <dd>{item.warrantyDays} hari kalender</dd>
            </div>
          </dl>
          <PackageDetails name={item.name} action={action}>
            <div className="grid gap-glyph py-glyph numeric">
              <dl className="grid gap-label">
                {payments.map(([label, amount]) => (
                  <div
                    key={label}
                    className="flex flex-wrap justify-between gap-label"
                  >
                    <dt>{label}</dt>
                    <dd className="font-semibold">{formatRupiah(amount)}</dd>
                  </div>
                ))}
              </dl>
              <p>{websiteTerms.payment}</p>
              <p>
                Domain, hosting, dan perawatan terpisah dari jasa pembuatan.
                Jika dipilih, biayanya dibayar penuh di muka.
              </p>
              <Scope title="Kuota awal" items={item.initialQuota} />
              <Scope title="Fitur paket" items={item.included} />
              <Scope
                title="Termasuk di semua paket"
                items={websiteTerms.included}
              />
              <Scope
                title="Di luar paket"
                items={[...item.excluded, ...websiteTerms.excluded]}
              />
            </div>
          </PackageDetails>
          {action}
        </div>
      </article>
    </Card>
  );
}

export function WebsiteCatalog() {
  return (
    <section id="harga" className={`mt-section ${styles.catalog}`}>
      <h2 className="mb-intro">Layanan dan harga</h2>
      <PricingTabs custom={<CustomCatalog />}>
        <div className="grid gap-gutter tablet:grid-cols-2 desktop:grid-cols-3">
          {websitePackages.map((item) => (
            <WebsiteCard key={item.id} item={item} />
          ))}
        </div>
      </PricingTabs>
      <aside className="inverse mt-group flex flex-col items-start gap-group rounded-card p-card tablet:flex-row tablet:items-center tablet:justify-between">
        <div>
          <h3>Student Pack</h3>
          <p className="mt-label">
            Belajar membuat aplikasi dengan template dan pendampingan.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-field desktop:flex-row desktop:items-center desktop:gap-group">
          <p className="numeric font-semibold">
            Mulai{" "}
            {formatRupiah(
              Math.min(...studentPackages.map((item) => item.price)),
            )}
          </p>
          <Button asChild variant="inverse">
            <Link href="/student-pack">
              Lihat Student Pack <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </aside>
    </section>
  );
}
