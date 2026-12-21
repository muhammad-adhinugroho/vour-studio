import { ArrowUpRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { estimate, formatRupiah } from "@/lib/pricing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { readSite } from "@/config/site";

export default function Preview() {
  const { email } = readSite(process.env);
  const chat = buildWhatsAppLink({ type: "general" });
  const landingPage = estimate({ serviceId: "landing-page", mode: "service" });
  return (
    <Container>
      <div className="page-grid gap-y-group py-section">
        <h1 className="col-span-full desktop:col-span-11">
          Jasa pembuatan website dan aplikasi
        </h1>
        <p className="col-span-full max-w-description text-lead text-text-muted">
          Ceritakan cara kamu menerima pesanan hari ini. Kami bisa bantu memilih
          antara katalog dengan pesanan lewat WhatsApp dan toko online dengan
          stok otomatis.
        </p>
      </div>
      <div
        id="kontak"
        tabIndex={-1}
        className="grid tablet:grid-cols-2 items-start justify-items-start gap-group border-t border-separator py-group"
      >
        <div className="@container w-full">
          <p className="metadata mb-label text-text-muted">
            Jasa pembuatan {landingPage.service.name}
          </p>
          <p className="price">{formatRupiah(landingPage.total)}</p>
        </div>
        <div className="w-full max-w-description tablet:justify-self-end">
          {chat.href ? (
            <>
              <Button asChild>
                <a href={chat.href}>
                  Konsultasi via WhatsApp <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <p className="mt-field">
                Kamu bisa mengubah pesan sebelum mengirimnya di WhatsApp.
              </p>
            </>
          ) : (
            <details className="group">
              <Button asChild>
                <summary className="list-none tablet:ms-auto w-fit flex! [&::-webkit-details-marker]:hidden">
                  Pratinjau pesan{" "}
                  <Plus aria-hidden="true" className="group-open:rotate-45" />
                </summary>
              </Button>
              <p className="mt-field">{chat.message}</p>
            </details>
          )}
          {email && (
            <a
              className="mt-field block w-fit underline"
              href={`mailto:${email}`}
            >
              Kirim email
            </a>
          )}
        </div>
      </div>
    </Container>
  );
}
