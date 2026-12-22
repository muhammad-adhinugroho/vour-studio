import { CalendarDays, CodeXml, PencilRuler, ShieldCheck } from "lucide-react";
import { ChatLink } from "@/components/shared/chat-link";
import { Button } from "@/components/ui/button";
import { DetailsDialog } from "@/components/ui/dialog";
import {
  customPackages,
  customTerms,
  websiteTerms,
  recommendedCustomId,
  type customServices,
} from "@/config/pricing";
import { formatRupiah } from "@/lib/pricing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { PriceCarousel } from "@/components/shared/price-carousel";
import { PriceCard } from "@/components/shared/price-card";
import { PriceBlock } from "./price-block";
import { Facts, PriceSummary } from "./package-summary";
import { DetailRow, Scope } from "./scope";

type Service = (typeof customServices)[number];

const descriptions = {
  "custom-website":
    "Untuk bisnis yang membutuhkan tampilan khas dengan desain dari nol.",
  "web-app":
    "Untuk tim yang mengelola data, alur kerja, dan hak akses pengguna.",
  pwa: "Untuk aplikasi web baru yang bisa dipasang di perangkat.",
  mobile: "Untuk layanan yang membutuhkan aplikasi Android dan dashboard web.",
};

/** The points that set each service apart. The full scope is in the dialog. */
const highlights = {
  "custom-website": [
    "Desain Figma dari nol untuk 5 halaman",
    "Formulir email, SEO, dan analitik",
  ],
  "web-app": [
    "3 modul sederhana dan 2 peran pengguna",
    "Dashboard, database, dan API",
  ],
  pwa: [
    "Semua cakupan Web Application",
    "Bisa dipasang, dengan notifikasi push",
  ],
  mobile: [
    "15 layar dengan Flutter atau React Native",
    "Backend, dashboard, dan pengajuan Play Store",
  ],
};

function Discuss({
  service,
  variant = "default",
}: {
  service: Service;
  variant?: "default" | "blue";
}) {
  return (
    <Button variant={variant} asChild className="w-full px-actions">
      <a href={`/kontak?service=${service.id}`}>
        {service.id === "pwa-upgrade"
          ? "Diskusikan upgrade"
          : "Diskusikan proyek"}
        <span className="sr-only"> {service.name}</span>
      </a>
    </Button>
  );
}

function ChatButton({ service }: { service: Service }) {
  return (
    <Button asChild variant="light-gray">
      <ChatLink
        chat={buildWhatsAppLink({ type: "custom", serviceId: service.id })}
      >
        <span>
          Konsultasi via WhatsApp
          <span className="sr-only"> {service.name}</span>
        </span>
      </ChatLink>
    </Button>
  );
}

function ServiceScope({ service }: { service: Service }) {
  const upgrade = service.id === "pwa-upgrade";
  return (
    <>
      <Facts
        items={[
          [
            CalendarDays,
            "Pengerjaan",
            `${service.workingDays.join("–")} hari kerja`,
          ],
          ...(upgrade
            ? []
            : ([
                [
                  PencilRuler,
                  "Revisi desain",
                  `${customTerms.designRevisions}x`,
                ],
                [
                  CodeXml,
                  "Revisi pengembangan",
                  `${service.developmentRevisions}x`,
                ],
              ] as const)),
          [ShieldCheck, "Garansi", `${service.warrantyDays} hari kalender`],
        ]}
      />
      <Scope title="Termasuk dalam paket" items={service.included} />
      <Scope excluded title="Di luar paket" items={service.excluded} />
    </>
  );
}

const pair = "flex flex-wrap gap-actions *:flex-1 *:basis-56";

function Details({ service }: { service: (typeof customPackages)[number] }) {
  return (
    <DetailsDialog
      name={service.name}
      eyebrow="Rincian paket"
      footer={
        <div className={pair}>
          <Discuss service={service} variant="blue" />
          <ChatButton service={service} />
        </div>
      }
    >
      <div className="grid gap-glyph numeric">
        <PriceSummary
          label="Mulai"
          amount={service.price}
          note={customTerms.quotation}
        />
        <ServiceScope service={service} />
        <DetailRow title="Hasil dan DP">
          <div className="grid gap-actions text-text-secondary">
            <p>{customTerms.included.join(". ")}.</p>
            <p>{customTerms.payment}</p>
          </div>
        </DetailRow>
        {service.id === "pwa" && (
          <div
            data-package={service.upgrade.id}
            data-price={service.upgrade.price}
            className="grid gap-glyph border-t border-separator pt-glyph"
          >
            <div>
              <h3 className="text-package">{service.upgrade.name}</h3>
              <p className="mt-label text-text-secondary">
                Mulai {formatRupiah(service.upgrade.price)}
              </p>
            </div>
            <ServiceScope service={service.upgrade} />
            <div className={pair}>
              <Discuss service={service.upgrade} />
              <ChatButton service={service.upgrade} />
            </div>
          </div>
        )}
      </div>
    </DetailsDialog>
  );
}

export function CustomCatalog() {
  return (
    <PriceBlock
      id="harga-custom"
      title="Website dan aplikasi custom"
      intro={`${customTerms.quotation} ${websiteTerms.clientHosting} ${customTerms.excluded.join(", ")} dihitung terpisah.`}
    >
      <PriceCarousel
        label="Website dan aplikasi custom"
        names={customPackages.map((item) => item.name)}
        className="desktop:grid-cols-4"
      >
        {customPackages.map((service) => (
          <PriceCard
            key={service.id}
            id={service.id}
            name={service.name}
            audience={descriptions[service.id]}
            amount={service.price}
            minimum
            recommended={service.id === recommendedCustomId}
            notes={[`Selesai ${service.workingDays.join("–")} hari kerja`]}
            action={<Discuss service={service} />}
            features={
              service.id === "pwa"
                ? [
                    ...highlights.pwa,
                    `Upgrade web app yang sudah ada mulai ${formatRupiah(service.upgrade.price)}`,
                  ]
                : highlights[service.id]
            }
          >
            <Details service={service} />
          </PriceCard>
        ))}
      </PriceCarousel>
    </PriceBlock>
  );
}
