import { ArrowUpRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { landingPageFee } from "@/config/pricing";
import { readSite } from "@/config/site";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export default function Preview() {
  const { email } = readSite(process.env);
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
            Jasa pembuatan Landing Page
          </p>
          <p className="price">{rupiah.format(landingPageFee)}</p>
        </div>
        {email ? (
          <Button asChild>
            <a className="tablet:justify-self-end" href={`mailto:${email}`}>
              Kirim email <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        ) : (
          <details className="group w-full max-w-description tablet:justify-self-end">
            <Button asChild>
              <summary className="list-none tablet:ms-auto w-fit flex! [&::-webkit-details-marker]:hidden">
                Pratinjau pesan{" "}
                <Plus aria-hidden="true" className="group-open:rotate-45" />
              </summary>
            </Button>
            <p className="mt-field">
              Halo vourdev! Saya ingin konsultasi tentang proyek saya. Bisa
              dibantu?
            </p>
          </details>
        )}
      </div>
    </Container>
  );
}
