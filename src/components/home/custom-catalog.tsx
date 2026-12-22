import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  customPackages,
  customTerms,
  type customServices,
} from "@/config/pricing";
import { formatRupiah } from "@/lib/pricing";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type Service = (typeof customServices)[number];

const descriptions = {
  "custom-website":
    "Untuk bisnis yang membutuhkan tampilan khas dengan desain dari nol.",
  "web-app":
    "Untuk tim yang mengelola data, alur kerja, dan hak akses pengguna.",
  pwa: "Untuk aplikasi web baru yang bisa dipasang di perangkat. Saat offline, pengguna hanya bisa membaca data tertentu.",
  mobile: "Untuk layanan yang membutuhkan aplikasi Android dan dashboard web.",
};

function Discuss({ service }: { service: Service }) {
  const chat = buildWhatsAppLink({ type: "custom", serviceId: service.id });
  return (
    <details name="diskusi-custom">
      <Button variant="secondary" asChild className="w-full">
        <summary className="list-none [&::-webkit-details-marker]:hidden">
          <MessageCircle aria-hidden />
          {service.id === "pwa-upgrade"
            ? "Diskusikan upgrade"
            : "Diskusikan proyek"}
          <span className="sr-only"> {service.name}</span>
        </summary>
      </Button>
      <div className="mt-field space-y-label">
        <p className="text-help text-text-muted">Pratinjau pesan WhatsApp</p>
        <p>{chat.message}</p>
        {chat.href && (
          <>
            <p className="text-help text-text-muted">
              Kamu bisa mengubah pesan sebelum mengirimnya di WhatsApp.
            </p>
            <Button asChild>
              <a href={chat.href}>
                Buka WhatsApp <ArrowUpRight aria-hidden />
              </a>
            </Button>
          </>
        )}
      </div>
    </details>
  );
}

function Schedule({ service }: { service: Service }) {
  return (
    <dl className="space-y-label text-help">
      <div className="flex flex-wrap justify-between gap-label">
        <dt>Pengerjaan</dt>
        <dd>{service.workingDays.join("–")} hari kerja</dd>
      </div>
      {service.id !== "pwa-upgrade" && (
        <>
          <div className="flex flex-wrap justify-between gap-label">
            <dt>Revisi desain</dt>
            <dd>{customTerms.designRevisions} putaran</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-label">
            <dt>Revisi pengembangan</dt>
            <dd>{service.developmentRevisions} putaran</dd>
          </div>
        </>
      )}
      <div className="flex flex-wrap justify-between gap-label">
        <dt>Garansi</dt>
        <dd>{service.warrantyDays} hari kalender</dd>
      </div>
    </dl>
  );
}

function Scope({ service }: { service: Service }) {
  return (
    <div className="space-y-field pb-field">
      <ul className="list-disc space-y-label ps-5">
        {service.included.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {service.excluded.length > 0 && service.id !== "mobile" && (
        <div>
          <h4 className="font-semibold">Di luar paket</h4>
          {service.excluded.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export function CustomCatalog() {
  return (
    <>
      <p className="mb-group max-w-article text-text-muted">
        {customTerms.quotation} {customTerms.excluded.join(", ")} dihitung
        terpisah.
      </p>
      <div className="grid gap-gutter tablet:grid-cols-2">
        {customPackages.map((service) => (
          <Card key={service.id} className="flex flex-col">
            <article
              data-package={service.id}
              data-price={service.price}
              className="flex flex-1 flex-col numeric"
            >
              <h3 className="text-package">{service.name}</h3>
              <p className="mt-label text-text-muted">
                {descriptions[service.id]}
              </p>
              <p className="mt-glyph text-help">
                Mulai{" "}
                <span className="price block">
                  {formatRupiah(service.price)}
                </span>
              </p>
              {service.id === "mobile" && (
                <p className="mt-field text-text-muted">
                  {service.excluded.join(" ")}
                </p>
              )}
              {service.id === "pwa" && (
                <details
                  data-package={service.upgrade.id}
                  data-price={service.upgrade.price}
                  className="mt-field"
                >
                  <summary className="min-h-target cursor-pointer py-label text-control text-link underline underline-offset-4">
                    {service.upgrade.name} · Mulai{" "}
                    <span className="whitespace-nowrap">
                      {formatRupiah(service.upgrade.price)}
                    </span>
                  </summary>
                  <Scope service={service.upgrade} />
                  <Schedule service={service.upgrade} />
                  <div className="mt-field">
                    <Discuss service={service.upgrade} />
                  </div>
                </details>
              )}
              <div className="mt-auto pt-glyph">
                <div className="border-t border-separator pt-field">
                  {service.id === "pwa" && (
                    <h4 className="mb-label font-semibold">PWA dari nol</h4>
                  )}
                  <Schedule service={service} />
                </div>
                <details>
                  <summary className="min-h-action cursor-pointer py-actions text-control text-link underline underline-offset-4">
                    Lihat rincian
                    <span className="sr-only"> {service.name}</span>
                  </summary>
                  <Scope service={service} />
                  <p className="pb-field">{customTerms.included.join(". ")}.</p>
                  <p className="pb-field">{customTerms.payment}</p>
                </details>
                <Discuss service={service} />
              </div>
            </article>
          </Card>
        ))}
      </div>
    </>
  );
}
