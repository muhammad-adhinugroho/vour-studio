# Roadmap implementasi vourdev

[PRD](PRD.md) · [Katalog](KATALOG.md) · [Spesifikasi teknis](TEKNIS.md)

**Status saat ini** — Keputusan produk terdokumentasi dan logo sumber tersedia. Fase implementasi belum dimulai. Estimasi kerja awal 21–30 hari kerja untuk satu developer yang juga menyiapkan konten dasar. Ini usulan perencanaan, bukan komitmen tanggal. Waktu menunggu persetujuan, aset desain, domain dan aktivasi penyedia terpisah.

## Urutan kerja

| Fase | Estimasi | Pekerjaan dan dependensi | Syarat selesai |
|---|---:|---|---|
| 1. Fondasi | 2–3 hari | Siapkan Next.js, pnpm, CI, preview noindex, environment contoh, token, font, logo, layout dan navigasi | Build bersih, menu dan anchor dapat diakses lewat keyboard dan HP, kontak dummy tidak aktif |
| 2. Mesin harga | 3–4 hari | Setelah 1, definisikan paket, add-on quote, infrastruktur, Care, DP, kalkulator dan template chat | Tabel uji harga di bawah lulus. Tidak ada hardcode harga di komponen |
| 3. Alur utama Home | 4–5 hari | Setelah 2, bangun hero, widget, tiga tab, bundling, banner Student Pack, proses, FAQ, CTA, footer dan WhatsApp | Pengunjung dapat memilih layanan sampai preview pesan dalam dua langkah. Harga konsisten. Testimoni absen |
| 4. Konten dan halaman | 5–7 hari | Setelah 1, siapkan MDX, relasi, Tentang Kami, Projects, Artikel, Student Pack dan kebijakan. Hubungkan showcase ke Home | Enam konsep, delapan artikel dan preview template diperiksa. Tidak ada klaim fiktif. Tautan dua arah valid |
| 5. Konversi | 3–4 hari | Setelah 2 dan 3, brief kondisional, kontak, Resend, pencegahan spam, error dan event GA4 | Mock sukses/gagal lulus tanpa email sungguhan. Uji inbox dan WhatsApp bisnis saat akun siap |
| 6. Motion, SEO dan QA | 3–5 hari | Setelah 3–5, animasi, reduced motion, metadata, sitemap, schema, optimasi aset, audit aksesibilitas dan UAT | Jalur kritis lulus di desktop dan mobile, canonical dan privasi diverifikasi, hasil Lighthouse dicatat |
| 7. Rilis | 1–2 hari | Setelah UAT dan checklist publikasi, pasang domain, HTTPS, konfigurasi produksi, verifikasi dan siapkan rollback | Smoke test publik lulus, preview tetap noindex, owner menerima runbook dan akses |

Mulai fase 1–4 dengan placeholder. Siapkan konten dan data bisnis sejak awal agar tidak menghambat QA. Prioritaskan alur estimasi → chat sebelum efek visual tambahan. Jika kapasitas terbatas, tunda efek kursor dan parallax, jangan menunda validasi harga atau privasi.

## Uji hitungan untuk Vitest

Nominal dalam rupiah. Hanya kasus H memakai asumsi promo sementara. Tagihan awal mencakup biaya yang dibayar penuh di muka. Uji ambang dengan jasa neto berapa pun, termasuk 5.000.000 dan 15.000.000 tepat.

| ID | Pilihan | Total | DP jasa | Tagihan awal | Termin berikut |
|---|---|---:|---:|---:|---|
| W1 | Landing Page saja | 500.000 | 250.000 | 250.000 | 250.000 |
| W2 | Company Profile + domain + static | 1.850.000 | 750.000 | 1.100.000 | 750.000 |
| W3 | Company Profile sudah punya domain, tambah static | 1.650.000 | 750.000 | 900.000 | 750.000 |
| W4 | Company Profile sudah punya hosting kompatibel, tambah domain | 1.700.000 | 750.000 | 950.000 | 750.000 |
| W5 | Toko Online saja | 5.500.000 | 2.200.000 | 2.200.000 | 1.650.000 + 1.650.000 |
| W6 | Toko Online + domain + dynamic minimum | 6.350.000 | 2.200.000 | 3.050.000 | 1.650.000 + 1.650.000 |
| H1 | Company Profile + static dan domain + Business 6 bulan, 10% | 3.500.000 | 675.000 | 2.825.000 | 675.000 |
| H2 | Toko Online + dynamic minimum dan domain + Pro 6 bulan, 10% | 8.800.000 | 2.475.000 | 6.325.000 | 2.475.000 |
| S1 | Student Plus | 500.000 | — | 500.000 | — |

Pada H2, jasa setelah diskon menjadi 4.950.000 sehingga memakai DP 50%, sekalipun total paket melebihi 5 juta. W6 dan H2 tetap menampilkan “mulai”. Untuk seluruh kombinasi, pastikan tagihan awal + seluruh termin = total, biaya berulang terpisah dan nilai tidak negatif. Pastikan promo nonaktif tidak menerapkan diskon atau menampilkan klaim hemat.

## Uji penerimaan lintas halaman

| ID | Skenario | Hasil wajib |
|---|---|---|
| U01 | HP 360 px, tablet 768 px, desktop 1440 px, zoom 200% | Tidak ada overflow halaman atau CTA tertutup. Logo dan hero terbaca |
| U02 | Pilih katalog WhatsApp lalu ubah ke transaksi online | Rekomendasi Katalog berubah ke Toko Online, harga dan kelas hosting ikut berubah |
| U03 | Pilih “belum tahu”, hosting existing, custom atau Student | Ketidakpastian terlihat, tanpa biaya fiktif. Tidak ada pertanyaan hosting yang tidak relevan |
| U04 | Ganti durasi, tab, paket lalu tekan Back | Tab dan anchor pulih, tier minimum benar, pilihan tidak kompatibel direset |
| U05 | Buka semua CTA dengan karakter &, +, emoji dan baris baru | Decode text satu kali menghasilkan pesan utuh, tujuan valid, tanpa variabel mentah. Tidak ada auto-send |
| U06 | Brief via project, kembali, refresh, validasi gagal, kirim dua kali | Konteks dan draft tetap ada, satu pengajuan, persetujuan wajib, email wajib kondisional |
| U07 | Simulasikan 429, kegagalan Resend dan email balasan gagal | Retry aman, fallback chat, kegagalan balasan tidak menggandakan lead |
| U08 | Artikel terkait dua proyek, draft, slug hilang, filter kosong | Relasi timbal balik, draft tersembunyi, build gagal untuk slug salah, filter dapat direset |
| U09 | Nomor kosong, slot kedaluwarsa dan testimoni mati | Preview aman, tanpa slot palsu, produksi diblokir bila jalur kontak tidak valid, tanpa ruang carousel |
| U10 | Keyboard, reduced motion, koneksi lambat, JS tidak aktif | Konten utama terbaca, tautan kontak dasar tersedia, fokus dan modal bekerja saat JS aktif |
| U11 | Periksa network, analytics, sitemap dan metadata | Tidak ada isi brief atau URL WhatsApp di analytics. Canonical bersih, draft hilang, 404 sesuai |
| U12 | Uji status slot sesudah form, chat dan DP | Tidak ada pengurangan slot otomatis. Hanya owner memperbarui slot setelah DP diverifikasi |

## Checklist sebelum publikasi

- [ ] Pemilik memverifikasi nomor WhatsApp, domain, email tujuan dan pengirim. Nama founder, kota dan media sosial boleh tetap kosong.
- [ ] Setujui harga domain dan kapasitas hosting aktual, persentase diskon 3/6/12 bulan atau gunakan fallback penawaran. Periksa DP dan biaya awal di penawaran serta FAQ.
- [ ] Verifikasi logo dalam ukuran kecil, hak aset, visual konsep, daftar teknologi, template Student Pack yang tersedia dan artikel. Sembunyikan inventaris belum tersedia.
- [ ] Tinjau kebijakan privasi, retensi email, syarat, garansi dan refund. Konfirmasi kapasitas respons dan pengelolaan pengingat domain.
- [ ] Uji tujuan WA nyata tanpa mengirim pesan otomatis. Uji email dengan inbox yang disetujui. Pastikan kunci server tidak terekspos dan mekanisme spam berfungsi.
- [ ] Jalankan lint, typecheck, unit, E2E dan build. Uji Chrome, Safari/iOS, Android dan Firefox. Dokumentasikan UAT, performa dan temuan yang belum ditutup.
- [ ] Pastikan domain dan HTTPS valid, preview tidak diindeks, produksi dapat diindeks, event GA4 terpisah dari klik biasa. Verifikasi Search Console dan submit sitemap.
- [ ] Simpan versi deployment stabil untuk rollback. Jika harga salah, data bocor atau kontak gagal setelah rilis, pulihkan versi stabil atau nonaktifkan fitur terdampak. Ulangi smoke test.

## Operasional setelah rilis

Pemilik mengubah status dan masa berlaku slot setelah verifikasi DP. Perbarui harga hanya di konfigurasi lalu jalankan uji regresi. Untuk konten, tambahkan MDX dan aset, cek preview, terbitkan lewat merge dan build. Minggu pertama pantau error form serta tautan. Setelah 30 hari, bandingkan penyelesaian widget, klik WhatsApp, brief, percakapan dan proyek ber-DP. Pertimbangkan halaman layanan SEO, portfolio klien berizin, carousel testimoni, bilingual dan iOS sesuai kesiapan.
