export const pricingVersion = 1;

export const websiteTerms = {
  included: [
    "Template sesuai brand dan tampilan responsif",
    "Animasi dasar dan WhatsApp",
    "SEO dasar, Google Analytics dan Search Console",
    "Source code setelah lunas",
  ],
  excluded: [
    "Domain dan hosting",
    "Materi disediakan klien",
    "Desain dari nol dan animasi kompleks",
    "Integrasi ekstra dan tambahan fitur",
    "Multibahasa dan copywriting penuh",
  ],
  payment:
    "DP adalah tanda jadi dan konfirmasi pemesanan slot. Kami mulai mengerjakan proyek setelah DP terverifikasi, ruang lingkup disepakati, dan materi serta akses yang diperlukan lengkap. Konsultasi awal gratis.",
};

export type WebsitePackage = {
  id: string;
  name: string;
  recommended: boolean;
  price: number;
  workingDays: readonly [number, number];
  minorRevisions: number;
  warrantyDays: number;
  hosting: "static" | "dynamic";
  minimumCare: "basic" | "business" | "pro";
  initialQuota: readonly string[];
  included: readonly string[];
  excluded: readonly string[];
};

export const websitePackages = [
  {
    id: "landing-page",
    name: "Landing Page",
    recommended: false,
    price: 500_000,
    workingDays: [2, 3],
    minorRevisions: 2,
    warrantyDays: 7,
    hosting: "static",
    minimumCare: "basic",
    initialQuota: ["1 halaman", "6 bagian di luar navigasi dan footer"],
    included: ["Formulir WhatsApp", "Efek hover dan scroll sederhana"],
    excluded: ["CMS"],
  },
  {
    id: "personal-portfolio",
    name: "Personal Portfolio",
    recommended: false,
    price: 750_000,
    workingDays: [3, 5],
    minorRevisions: 2,
    warrantyDays: 7,
    hosting: "static",
    minimumCare: "basic",
    initialQuota: ["3 halaman", "10 karya", "3 kategori"],
    included: [
      "Galeri lightbox, filter dan modal detail",
      "CV, media sosial dan formulir WhatsApp",
    ],
    excluded: ["Halaman studi kasus individual", "Blog", "CMS"],
  },
  {
    id: "company-profile",
    name: "Company Profile",
    recommended: true,
    price: 1_500_000,
    workingDays: [5, 7],
    minorRevisions: 3,
    warrantyDays: 14,
    hosting: "static",
    minimumCare: "business",
    initialQuota: [
      "5 halaman fleksibel dengan kompleksitas setara",
      "8 layanan",
      "10 proyek",
      "6 anggota tim",
      "6 testimoni",
      "10 FAQ",
      "Maps untuk 1 lokasi",
    ],
    included: ["Galeri", "Formulir WhatsApp", "Perapian teks ringan"],
    excluded: ["Halaman detail terpisah", "CMS"],
  },
  {
    id: "katalog-produk",
    name: "Katalog Produk",
    recommended: false,
    price: 2_000_000,
    workingDays: [7, 10],
    minorRevisions: 3,
    warrantyDays: 14,
    hosting: "static",
    minimumCare: "business",
    initialQuota: [
      "5 halaman utama di luar detail bertemplate",
      "30 produk",
      "5 kategori",
      "4 foto per produk",
    ],
    included: [
      "SKU, spesifikasi dan status manual",
      "Varian sederhana dengan harga sama dan opsi sembunyikan harga",
      "Pencarian, filter dan pengurutan",
      "Produk terkait dan unggulan",
      "Bagikan tautan dan pesan WhatsApp berisi produk dan varian",
    ],
    excluded: [
      "CMS berbayar mengubah kebutuhan hosting",
      "Keranjang dan checkout",
      "Kalkulasi ongkir dan stok otomatis",
    ],
  },
  {
    id: "booking-reservasi",
    name: "Booking & Reservasi",
    recommended: false,
    price: 3_000_000,
    workingDays: [10, 14],
    minorRevisions: 3,
    warrantyDays: 30,
    hosting: "dynamic",
    minimumCare: "pro",
    initialQuota: [
      "5 halaman",
      "10 layanan",
      "1 cabang",
      "1 kalender",
      "1 admin",
    ],
    included: [
      "Durasi per layanan dan slot harian",
      "Pemeriksaan bentrok saat menyimpan agar hanya ada satu reservasi aktif per rentang waktu",
      "Slot pending dilepas setelah 30 menit jika belum dikonfirmasi",
      "Nomor reservasi, pesan WhatsApp yang dikirim pelanggan dan pembayaran manual",
      "Dashboard untuk reservasi, layanan, harga, hari libur, jam operasional, blokir slot, pencarian dan filter",
      "Database dan panduan",
    ],
    excluded: [
      "Akun pelanggan",
      "Multi-staff, multi-resource dan reservasi multi-hari",
      "DP otomatis, API WhatsApp dan sinkronisasi kalender",
    ],
  },
  {
    id: "toko-online",
    name: "Toko Online",
    recommended: false,
    price: 5_500_000,
    workingDays: [15, 21],
    minorRevisions: 3,
    warrantyDays: 30,
    hosting: "dynamic",
    minimumCare: "pro",
    initialQuota: [
      "5 halaman informasi di luar halaman sistem",
      "50 produk",
      "10 kategori",
      "5 foto per produk",
      "2 atribut",
      "20 kombinasi varian per produk",
      "3 banner",
      "1 toko, 1 penjual, 1 gudang dan 1 admin",
    ],
    included: [
      "Produk fisik domestik dalam rupiah, harga dan stok per varian. Penambahan mandiri sesuai kapasitas infrastruktur.",
      "Keranjang, guest checkout, akun, alamat, riwayat dan invoice",
      "Voucher sederhana, notifikasi email, pencarian, filter, produk terkait dan pelacakan transaksi dasar",
      "Admin mengelola katalog, pesanan, pelanggan, stok, pembayaran, pengiriman, voucher, banner, pengaturan toko, laporan dan CSV",
      "Satu gateway Midtrans dengan validasi notifikasi server, nominal dan identitas transaksi, pencegahan duplikasi serta pemeriksaan ulang status terlambat",
      "Stok ditahan hingga batas bayar dan dilepas saat kedaluwarsa. Transfer manual diverifikasi lewat mutasi.",
      "RajaOngkir menghitung ongkir tanpa menganggapnya nol saat API gagal. Admin memasukkan resi.",
      "Riwayat pelacakan saat dibuka atau disegarkan, tautan privat untuk tamu, status terakhir dan tautan kurir bila tersedia",
      "Status pembayaran, pesanan dan pengiriman terpisah",
    ],
    excluded: [
      "Booking ekspedisi, cetak label, resi otomatis, pickup dan webhook pengiriman otomatis",
      "Persetujuan akun merchant, biaya transaksi dan layanan pihak ketiga",
    ],
  },
] as const satisfies readonly WebsitePackage[];

export const paymentTiers = [
  { maxNet: 5_000_000, dpPercent: 50, milestonePercent: 0 },
  { maxNet: 15_000_000, dpPercent: 40, milestonePercent: 30 },
  { maxNet: Number.MAX_SAFE_INTEGER, dpPercent: 30, milestonePercent: 40 },
] as const;
