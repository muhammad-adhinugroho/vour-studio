import { websiteTerms } from "@/config/pricing";
import styles from "./studio.module.css";

const benefits = [
  [
    "Desain sesuai merek",
    "Kami menyesuaikan template paket reguler dengan identitas usahamu, sedangkan desain dari nol perlu penawaran terpisah.",
  ],
  [
    "Tampilan responsif",
    "Kami menguji tata letak dan navigasi di HP, tablet, dan desktop.",
  ],
  [
    "Harga transparan",
    "Penawaran memisahkan biaya pembuatan dari biaya domain, hosting, dan perawatan.",
  ],
  [
    "SEO dasar",
    "Kami menyiapkan judul dan deskripsi halaman serta menghubungkan website ke Google Search Console.",
  ],
  [
    "Source code setelah lunas",
    "Setelah pelunasan, kamu menerima kode sumber dan akses sesuai kontrak.",
  ],
  [
    "Dukungan setelah peluncuran",
    "Selama masa garansi, kami memperbaiki kesalahan yang membuat fitur tidak berjalan sesuai spesifikasi.",
  ],
] as const;

const steps = [
  [
    "Konsultasi dan estimasi",
    "Ceritakan kebutuhan dan anggaranmu dalam konsultasi gratis. Kami akan memperkirakan biaya dan waktu pengerjaan.",
  ],
  [
    "Penawaran dan kesepakatan",
    "Kita sepakati hasil kerja, jadwal, termin, revisi, dan garansi sebelum kami mengirim tagihan DP jasa. Domain, hosting, paket perawatan (Care), dan Student Pack dibayar penuh di muka.",
  ],
  [
    "Verifikasi DP dan desain",
    "Kami memeriksa pembayaran, materi, dan akses yang kamu berikan. Setelah semuanya lengkap, kami menyiapkan desain untuk kamu setujui.",
  ],
  [
    "Pengembangan",
    "Kami membangun fitur di lingkungan uji. Jika ada termin kedua, kami menagihnya setelah target tertulis tercapai.",
  ],
  [
    "Pengujian dan revisi",
    "Kami menguji fungsi, tampilan, dan kecepatan. Kamu mencoba hasilnya dan mengirim masukan sebelum menyetujui versi akhir. Perbaikan kesalahan kami tidak mengurangi jatah revisi.",
  ],
  [
    "Pelunasan dan peluncuran",
    "Setelah pelunasan, kami meluncurkan proyek dan menyerahkan akses, kode sumber, dokumentasi, serta aset sesuai kontrak.",
  ],
  [
    "Garansi dan perawatan",
    "Laporkan kendala agar kami bisa memeriksanya sesuai ketentuan garansi. Perawatan rutin mengikuti paket yang kamu pilih.",
  ],
] as const;

export function Benefits() {
  return (
    <section id="keunggulan" className="mt-section">
      <h2>Yang kamu dapat dari vourdev</h2>
      <ul
        role="list"
        className="mt-intro grid gap-x-gutter gap-y-group tablet:grid-cols-2 desktop:grid-cols-3"
      >
        {benefits.map(([title, description], index) => (
          <li key={title} className="border-t border-separator pt-field">
            <span aria-hidden className="metadata text-text-muted">
              0{index + 1}
            </span>
            <h3 className="mt-field">{title}</h3>
            <p className="mt-label text-text-muted">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Workflow() {
  return (
    <section
      id="proses"
      className="page-grid mt-section mb-section items-start gap-y-group"
    >
      <div className={`col-span-full desktop:col-span-5 ${styles.intro}`}>
        <h2>Cara kami bekerja</h2>
        <p className="mt-group max-w-description text-text-muted">
          {websiteTerms.payment}
        </p>
        <p className="mt-field max-w-description text-text-muted">
          Jika perlu membatalkan proyek, ajukan lewat email atau WhatsApp. DP
          tidak otomatis hangus. Kami merinci pekerjaan dan biaya yang sudah
          keluar untuk menghitung pengembalian dana.
        </p>
      </div>
      <ol role="list" className="col-span-full desktop:col-span-7">
        {steps.map(([title, description], index) => (
          <li
            key={title}
            className={`flex gap-gutter border-t border-separator py-group ${styles.step}`}
          >
            <span aria-hidden className="metadata pt-label text-text-muted">
              0{index + 1}
            </span>
            <div>
              <h3>{title}</h3>
              <p className="mt-label text-text-muted">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
