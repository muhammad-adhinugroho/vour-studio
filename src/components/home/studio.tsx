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
    "Penawaran merinci biaya pembuatan, jadwal pembayaran, dan perawatan yang kamu pilih.",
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

export function Benefits() {
  return (
    <section id="keunggulan" className="mt-section">
      <h2 data-enter className="max-w-[14ch]">
        Yang kamu dapat dari vourdev
      </h2>
      <ul
        role="list"
        className="mt-intro grid gap-x-gutter gap-y-group tablet:grid-cols-2 desktop:grid-cols-3"
      >
        {benefits.map(([title, description]) => (
          <li
            key={title}
            data-enter
            className="border-t border-separator pt-field"
          >
            <h3 className="text-question">{title}</h3>
            <p className="mt-label max-w-[44ch] text-help text-text-secondary">
              {description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
