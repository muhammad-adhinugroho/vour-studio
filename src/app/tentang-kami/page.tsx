import { Breadcrumbs } from "@/components/seo";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowRight,
  AppWindow,
  Check,
  ChartLine,
  Clock,
  Database,
  Globe,
  MapPin,
  PanelsTopLeft,
  RefreshCw,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { FinalCallToAction } from "@/components/home/final-call";
import { FloatingChat } from "@/components/shared/floating-chat";
import { RouteMap } from "@/components/home/route-map";
import { Technologies } from "@/components/home/technologies";
import { Container } from "@/components/ui/container";
import { carePlans } from "@/config/maintenance";
import { customPackages, websitePackages } from "@/config/pricing";
import { technologies } from "@/config/technologies";
import { formatRupiah, lowestPrice } from "@/lib/pricing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { StudioIllustration } from "./illustration";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata(
  "/tentang-kami",
  "Kenali cara vourdev merancang website dan aplikasi untuk UMKM, startup, dan perusahaan, dari konsultasi hingga serah terima.",
);

const facts = [
  [Users, "Kami melayani", "UMKM, startup, perusahaan"],
  [PanelsTopLeft, "Bidang", "Website, aplikasi web, Android"],
  [MapPin, "Lokasi", "Indonesia, zona waktu WIB"],
  [Clock, "Respons awal", "Maksimal 1 hari kerja"],
] as const;

const services = [
  {
    icon: PanelsTopLeft,
    title: "Pembuatan website",
    description:
      "Landing page, portfolio, company profile, katalog, reservasi, dan toko online.",
    price: `Mulai ${lowestPrice(websitePackages)}`,
    href: "/#harga-website",
  },
  {
    icon: AppWindow,
    title: "Website dan aplikasi custom",
    description:
      "Desain dari nol, aplikasi web, PWA, dan aplikasi Android sesuai alur kerjamu.",
    price: `Mulai ${lowestPrice(customPackages)}`,
    href: "/#harga-custom",
  },
  {
    icon: ShieldCheck,
    title: "Perawatan Care",
    description:
      "Pemantauan, backup, perbaikan error ringan, dan pembaruan teks serta gambar.",
    price: `Mulai ${formatRupiah(carePlans[0].monthly)}/bulan`,
    href: "/#maintenance",
  },
];

const owned = [
  [Globe, "Domain"],
  [Database, "Data dan konten"],
  [ChartLine, "Akun analytics"],
] as const;

const care = [
  [ShieldCheck, "Sertifikat SSL", "Dicek"],
  [Database, "Backup website", "Dibuatkan"],
  [Wrench, "Error ringan", "Diperbaiki"],
  [RefreshCw, "Teks dan gambar", "Diperbarui"],
] as const;

const standards = [
  [
    "Mulai dari cara kamu bekerja",
    "Kalau kamu menerima pesanan lewat WhatsApp, kami bisa menghubungkan katalog langsung ke chat.",
  ],
  [
    "Biaya dirinci sejak awal",
    "Penawaran merinci jasa pembuatan, termin, revisi, dan perawatan yang kamu pilih.",
  ],
  [
    "Diuji di HP, tablet, dan desktop",
    "Kamu juga mencoba sendiri alur pelanggan, misalnya dari memilih produk sampai mengirim pesanan.",
  ],
  [
    "SEO dasar dan analitik terpasang",
    "Kami menyiapkan judul dan deskripsi halaman, lalu menghubungkan Google Analytics dan Search Console.",
  ],
  [
    "Kesalahan kami tidak memotong revisi",
    "Jatah revisi hanya untuk masukanmu. Perbaikan terhadap spesifikasi tetap menjadi tanggungan kami.",
  ],
  [
    "Serah terima lengkap",
    "Setelah pelunasan, kamu menerima kode sumber, data, akses, dan file desain sesuai paket.",
  ],
];

const chip = "flex min-w-0 items-center gap-actions rounded-button p-actions";

export default function About() {
  return (
    <>
      <Container className="pt-group tablet:pt-intro">
        <header id="hero">
          <Breadcrumbs path="/tentang-kami" />
          <div className="on-blue page-grid items-center gap-y-group rounded-card p-card desktop:p-16 desktop:pb-28">
            <div className="col-span-full desktop:col-span-7">
              <p className="text-help text-text-inverse-secondary">
                Tentang vourdev
              </p>
              <h1 className="mt-actions text-section">
                Kami membuat website dan aplikasi untuk UMKM.
              </h1>
              <p className="mt-glyph max-w-description text-lead">
                Kami membantu pelangganmu melihat katalog, memesan produk, atau
                memilih jadwal. Untuk startup dan perusahaan, kami membangun
                sistem khusus sesuai alur kerjanya.
              </p>
            </div>
            <StudioIllustration className="col-span-full mx-auto w-full max-w-2xl tablet:mb-16 desktop:col-span-5 desktop:mb-8" />
          </div>
        </header>

        {/* A strip over the panel on desktop, a section of its own below that. */}
        <section
          aria-labelledby="sekilas"
          className="mt-section desktop:relative desktop:mx-16 desktop:-mt-12"
        >
          <h2 id="sekilas" className="desktop:sr-only">
            Sekilas vourdev
          </h2>
          <dl className="grid max-desktop:mt-group max-desktop:border-b max-desktop:border-separator tablet:grid-cols-2 tablet:gap-x-gutter desktop:grid-cols-[repeat(4,auto)] desktop:gap-0 desktop:divide-x desktop:divide-separator desktop:rounded-card desktop:border desktop:border-separator desktop:bg-canvas desktop:py-glyph desktop:text-[clamp(0.875rem,1.25vw,1rem)]">
            {facts.map(([Icon, label, value]) => (
              <div
                key={label}
                className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-field max-desktop:border-t max-desktop:border-separator max-desktop:py-field desktop:block desktop:px-5"
              >
                <dt className="contents text-help text-text-secondary desktop:block">
                  <span className="row-span-2 grid size-12 place-items-center rounded-button bg-surface-tint text-link desktop:hidden">
                    <Icon aria-hidden size={24} strokeWidth={1.75} />
                  </span>
                  <span className="text-text-secondary">{label}</span>
                </dt>
                <dd className="col-start-2 desktop:mt-1">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-section" aria-labelledby="layanan-kami">
          <h2 id="layanan-kami">Yang kami kerjakan</h2>
          <ul
            role="list"
            className="mt-intro grid gap-gutter tablet:grid-cols-2 desktop:grid-cols-3"
          >
            {services.map(({ icon: Icon, title, description, price, href }) => (
              <li key={title} className="min-w-0">
                <Link
                  href={href}
                  className="action-transition flex h-full flex-col rounded-card border border-separator p-glyph hover:border-action"
                >
                  <span className="grid size-target place-items-center rounded-button bg-surface-tint text-link">
                    <Icon aria-hidden size={24} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-glyph text-question">{title}</h3>
                  <p className="mt-label mb-glyph text-help text-text-secondary">
                    {description}
                  </p>
                  <p className="mt-auto flex items-center justify-between gap-label text-link numeric">
                    {price}
                    <ArrowRight aria-hidden size={20} />
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <RouteMap />

      <Container>
        <div className="mt-section grid gap-x-gutter gap-y-intro desktop:grid-cols-2">
          <section className="flex min-w-0 flex-col">
            <h2 className="text-feature">Aset tetap milikmu</h2>
            <p className="mt-actions max-w-description text-text-secondary">
              Kamu menyiapkan domain dan hosting sendiri. Data dan akun
              analytics tetap milikmu. Kami bekerja memakai akses yang kamu
              berikan.
            </p>
            <div className="mt-glyph grid flex-1 items-center gap-field rounded-card bg-surface p-glyph tablet:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              <div className="inverse rounded-card p-field">
                <h3 className="text-control">Atas namamu</h3>
                <ul role="list" className="mt-actions grid gap-label text-help">
                  {owned.map(([Icon, label]) => (
                    <li
                      key={label}
                      className={cn(chip, "bg-surface-inverse-raised")}
                    >
                      <Icon aria-hidden size={20} strokeWidth={1.75} />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="flex items-center justify-center gap-label text-help text-link tablet:flex-col">
                Memberi akses
                <ArrowRight
                  aria-hidden
                  size={20}
                  className="rotate-90 tablet:rotate-0"
                />
              </p>
              <div className="rounded-card border border-dashed border-action bg-canvas p-field">
                <h3 className="text-control">vourdev</h3>
                <p className="mt-label text-help text-text-secondary">
                  Akses kerja selama pengembangan dan perawatan.
                </p>
              </div>
            </div>
          </section>
          <section className="flex min-w-0 flex-col">
            <h2 className="text-feature">Tetap dirawat setelah online</h2>
            <p className="mt-actions max-w-description text-text-secondary">
              Dengan Care, kamu tidak perlu memantau sendiri. Pekerjaan ini
              termasuk mulai dari tingkat Basic.
            </p>
            <div className="mt-glyph flex flex-1 flex-col rounded-card bg-surface p-glyph">
              <div className="flex flex-1 flex-col rounded-card border border-separator bg-canvas">
                <div className="flex flex-wrap items-baseline justify-between gap-x-field border-b border-separator px-field py-actions numeric">
                  <h3 className="text-control">Care {carePlans[0].name}</h3>
                  <p className="text-help text-link">
                    {formatRupiah(carePlans[0].monthly)}/bulan
                  </p>
                </div>
                <ul
                  role="list"
                  className="grid flex-1 divide-y divide-separator px-field text-help"
                >
                  {care.map(([Icon, label, result]) => (
                    <li
                      key={label}
                      className="flex items-center gap-actions py-label"
                    >
                      <Icon
                        aria-hidden
                        size={20}
                        strokeWidth={1.75}
                        className="shrink-0 text-link"
                      />
                      <span className="min-w-0">{label}</span>
                      <span className="ms-auto text-end text-text-secondary">
                        {result}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-section" aria-labelledby="standar">
          <h2 id="standar">Prinsip kerja di setiap proyek</h2>
          <p className="mt-field max-w-description text-text-secondary">
            Berlaku untuk semua paket, dari landing page sampai toko online.
          </p>
          <ul
            role="list"
            className="mt-intro grid gap-x-group tablet:grid-cols-2"
          >
            {standards.map(([title, description]) => (
              <li
                key={title}
                className="flex gap-field border-t border-separator py-glyph"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-tint text-link">
                  <Check aria-hidden size={18} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-question">{title}</h3>
                  <p className="mt-label max-w-description text-help text-text-secondary">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <Technologies items={technologies} />
        <FloatingChat href={buildWhatsAppLink({ type: "general" }).href} />
      </Container>
      <FinalCallToAction
        secondary={{ href: "/projects", label: "Lihat proyek" }}
      />
    </>
  );
}
