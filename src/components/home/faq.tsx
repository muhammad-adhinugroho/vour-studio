import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { contactHref } from "@/config/navigation";
import { websiteTerms } from "@/config/pricing";
import { estimate, formatRupiah } from "@/lib/pricing";
import { FaqItem } from "./faq-item";

export function Faq() {
  const example = estimate({
    mode: "online",
    serviceId: "company-profile",
    hosting: "none",
    ownsDomain: false,
  });
  const { service } = example;
  return (
    <section id="faq" className="page-grid items-start gap-y-group">
      <h2 className="col-span-full desktop:col-span-4">Tanya jawab</h2>
      <div className="col-span-full border-t border-separator desktop:col-span-8">
        <FaqItem question="Berapa biaya membuat website?">
          <p>
            Biayanya tergantung pada fitur dan infrastruktur yang kamu butuhkan.
            Misalnya, jasa pembuatan {service.name} seharga{" "}
            {formatRupiah(service.price)}. Dengan domain baru dan hosting{" "}
            {example.requiredHosting === "static" ? "statis" : "dinamis"}, total
            tahun pertama menjadi {formatRupiah(example.total)}.
          </p>
          <p>
            Setelah itu, biaya perpanjangan domain dan hosting diperkirakan{" "}
            {formatRupiah(example.annualRenewal)} per tahun. Kami akan
            mengonfirmasi tarif penyedia sebelum kamu membayar.
          </p>
        </FaqItem>
        <FaqItem question="Berapa DP dan kapan proyek dimulai?">
          <p>{websiteTerms.payment}</p>
          <p>
            DP dihitung dari biaya jasa setelah diskon yang berlaku. Domain,
            hosting, perawatan selama periode pilihanmu dan Student Pack dibayar
            penuh di muka.
          </p>
          <p>
            Untuk contoh {service.name} dengan domain dan hosting baru, DP jasa{" "}
            {formatRupiah(example.developmentDP)} ditambah infrastruktur{" "}
            {formatRupiah(example.infrastructure)}. Tagihan awalnya{" "}
            {formatRupiah(example.dueAtStart)} dan pelunasannya{" "}
            {formatRupiah(example.laterPayments[0])}.
          </p>
          <p>
            Jika ada termin kedua, kami menagihnya setelah target yang
            disepakati secara tertulis tercapai. Pelunasan dilakukan sebelum
            peluncuran dan serah terima.
          </p>
        </FaqItem>
        <FaqItem question="Berapa lama pengerjaannya?">
          <p>
            Jadwal mengikuti cakupan proyek. Sebagai gambaran, {service.name}{" "}
            membutuhkan {service.workingDays.join("–")} hari kerja sejak syarat
            mulai terpenuhi. Kami menyepakati jadwal sebelum kamu membayar DP.
            Keterlambatan materi atau persetujuan bisa mengubah jadwal.
          </p>
        </FaqItem>
        <FaqItem question="Bisa pakai domain dan hosting yang sudah saya punya?">
          <p>
            Bisa. Kami memeriksa apakah hosting kamu mendukung fitur website.
            Domain milikmu dan hosting yang sesuai tidak kami tagih lagi. Jika
            hosting perlu diganti, kami akan menjelaskan pilihan dan biayanya
            lebih dulu.
          </p>
        </FaqItem>
        <FaqItem question="Bagaimana cara mengajukan revisi?">
          <p>
            Kumpulkan masukan dalam satu daftar untuk setiap putaran revisi.
            Jumlah putaran mengikuti paket. Koreksi kesalahan kami tidak
            mengurangi jatah revisi. Untuk perubahan di luar kesepakatan, kami
            meminta persetujuan biaya dan waktu sebelum mengerjakannya.
          </p>
        </FaqItem>
        <FaqItem question="Apa yang terjadi jika proyek dibatalkan?">
          <p>
            Ajukan pembatalan secara tertulis lewat email atau WhatsApp. DP
            tidak otomatis hangus. Kami merinci pekerjaan yang selesai dan bukti
            biaya pihak ketiga, lalu mengembalikan bagian yang belum terpenuhi.
            Pengembalian dana yang disetujui diproses paling lambat{" "}
            {websiteTerms.refundWorkingDays} hari kerja atau lebih cepat jika
            diwajibkan.
          </p>
        </FaqItem>
        <FaqItem question="Apa saja yang ditanggung garansi?">
          <p>
            Garansi mencakup perbaikan fungsi yang tidak sesuai spesifikasi,
            termasuk integrasi dan peluncuran yang kami kerjakan. Durasi
            dihitung sejak serah terima resmi. Untuk {service.name}, masa
            garansinya {service.warrantyDays} hari kalender.
          </p>
          <p>
            Garansi tidak mencakup biaya perpanjangan, perubahan oleh pihak lain
            atau gangguan eksternal di luar tanggung jawab kami.
          </p>
        </FaqItem>
        <FaqItem question="Kapan saya menerima source code?">
          <p>
            Setelah pelunasan, kami menyerahkan kode sumber, data, akses dan
            file desain sesuai paket. Domain, data, konten dan identitas merek
            tetap milikmu. Penggunaan komponen bersama dan lisensi pihak ketiga
            mengikuti kontrak.
          </p>
        </FaqItem>
        <FaqItem question="Apa bedanya maintenance dan garansi?">
          <p>
            Garansi menangani kesalahan terhadap spesifikasi. Maintenance
            melalui paket Care mencakup perawatan rutin sesuai paket, seperti
            pemantauan dan pembaruan konten. Keduanya bisa berjalan bersamaan.
          </p>
          <p>
            Tidak ada kuota permintaan atau menit. Pekerjaan masuk antrean
            sesuai prioritas, cakupan paket dan penggunaan wajar. Fitur baru,
            desain ulang dan migrasi besar perlu penawaran terpisah.
          </p>
        </FaqItem>
      </div>
    </section>
  );
}

export function FinalCallToAction() {
  return (
    <section className="inverse mt-section">
      <Container className="flex flex-col items-start gap-group border-b border-control-border py-intro desktop:flex-row desktop:items-center desktop:justify-between">
        <h2 className="max-w-[16ch]">Apa yang ingin kamu buat?</h2>
        <Button asChild variant="inverse" className="shrink-0">
          <a href={contactHref}>
            Ceritakan proyekmu <ArrowUpRight aria-hidden />
          </a>
        </Button>
      </Container>
    </section>
  );
}
