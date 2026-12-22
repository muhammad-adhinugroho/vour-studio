import { Badge } from "@/components/ui/badge";
import { Disclosure } from "@/components/ui/disclosure";
import { Rocket } from "lucide-react";
import { websiteTerms } from "@/config/pricing";
import { RevealContainer } from "./reveal-container";
import styles from "./route-map.module.css";
import { cn } from "@/lib/utils";

// Row two runs right to left, so reading order follows the connector.
const steps = [
  {
    label: "Gratis",
    title: "Konsultasi dan estimasi",
    description:
      "Ceritakan kebutuhan dan anggaranmu. Kami memperkirakan biaya dan waktunya.",
    place: "desktop:col-start-1 desktop:row-start-1",
  },
  {
    label: "Tanda jadi",
    title: "Penawaran dan DP",
    description:
      "Kita sepakati hasil kerja, termin, revisi, dan garansi. DP menjadi tanda jadi untuk slotmu.",
    place: "desktop:col-start-2 desktop:row-start-1",
  },
  {
    label: "Persetujuan",
    title: "Materi dan desain",
    description:
      "Desain dimulai setelah DP terverifikasi dan materi lengkap, lalu kamu setujui.",
    place: "desktop:col-start-3 desktop:row-start-1",
  },
  {
    label: "Lingkungan uji",
    title: "Pengembangan",
    description:
      "Kami membangun fitur di lingkungan uji. Termin kedua ditagih saat target tertulis tercapai.",
    place: "desktop:col-start-3 desktop:row-start-2",
  },
  {
    label: "Revisi minor",
    title: "Pengujian dan revisi",
    description:
      "Kamu mencoba hasilnya. Perbaikan kesalahan kami tidak mengurangi jatah revisi minor.",
    place: "desktop:col-start-2 desktop:row-start-2",
  },
  {
    label: "Pelunasan",
    title: "Peluncuran dan perawatan",
    description:
      "Setelah pelunasan, kamu menerima akses dan kode sumber. Garansi dan perawatan mulai berjalan.",
    place: "desktop:col-start-1 desktop:row-start-2",
  },
];

// One rounded rectangle forms the whole turn. Its left edge is clipped away.
function Path(props: React.ComponentProps<"rect">) {
  return (
    <rect
      x="-20%"
      y="0"
      width="120%"
      height="100%"
      rx="40"
      fill="none"
      {...props}
    />
  );
}

export function RouteMap() {
  return (
    <section
      id="proses"
      tabIndex={-1}
      className={cn("mt-section bg-surface-tint outline-none", styles.screen)}
    >
      <RevealContainer>
        <div className="page-grid items-end gap-y-actions">
          <h2 data-enter className="col-span-full text-row desktop:col-span-7">
            Route map pelayanan
          </h2>
          <p
            data-enter
            className="col-span-full max-w-description text-help text-text-secondary desktop:col-span-4 desktop:col-start-9 desktop:text-body"
          >
            Enam langkah dari konsultasi pertama sampai proyekmu diluncurkan dan
            dirawat.
          </p>
        </div>
        <div className={cn("relative", styles.map)}>
          <svg
            data-enter
            aria-hidden="true"
            className={cn(styles.turn, "hidden desktop:block")}
          >
            <mask
              id="rute"
              maskUnits="userSpaceOnUse"
              x="-20%"
              y="-10%"
              width="130%"
              height="120%"
            >
              <Path
                className={styles.draw}
                pathLength={1}
                stroke="white"
                strokeWidth="8"
              />
            </mask>
            <g mask="url(#rute)">
              <Path className={styles.dash} />
            </g>
          </svg>
          <ol
            role="list"
            className="grid gap-y-(--route-gap) desktop:grid-cols-3 desktop:grid-rows-2 desktop:gap-x-gutter desktop:pe-16"
          >
            {steps.map(({ label, title, description, place }, index) => {
              const last = index === steps.length - 1;
              return (
                <li
                  key={title}
                  data-enter
                  className={cn(
                    "relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-actions desktop:grid-cols-1 desktop:grid-rows-[auto_1fr] desktop:gap-y-actions",
                    styles.step,
                    place,
                  )}
                >
                  {!last && (
                    <svg
                      aria-hidden="true"
                      className={cn(styles.drop, "desktop:hidden")}
                    >
                      <line
                        className={styles.dash}
                        x1="50%"
                        x2="50%"
                        y1="0"
                        y2="100%"
                      />
                    </svg>
                  )}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "numeric relative grid size-(--route-circle) place-items-center rounded-full font-heading text-control text-text-inverse",
                      last ? "bg-surface-inverse" : "bg-action",
                    )}
                  >
                    {last ? (
                      <Rocket className="size-4 desktop:size-5" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <div
                    className={cn(
                      "relative desktop:rounded-card desktop:border desktop:border-separator desktop:bg-canvas desktop:p-5",
                      styles.card,
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-x-label gap-y-1">
                      <h3 className="text-control desktop:text-question">
                        {title}
                      </h3>
                      <Badge className="hidden desktop:block">{label}</Badge>
                    </div>
                    <p className="mt-1 text-help text-text-secondary desktop:mt-label">
                      {description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <Disclosure
          summary="Ketentuan DP dan pembatalan"
          className="text-text-secondary"
          summaryClassName="text-text"
        >
          <div className="page-grid gap-y-actions pt-label">
            <p className="col-span-full tablet:col-span-4 desktop:col-span-6">
              {websiteTerms.payment} {websiteTerms.clientHosting} Paket
              perawatan (Care) dan Student Pack dibayar penuh di muka.
            </p>
            <p className="col-span-full tablet:col-span-4 desktop:col-span-6">
              Jika perlu membatalkan proyek, ajukan lewat email atau WhatsApp.
              DP tidak otomatis hangus. Kami merinci pekerjaan dan biaya yang
              sudah keluar untuk menghitung pengembalian dana.
            </p>
          </div>
        </Disclosure>
      </RevealContainer>
    </section>
  );
}
