import { Breadcrumbs } from "@/components/seo";
import { pageMetadata } from "@/lib/seo";
import { careTerms } from "@/config/maintenance";
import {
  customServices,
  customTerms,
  paymentTiers,
  studentPackages,
  studentTerms,
  websitePackages,
  websiteTerms,
} from "@/config/pricing";
import { formatRupiah } from "@/lib/pricing";
import { Section } from "../section";

export const metadata = pageMetadata(
  "/syarat-ketentuan",
  "Pelajari cara menghitung DP jasa, tahapan proyek, revisi, pembatalan, garansi per paket, dan hak atas aset.",
);

function PaymentSchedule() {
  return (
    <dl className="divide-y divide-separator">
      {paymentTiers.map(({ maxNet, dpPercent, milestonePercent }, index) => {
        const previous = paymentTiers[index - 1];
        const lower = previous && `Di atas ${formatRupiah(previous.maxNet)}`;
        const range = !previous
          ? `Hingga ${formatRupiah(maxNet)}`
          : index === paymentTiers.length - 1
            ? lower
            : `${lower} sampai ${formatRupiah(maxNet)}`;
        return (
          <div key={maxNet} className="py-field">
            <dt className="font-semibold">{range}</dt>
            <dd>
              DP {dpPercent}%,{" "}
              {milestonePercent > 0 &&
                `termin milestone ${milestonePercent}%, `}
              pelunasan {100 - dpPercent - milestonePercent}%.
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs path="/syarat-ketentuan" />
      <h1>Syarat &amp; ketentuan</h1>
      <Section title="Pemesanan proyek">
        <p>{websiteTerms.payment}</p>
        <p>
          Setelah konsultasi dan estimasi, kita sepakati ruang lingkup, hasil
          yang akan diserahkan, target tiap tahap (milestone), jadwal, revisi,
          dan garansi dalam penawaran tertulis.
        </p>
        <p>
          Kami mengirim invoice PDF. Kamu bisa membayar di luar situs melalui
          transfer bank atau QRIS jika tersedia. Kami memverifikasi pembayaran
          dan mengonfirmasi slot secara manual. Brief, chat, dan invoice yang
          belum dibayar belum memesan slot.
        </p>
      </Section>
      <Section title="DP jasa dan pembayaran awal">
        <p>
          Kami menghitung DP dan setiap termin dari{" "}
          <strong>nilai jasa pengembangan neto</strong>, yaitu biaya jasa
          setelah diskon yang disepakati.
        </p>
        <PaymentSchedule />
        <p>
          Paket perawatan (Care) dibayar penuh di muka untuk periode yang kamu
          pilih, terpisah dari DP jasa. Kecuali paket dengan ketentuan domain
          dan hosting awal di bawah ini, kamu menyediakan sendiri domain dan
          hosting dan keduanya tidak masuk dalam tagihan vourdev.
        </p>
        {websitePackages
          .filter(
            (
              item,
            ): item is (typeof websitePackages)[number] & {
              hostingNote: string;
            } => "hostingNote" in item && Boolean(item.hostingNote),
          )
          .map((item) => (
            <p key={item.id}>
              Khusus paket {item.name}: {item.hostingNote}
            </p>
          ))}
        <p>{studentTerms.payment}</p>
      </Section>
      <Section title="Tahapan dan pelunasan">
        <p>
          Setelah kamu menyetujui desain, kami mengembangkan proyek dan
          menyediakan versi uji. Jika ada termin kedua sebelum pelunasan, kami
          menagihnya saat milestone tertulis tercapai.
        </p>
        <p>
          Kami menguji fungsi, tampilan di berbagai layar, dan performa. Kamu
          mencoba hasilnya, menyampaikan revisi, lalu menyetujui versi akhir.
        </p>
        <p>
          Setelah pelunasan, kami meluncurkan proyek di hosting yang kamu
          sediakan, mengatur SSL dan analitik, lalu menyerahkan akses,
          dokumentasi, aset, serta memberikan pelatihan sesuai perjanjian.
        </p>
      </Section>
      <Section title="Revisi dan perubahan">
        <p>
          Revisi 1x mencakup satu kumpulan masukan dalam ruang lingkup yang
          disepakati. Perbaikan kesalahan implementasi tidak mengurangi kuota.
        </p>
        <p>
          Setiap tambahan 1x revisi mulai dari Rp50.000 untuk website reguler,
          Rp100.000 untuk website dinamis, dan Rp250.000 untuk desain khusus.
          Biaya perubahan aplikasi dan fitur baru bergantung pada
          kompleksitasnya.
        </p>
        <p>
          Untuk perubahan besar atau permintaan di luar ruang lingkup, kami
          menunggu persetujuanmu atas biaya dan jadwal baru sebelum
          mengerjakannya.
        </p>
      </Section>
      <Section title="Jika proyek tertunda">
        <p>
          Jika kami menunggu materi, akses, atau tanggapanmu, kami mengirim
          pengingat pada hari kerja ke-3 dan ke-7.
        </p>
        <p>
          Kami menjeda proyek pada hari kalender ke-14, menandainya nonaktif
          pada hari ke-30, dan mengevaluasi penutupan secara tertulis pada hari
          ke-60. Saat proyek dilanjutkan, kami meninjau perubahan ruang lingkup,
          menyesuaikan jadwal dengan slot yang tersedia, dan memperhitungkan
          pembayaran sebelumnya berdasarkan progres aktual.
        </p>
      </Section>
      <Section title="Pembatalan dan pengembalian dana">
        <p>
          Ajukan pembatalan secara tertulis lewat email atau WhatsApp.{" "}
          <strong>DP tidak otomatis hangus.</strong> Kami merinci pekerjaan yang
          sudah dilakukan, milestone yang tercapai, dan bukti biaya pihak
          ketiga.
        </p>
        <p>
          Siapa pun yang membatalkan, kami mengembalikan pembayaran untuk bagian
          yang belum dipenuhi sesuai hak konsumen dan menyerahkan hasil yang
          sudah dibayar sesuai kontrak. Jika hasil tidak sesuai kesepakatan,
          kami memperbaikinya atau memberikan penyelesaian sesuai hakmu.
        </p>
        <p>
          Kami memproses pengembalian dana paling lambat{" "}
          {websiteTerms.refundWorkingDays} hari kerja setelah disetujui, atau
          lebih cepat jika diwajibkan.
        </p>
      </Section>
      <Section title="Garansi per paket">
        <p>
          Garansi dihitung dalam hari kalender sejak serah terima resmi. Kuota
          revisi di bawah berlaku untuk revisi minor website reguler atau revisi
          pengembangan paket custom. Paket custom juga mencakup{" "}
          {customTerms.designRevisions}x revisi desain.
        </p>
        <table className="w-full text-start [overflow-wrap:normal] [&_th]:font-medium [&_tr]:border-b [&_tr]:border-separator [&_th]:py-actions [&_td]:ps-label [&_td]:text-end">
          <caption className="sr-only">Jumlah revisi dan masa garansi</caption>
          <thead>
            <tr>
              <th scope="col">Paket</th>
              <th scope="col" className="text-end">
                Revisi
              </th>
              <th scope="col" className="text-end ps-label">
                Garansi / dukungan
              </th>
            </tr>
          </thead>
          <tbody>
            {[...websitePackages, ...customServices].map((item) => (
              <tr key={item.id}>
                <th scope="row">{item.name}</th>
                <td>
                  {"revisionsLabel" in item && item.revisionsLabel
                    ? item.revisionsLabel
                    : "minorRevisions" in item &&
                        item.minorRevisions !== undefined
                      ? `${item.minorRevisions}x`
                      : "developmentRevisions" in item
                        ? `${item.developmentRevisions}x`
                        : "Sesuai kontrak"}
                </td>
                <td className="whitespace-nowrap">
                  {"supportLabel" in item && item.supportLabel
                    ? `Pemeliharaan ${item.supportLabel}`
                    : "warrantyDays" in item
                      ? `${item.warrantyDays} hari`
                      : "Sesuai kontrak"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Student Pack menyediakan pendampingan teknis selama{" "}
          {studentPackages[0].supportDays} hari untuk Basic dan{" "}
          {studentPackages[1].supportDays} hari untuk Plus.
        </p>
      </Section>
      <Section title="Pelaporan kendala">
        <p>
          Garansi mencakup kesalahan terhadap spesifikasi, termasuk integrasi
          dan peluncuran oleh vourdev. Perubahan oleh pihak lain, gangguan
          eksternal, dan biaya perpanjangan dikecualikan sejauh berada di luar
          tanggung jawab kami.
        </p>
        <p>
          Kami mengonfirmasi penerimaan pesan paling lambat satu hari kerja.
          Target respons awal untuk laporan bug mengikuti tingkat prioritas.
        </p>
        <ul className="list-disc ps-field">
          <li>Kritis dalam 4 jam kerja</li>
          <li>Tinggi dalam 8 jam kerja</li>
          <li>Normal dalam 1 hari kerja</li>
          <li>Masalah visual minor dalam 2 hari kerja</li>
        </ul>
        <p>Waktu perbaikan bergantung pada hasil pemeriksaan.</p>
      </Section>
      <Section title="Perawatan aplikasi">
        <p>{careTerms[3]}</p>
        <p>
          {careTerms[0]} {careTerms[1]}
        </p>
        <p>
          {careTerms[2]} {careTerms[4]}
        </p>
      </Section>
      <Section title="Perpanjangan dan ekspor">
        <p>
          Untuk paket tanpa domain dan hosting awal, kamu membeli dan
          memperpanjang domain serta hosting langsung di penyedia pilihanmu.
          Kelola akun, pembayaran, dan tanggal jatuh tempo sesuai ketentuan
          penyedia.
        </p>
        {websitePackages
          .filter(
            (
              item,
            ): item is (typeof websitePackages)[number] & {
              hostingNote: string;
            } => "hostingNote" in item && Boolean(item.hostingNote),
          )
          .map((item) => (
            <p key={item.id}>
              Khusus paket {item.name}: {item.hostingNote}
            </p>
          ))}
        <p>
          Kamu berhak memperoleh aset dan ekspor data sesuai kontrak. Bantuan
          migrasi aktif dapat dikenai biaya.
        </p>
      </Section>
      <Section title="Kepemilikan dan izin publikasi">
        <p>
          Domain, data, konten, identitas merek, analitik, dan akun penyedia
          layanan bisnismu tetap milikmu. Berikan akses seperlunya untuk
          peluncuran atau perawatan sesuai kesepakatan.
        </p>
        <p>
          Setelah lunas, kamu menerima kode sumber, data, akses, dan berkas
          desain sesuai paket. Penggunaan komponen yang dapat digunakan ulang
          dan lisensi pihak ketiga mengikuti kontrak.
        </p>
        <p>
          Kami hanya memublikasikan karyamu dengan izinmu dan mematuhi
          perjanjian kerahasiaan (NDA).
        </p>
      </Section>
    </>
  );
}
