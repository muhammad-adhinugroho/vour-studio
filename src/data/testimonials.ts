import { productionTestimonials } from "./testimonial-publication";

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  /** true berarti kutipan contoh, bukan ucapan klien. */
  dummy: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: "contoh-katalog",
    quote:
      "Pelanggan sekarang memilih varian dari katalog sebelum chat. Kami tidak perlu lagi mengirim foto produk satu per satu.",
    name: "Klien contoh A",
    role: "Pemilik toko kue",
    dummy: true,
  },
  {
    id: "contoh-booking",
    quote:
      "Jadwal yang bentrok langsung ketahuan saat pelanggan memesan. Tim di kasir bisa fokus melayani yang datang.",
    name: "Klien contoh B",
    role: "Pengelola barbershop",
    dummy: true,
  },
  {
    id: "contoh-profil",
    quote: "Kami bisa menyetujui anggaran dalam satu rapat.",
    name: "Klien contoh C",
    role: "Manajer operasional",
    dummy: true,
  },
  {
    id: "contoh-aplikasi",
    quote:
      "Kami mencoba alurnya bersama sebelum rilis, jadi masukan dari gudang masuk sebelum aplikasi dipakai semua cabang.",
    name: "Klien contoh D",
    role: "Koordinator gudang",
    dummy: true,
  },
];

export function publishedTestimonials(
  production: boolean,
  items = testimonials,
) {
  return production ? productionTestimonials(items) : items;
}
