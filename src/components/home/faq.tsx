import { websiteTerms } from "@/config/pricing";
import { estimate, formatRupiah } from "@/lib/pricing";
import { FaqItem } from "@/components/shared/faq-item";

export function Faq() {
  const example = estimate({
    mode: "service",
    serviceId: "company-profile",
  });
  const { service } = example;
  return (
    <section id="faq" className="mt-section">
      <h2 data-enter className="max-w-[15ch]">
        Pertanyaan yang sering diajukan
      </h2>
      <div className="mt-intro">
        <FaqItem open question="Berapa biaya membuat website?">
          <p>
            Biayanya tergantung pada fitur dan jumlah halaman yang kamu
            butuhkan. Misalnya, jasa pembuatan {service.name} seharga{" "}
            {formatRupiah(service.price)}.{" "}
            {"hostingNote" in service && service.hostingNote
              ? service.hostingNote
              : websiteTerms.clientHosting}
          </p>
        </FaqItem>
        <FaqItem question="Berapa DP dan kapan proyek dimulai?">
          <p>{websiteTerms.payment}</p>
          <p>
            DP dihitung dari biaya jasa setelah diskon yang berlaku. Jika kamu
            memilih Care, biaya perawatan selama periode tersebut dibayar penuh
            di muka. Student Pack juga dibayar penuh di muka.
          </p>
          <p>
            Untuk {service.name} seharga {formatRupiah(example.total)}, kamu
            membayar DP jasa {formatRupiah(example.developmentDP)} dan pelunasan{" "}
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
        <FaqItem question="Siapa yang menyediakan domain dan hosting?">
          <p>
            {websiteTerms.clientHosting} Kamu membeli dan memperpanjang keduanya
            langsung di penyedia pilihanmu, kecuali untuk paket Landing Page,
            Website Portfolio, dan Company Profile.
          </p>
          <p>
            Paket Landing Page sudah termasuk gratis domain .my.id / .biz.id,
            sedangkan Website Portfolio dan Company Profile sudah termasuk
            gratis domain .com beserta hosting selama 1 tahun pertama.
            Perpanjangan domain dan hosting pada tahun berikutnya ditanggung
            klien.
          </p>
          <p>
            Jika sudah punya hosting, kami bisa memeriksa apakah spesifikasinya
            sesuai dengan fitur website. Untuk peluncuran, cukup berikan akses
            yang diperlukan.
          </p>
        </FaqItem>
        <FaqItem question="Bagaimana cara mengajukan revisi?">
          <p>
            Kumpulkan masukan dalam satu daftar setiap kali revisi. Jumlah
            revisi mengikuti paket. Koreksi kesalahan kami tidak mengurangi
            jatah revisi. Untuk perubahan di luar kesepakatan, kami meminta
            persetujuan biaya dan waktu sebelum mengerjakannya.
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
            dihitung sejak serah terima resmi. Untuk {service.name}, masa{" "}
            {"supportLabel" in service && service.supportLabel
              ? `dukungan pemeliharaannya ${service.supportLabel}`
              : `garansinya ${"warrantyDays" in service ? service.warrantyDays : 0} hari kalender`}
            .
          </p>
          <p>
            Garansi tidak mencakup biaya perpanjangan, perubahan oleh pihak
            lain, atau gangguan eksternal di luar tanggung jawab kami.
          </p>
        </FaqItem>
        <FaqItem question="Kapan saya menerima source code?">
          <p>
            Setelah pelunasan, kami menyerahkan kode sumber, data, akses, dan
            file desain sesuai paket. Domain, data, konten, dan identitas merek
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
            sesuai prioritas, cakupan paket, dan penggunaan wajar. Fitur baru,
            desain ulang dan migrasi besar perlu penawaran terpisah.
          </p>
        </FaqItem>
      </div>
    </section>
  );
}
