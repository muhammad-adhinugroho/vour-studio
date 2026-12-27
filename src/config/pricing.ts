export const pricingVersion = 5;

export const websiteTerms = {
  clientHosting: "Domain dan hosting kamu siapkan sendiri.",
  clientHostingExcluded: "Domain dan hosting",
  refundWorkingDays: 7,
  included: [
    "Template sesuai brand dan tampilan responsif",
    "Animasi dasar dan WhatsApp",
    "SEO dasar, Google Analytics, dan Search Console",
    "Source code setelah lunas",
  ],
  excluded: [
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
  workingDaysLabel?: string;
  minorRevisions?: number;
  revisionsLabel?: string;
  warrantyDays?: number;
  supportLabel?: string;
  hosting: "static" | "dynamic";
  minimumCare: "basic" | "business" | "pro";
  includesInitialInfrastructure?: boolean;
  hostingNote?: string;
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
    workingDays: [1, 3],
    workingDaysLabel: "1–3 hari",
    revisionsLabel: "Sampai sesuai",
    supportLabel: "1 bulan",
    hosting: "static",
    minimumCare: "basic",
    includesInitialInfrastructure: true,
    hostingNote:
      "Termasuk domain .my.id / .biz.id dan hosting selama 1 tahun pertama. Perpanjangan domain dan hosting pada tahun berikutnya ditanggung klien.",
    initialQuota: ["1 halaman full (maksimal 8 section)"],
    included: [
      "1 halaman full (maksimal 8 section)",
      "Waktu pengerjaan 1–3 hari",
      "Gratis domain .my.id / .biz.id",
      "Gratis hosting 1 tahun",
      "Integrasi tombol WhatsApp CTA & formulir kontak",
      "Dukungan pemeliharaan 1 bulan",
      "Revisi sampai sesuai",
    ],
    excluded: ["Perpanjangan domain dan hosting tahun berikutnya", "CMS"],
  },
  {
    id: "personal-portfolio",
    name: "Website Portfolio",
    recommended: false,
    price: 1_200_000,
    workingDays: [3, 5],
    workingDaysLabel: "3–5 hari kerja",
    minorRevisions: 2,
    supportLabel: "1 bulan",
    hosting: "static",
    minimumCare: "basic",
    includesInitialInfrastructure: true,
    hostingNote:
      "Termasuk domain .com dan hosting selama 1 tahun pertama. Materi projects (gambar & teks) disediakan klien. Perpanjangan domain dan hosting pada tahun berikutnya ditanggung klien.",
    initialQuota: ["3 halaman utama: Home, Projects/Karya, & Contact"],
    included: [
      "3 halaman utama: Home, Projects/Karya, & Contact",
      "Tombol Unduh CV (PDF)",
      "Gratis domain .com 1 tahun",
      "Gratis hosting 1 tahun & SSL gratis",
      "Integrasi tombol WhatsApp CTA & formulir kontak",
      "Desain responsif (mobile & desktop) + SEO dasar",
      "Waktu pengerjaan 3–5 hari kerja",
      "Dukungan pemeliharaan 1 bulan",
    ],
    excluded: [
      "Perpanjangan domain dan hosting tahun berikutnya",
      "Halaman studi kasus individual",
      "Blog",
      "CMS",
    ],
  },
  {
    id: "company-profile",
    name: "Company Profile",
    recommended: true,
    price: 2_500_000,
    workingDays: [7, 10],
    workingDaysLabel: "7–10 hari kerja",
    minorRevisions: 3,
    supportLabel: "2 bulan",
    hosting: "static",
    minimumCare: "business",
    includesInitialInfrastructure: true,
    hostingNote:
      "Termasuk domain .com dan hosting selama 1 tahun pertama. Materi konten (teks, foto, & logo) disediakan klien. Perpanjangan domain dan hosting pada tahun berikutnya ditanggung klien.",
    initialQuota: [
      "Hingga 7–8 halaman utama (Home, Tentang Kami, Layanan, Produk, Berita, Galeri, & Kontak) + halaman detail otomatis dari CMS",
      "Sistem CMS dinamis (Berita, Produk, atau Layanan — maks. 2–3 modul CRUD)",
    ],
    included: [
      "Hingga 7–8 halaman utama (Home, Tentang Kami, Layanan, Produk, Berita, Galeri, & Kontak) + halaman detail otomatis dari CMS",
      "Sistem CMS dinamis (Berita, Produk, atau Layanan — maks. 2–3 modul CRUD)",
      "Gratis domain .com 1 tahun",
      "Gratis hosting 1 tahun & SSL gratis",
      "Gratis email bisnis (hingga 3–5 akun @namaperusahaan.com)",
      "Embed Google Maps lokasi kantor, tombol WhatsApp CTA, formulir kontak, & tautan media sosial",
      "Desain responsif (mobile & desktop) + SEO dasar",
      "Waktu pengerjaan 7–10 hari kerja",
      "Dukungan pemeliharaan 2 bulan",
    ],
    excluded: ["Perpanjangan domain dan hosting tahun berikutnya"],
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
      "1 toko, 1 penjual, 1 gudang, dan 1 admin",
    ],
    included: [
      "Produk fisik domestik dalam rupiah, harga dan stok per varian. Penambahan mandiri sesuai kapasitas infrastruktur.",
      "Keranjang, guest checkout, akun, alamat, riwayat, dan invoice",
      "Voucher sederhana, notifikasi email, pencarian, filter, produk terkait, dan pelacakan transaksi dasar",
      "Admin mengelola katalog, pesanan, pelanggan, stok, pembayaran, pengiriman, voucher, banner, pengaturan toko, laporan, dan CSV",
      "Satu gateway Midtrans dengan validasi notifikasi server, nominal dan identitas transaksi, pencegahan duplikasi serta pemeriksaan ulang status terlambat",
      "Stok ditahan hingga batas bayar dan dilepas saat kedaluwarsa. Transfer manual diverifikasi lewat mutasi.",
      "RajaOngkir menghitung ongkir tanpa menganggapnya nol saat API gagal. Admin memasukkan resi.",
      "Riwayat pelacakan saat dibuka atau disegarkan, tautan privat untuk tamu, status terakhir, dan tautan kurir bila tersedia",
      "Status pembayaran, pesanan, dan pengiriman terpisah",
    ],
    excluded: [
      "Booking ekspedisi, cetak label, resi otomatis, pickup, dan webhook pengiriman otomatis",
      "Persetujuan akun merchant, biaya transaksi, dan layanan pihak ketiga",
    ],
  },
] as const satisfies readonly WebsitePackage[];

export const paymentTiers = [
  { maxNet: 5_000_000, dpPercent: 50, milestonePercent: 0 },
  { maxNet: 15_000_000, dpPercent: 40, milestonePercent: 30 },
  { maxNet: Number.MAX_SAFE_INTEGER, dpPercent: 30, milestonePercent: 40 },
] as const;

export const quotationTerms = {
  payment: websiteTerms.payment,
  quotation:
    "Ruang lingkup ditetapkan secara tertulis. Harga dan DP akhir mengikuti penawaran.",
};

export const customTerms = {
  ...quotationTerms,
  designRevisions: 2,
  included: [
    "Analisis dan desain sesuai paket, termasuk file Figma untuk desain yang dibuat",
    "Source code setelah pelunasan",
  ],
  excluded: ["Langganan pihak ketiga dan perawatan"],
};

const applicationStandards = [
  "Validasi server, otorisasi, perlindungan kredensial, HTTPS, dan pembatasan laju permintaan",
  "Penanganan error, pengujian alur utama, UAT, dokumentasi, pelatihan, dan deployment sesuai kontrak",
  "Backup mengikuti infrastruktur. Audit keamanan independen terpisah.",
];

const applicationScope = [
  ...applicationStandards,
  "3 modul sederhana, 2 peran pengguna, autentikasi, dan otorisasi",
  "Dashboard, CRUD, filter, paginasi, dan CSV",
  "API, database, unggah berkas sederhana, dan log aktivitas penting",
  "Dokumentasi dan satu sesi pelatihan 60 menit",
];

const pwaUpgrade = {
  id: "pwa-upgrade",
  name: "Upgrade PWA",
  price: 2_000_000,
  workingDays: [5, 10],
  warrantyDays: 14,
  included: [
    "Audit kode sumber aplikasi yang sudah ada",
    "Instalasi, ikon, cache aset, halaman cadangan saat offline, dan panduan",
  ],
  excluded: [
    "Backend baru, notifikasi push, desain ulang besar, dan data offline khusus",
  ],
} as const;

export const customPackages = [
  {
    id: "custom-website",
    name: "Custom Website",
    price: 3_500_000,
    workingDays: [14, 21],
    developmentRevisions: 2,
    warrantyDays: 30,
    included: [
      "5 halaman informasi, wireframe, desain Figma dari nol, dan komponen dasar",
      "Interaksi khusus sederhana, formulir email, SEO, dan analitik",
      "Aksesibilitas dasar dan optimasi performa",
    ],
    excluded: ["CMS, backend, dan animasi kompleks sesuai penawaran"],
  },
  {
    id: "web-app",
    name: "Web Application",
    price: 7_500_000,
    workingDays: [21, 35],
    developmentRevisions: 3,
    warrantyDays: 60,
    included: applicationScope,
    excluded: [],
  },
  {
    id: "pwa",
    name: "PWA",
    price: 9_500_000,
    workingDays: [25, 40],
    developmentRevisions: 3,
    warrantyDays: 60,
    included: [
      ...applicationScope,
      "Desain mobile-first, manifest, service worker, instalasi, dan cache aset",
      "Halaman cadangan saat offline, akses baca untuk data tertentu, dan indikator koneksi",
      "Satu jenis notifikasi push sesuai dukungan perangkat dan izin pengguna",
    ],
    excluded: [
      "Penulisan data saat offline, sinkronisasi, dan penanganan konflik",
    ],
    upgrade: pwaUpgrade,
  },
  {
    id: "mobile",
    name: "Mobile Application · Android",
    price: 12_000_000,
    workingDays: [30, 45],
    developmentRevisions: 3,
    warrantyDays: 90,
    included: [
      ...applicationStandards,
      "Flutter atau React Native, 15 layar aplikasi unik, 3 modul sederhana, dan 2 peran pengguna",
      "Autentikasi, profil, cache, tampilan cadangan, satu jenis notifikasi push, dan unggah berkas",
      "Backend, database, dan dashboard web standar di luar kuota layar",
      "Dua sesi pelatihan masing-masing 60 menit",
      "Build, penandatanganan aplikasi, listing, tangkapan layar dasar, dan pengajuan awal ke Play Store",
    ],
    excluded: [
      "Akun developer Play Store atas nama klien. Klien menanggung biaya publikasi.",
      "Peninjauan dan persetujuan Play Store di luar kendali studio.",
    ],
  },
] as const;

export const recommendedCustomId = "web-app";

export const customServices = [...customPackages, pwaUpgrade] as const;

const studentScope = [
  "Template fullstack siap pakai, source code, README, dan bantuan instalasi",
  "Login, dashboard, pencarian, paginasi, migration, dan seeder",
] as const;

export const studentTerms = {
  stack: ["Laravel", "Blade", "MySQL"],
  learning:
    "Mahasiswa mengembangkan tugas sendiri. Pendampingan terbatas pada pembelajaran teknis.",
  excluded: [
    "Pengerjaan ujian, laporan, atau tugas untuk dikumpulkan sebagai karya sendiri",
    "Jaminan nilai, hosting, dan desain dari nol",
  ],
  payment:
    "Student Pack dibayar 100% di muka. Pembayaran awal menggantikan DP.",
};

export const studentPackages = [
  {
    id: "student-basic",
    name: "Student Basic",
    price: 300_000,
    workingDays: [1, 1],
    supportDays: 3,
    crudExamples: 1,
    roles: 1,
    included: studentScope,
  },
  {
    id: "student-plus",
    name: "Student Plus",
    price: 500_000,
    workingDays: [1, 2],
    supportDays: 7,
    crudExamples: 3,
    roles: 2,
    included: [
      ...studentScope,
      "Contoh unggah berkas dan PDF",
      "Sesi penjelasan 60 menit",
    ],
  },
] as const;
