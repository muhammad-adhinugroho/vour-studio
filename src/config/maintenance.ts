const basic = [
  "Monitoring website, pengecekan domain dan SSL, pengingat serta backup",
  "Perbaikan error ringan dan pembaruan teks serta gambar",
];
const business = [
  ...basic,
  "Pembaruan produk, katalog dan artikel",
  "Optimasi ringan, keamanan dan pembaruan dependensi",
];
const pro = [
  ...business,
  "Perawatan server dan database, perbaikan error server dan pemulihan",
  "Penanganan masalah API yang sudah ada dan layanan prioritas",
];

// Urutan dari tingkat terendah digunakan untuk validasi Care minimum.
export const carePlans = [
  {
    id: "basic",
    name: "Basic",
    monthly: 150_000,
    kind: "fixed",
    included: basic,
  },
  {
    id: "business",
    name: "Business",
    monthly: 300_000,
    kind: "fixed",
    included: business,
  },
  { id: "pro", name: "Pro", monthly: 500_000, kind: "fixed", included: pro },
  {
    id: "custom",
    name: "Custom",
    monthly: 1_000_000,
    kind: "from",
    included: [
      ...pro,
      "Web app, PWA, aplikasi mobile dan kebutuhan khusus sesuai penawaran",
    ],
  },
] as const;

export const careTerms = [
  "Tanpa kuota jumlah permintaan atau menit. Pekerjaan diantrekan sesuai prioritas, cakupan paket dan penggunaan wajar.",
  "Fitur baru, integrasi baru, desain ulang, perubahan arsitektur dan migrasi besar perlu penawaran terpisah.",
  "Bantuan teknis dan administrasi domain kedaluwarsa termasuk. Biaya perpanjangan domain terpisah.",
  "Care dan garansi berjalan bersamaan setelah peluncuran atau serah terima sesuai kesepakatan. Website pihak lain perlu audit.",
  "Care dibayar penuh di muka untuk durasi terpilih dan diperpanjang dengan tarif bulanan normal.",
];

export const promoRatesApproved: boolean = false;
export const bundleDiscountPercent = { 3: 5, 6: 10, 12: 15 } as const;
export const defaultBundleMonths = 6;
