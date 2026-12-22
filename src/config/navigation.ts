export const contactHref = "/kontak";
export const destinations = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Proyek", href: "/projects" },
  { label: "Student Pack", href: "/student-pack" },
  { label: "Artikel", href: "/artikel" },
  { label: "Tentang", href: "/tentang-kami" },
  { label: "Kontak", href: contactHref },
];
export const legalPages = [
  { label: "Kebijakan Privasi", href: "/kebijakan-privasi" },
  { label: "Syarat & Ketentuan", href: "/syarat-ketentuan" },
];

// Isi URL profil resmi untuk menampilkan ikonnya. Nilai null menyembunyikan ikon.
export const socialProfiles: Record<
  "instagram" | "linkedin" | "facebook",
  string | null
> = {
  instagram: null,
  linkedin: null,
  facebook: null,
};
