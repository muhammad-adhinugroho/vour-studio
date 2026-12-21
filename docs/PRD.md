# vourdev · PRD MVP 1.0

**Tujuan produk** — Bantu pemilik bisnis memilih jasa development, memahami biaya awal dan berulang, lalu mengirim kebutuhan lewat WhatsApp atau form brief. Pengunjung harus bisa sampai ke konsultasi tanpa akun dan tanpa membayar di situs.

[Batas paket dan kebijakan komersial](KATALOG.md) · [Spesifikasi teknis](TEKNIS.md) · [Roadmap dan uji penerimaan](ROADMAP.md)

## 1. Audiens dan ukuran keberhasilan

Selama enam bulan pertama, utamakan UMKM dan bisnis kecil-menengah yang mencari website profesional. Perusahaan dan startup dapat meminta penawaran khusus. Mahasiswa punya jalur terpisah untuk belajar melalui template dan pendampingan.

| Kebutuhan | Jalur terpendek | Indikator |
|---|---|---|
| Belum paham jenis website | Hero → konsultasi dua langkah → estimasi → WhatsApp | Rasio sesi yang menyelesaikan widget dari sesi yang memulainya |
| Sudah tahu paket | Katalog → rincian biaya → WhatsApp | Rasio sesi pemilih paket yang mengeklik WhatsApp |
| Punya kebutuhan khusus | Project atau layanan → brief terisi sebagian → kirim | Rasio sesi dengan brief diterima dari sesi yang memulai brief |
| Mencari bahan belajar | Banner → Student Pack → pilihan template → WhatsApp | Klik WhatsApp dari Student Pack |

Ambil baseline 30 hari pertama. Pisahkan klik, email yang diterima penyedia, percakapan nyata dan proyek ber-DP. Dua tahap terakhir direkap manual oleh pemilik bisnis. Janji respons awal konsultasi maksimal satu hari kerja.

## 2. Batas rilis

**Masuk MVP** — Lima halaman utama, halaman detail, Student Pack, halaman kebijakan, katalog interaktif, konten MDX, estimasi harga, template chat, form email dan pengukuran konversi.

**Di luar MVP** — Akun pengguna, CMS, database aplikasi, checkout, pembayaran online, WhatsApp API, AI pemberi rekomendasi, bilingual, iOS, desktop, jasa SEO bulanan, iklan dan pengelolaan media sosial. Integrasi pembayaran atau dashboard yang dijual dalam paket klien tidak dibangun di situs vourdev. UI/UX dan backend menjadi bagian pekerjaan development, tanpa kartu layanan tersendiri.

## 3. Identitas dan navigasi

Gunakan [logo JPEG kiriman pemilik](../public/images/brand/vourdev-logo.jpeg) dengan monogram putih dan sian pada bidang hitam. Pertahankan rasio, warna dan latar. Uji keterbacaan pada navbar terang dan footer gelap. Tampilkan teks vourdev di samping simbol bila perlu. Jangan menambahkan titik atau menggambar ulang logo. Electric Blue tetap menjadi aksen antarmuka.

Bahasa Indonesia, istilah Inggris seperlunya, sapaan kami–kamu, nama brand lowercase. Headline kerja yang masih bisa diganti adalah “Website dan aplikasi yang tumbuh bersama bisnismu.” Utamakan kemampuan, bukti karya dan harga transparan. Hindari klaim hasil yang belum terbukti.

| Rute | Isi wajib dan tindakan utama |
|---|---|
| / | Home sesuai urutan di bawah |
| /tentang-kami | Fokus studio, siapa yang dilayani, prinsip kerja, teknologi yang benar-benar dipakai, proses, CTA konsultasi. Sembunyikan profil founder/tim sampai ada datanya |
| /projects | Grid showcase, filter Semua / Website / Web App / PWA / Mobile App, label jenis proyek, industri dan tahun bila ada. Filter kosong punya tombol reset |
| /projects/[slug] | Hero, ikhtisar, tantangan, pendekatan, visual, fitur, teknologi, hasil terverifikasi bila ada, artikel terkait, proyek berikutnya, CTA Buat Proyek Serupa |
| /artikel | Artikel pilihan, kategori, pencarian judul dan ringkasan, Muat Lebih Banyak, status kosong |
| /artikel/[slug] | Cover, penulis, tanggal, estimasi baca, daftar isi, isi, bagikan, proyek terkait, artikel terkait, CTA kontekstual |
| /kontak | Informasi kontak dan jam WIB, form tiga langkah, alternatif WhatsApp |
| /student-pack | Perbandingan dua paket, contoh template, preview, batas pendampingan, FAQ, WhatsApp |
| /kebijakan-privasi dan /syarat-ketentuan | Penggunaan data, penyedia, masa simpan, kontak, syarat komersial dan hak pelanggan |
| URL tidak dikenal | Status HTTP 404, tautan Home dan katalog |

Navbar sticky berisi Beranda, Tentang Kami, Projects, Artikel, Kontak dan CTA Mulai Proyek ke /kontak. Logo kembali ke Home. Menu layar penuh di HP. Halaman tambahan diakses lewat banner atau footer.

## 4. Susunan Home

| Urutan | Perilaku yang diterima |
|---|---|
| 01 Hero | Jam WIB aktif, status manual, headline, deskripsi, Mulai Konsultasi ke #konsultasi dan Lihat Projects ke #projects. Tampilkan satu showcase berlabel Concept Project |
| 02 Teknologi | Marquee logo teknologi yang terverifikasi. Sediakan jeda. Jangan tampilkan sebagai logo klien |
| 03 Konsultasi | #konsultasi, dua langkah, hasil otomatis, ubah pilihan dan chat |
| 04 Keunggulan | #keunggulan, desain, responsivitas, harga transparan, SEO dasar, akses source code sesuai kontrak, dukungan pascapeluncuran |
| 05 Katalog | #harga, tiga tab. Enam kartu website, empat kartu custom, tiga kartu dinamis Siap Online / Paket Hemat / Maintenance. Detail paket bisa dibuka tanpa pindah halaman. Banner Student Pack tepat di bawahnya |
| 06 Karya | #projects, maksimal empat proyek pilihan dengan tautan detail dan Lihat Semua Projects |
| 07 Proses | #proses, timeline tujuh tahap dalam lampiran. Sebut DP sebagai tanda jadi sebelum produksi |
| 08 Testimoni | Nonaktif. Hilangkan section, anchor, navigasi, ruang kosong dan data ulasan. Kelak aktifkan carousel drag, swipe dan panah hanya untuk kutipan berizin |
| 09 Artikel | Tiga artikel terbit terbaru, lalu tautan ke /artikel |
| 10 FAQ dan penutup | #faq, accordion biaya, DP, durasi, domain, hosting, revisi, garansi, source code dan maintenance. CTA Ceritakan Proyekmu ke /kontak. Footer gelap dengan kontak valid, kebijakan dan kembali ke atas |

## 5. Keputusan pengunjung

### Konsultasi dua langkah

1. Pilih kebutuhan dengan bahasa sehari-hari. Misalnya “Tampilkan produk dan terima pesanan lewat WhatsApp” mengarah ke Katalog Produk, sedangkan “Terima pembayaran online dan kelola stok” mengarah ke Toko Online.
2. Untuk enam website, pilih belum punya infrastruktur, sudah punya domain, sudah punya hosting, sudah punya keduanya atau belum tahu. Untuk custom, pilih kebutuhan utama. Untuk maintenance, pilih jenis sistem. Untuk mahasiswa, pilih tingkat pendampingan. Jika ragu, pilih tujuan bisnis atau konsultasi umum.

Hasil menunjukkan alasan, paket, harga tetap atau “mulai”, estimasi pengerjaan bila ada, biaya awal, perpanjangan dan yang belum termasuk. Jika belum tahu kepemilikan infrastruktur, tampilkan harga jasa dan simulasi paket lengkap secara terpisah. Jika kebutuhan belum jelas, tawarkan konsultasi tanpa memaksakan nominal. Tidak meminta data pribadi sebelum hasil. Pilihan diteruskan ke template WhatsApp.

### Jalur WhatsApp

Semua tautan WhatsApp wajib memiliki pesan siap edit. Tampilkan tombol melayang setelah hero, kecuali di Kontak. Pengunjung sendiri yang menekan Kirim di WhatsApp. Kartu website, bundling, maintenance dan Student Pack membuka chat langsung. Custom dan Buat Proyek Serupa membuka brief dengan konteks dan alternatif WhatsApp. Jika nomor belum tersedia, tampilkan simulasi pratinjau di development tanpa membuka nomor contoh.

### Form brief

1. Pilih layanan, lalu subpaket bila relevan. Terima pilihan dari katalog atau project dan izinkan perubahan.
2. Deskripsi wajib. Brand, fitur, URL referensi, website sekarang, infrastruktur, anggaran dan target waktu opsional. Gunakan tautan dokumen, tanpa upload. Sediakan “Belum tahu” dan “Fleksibel”.
3. Nama, WhatsApp, metode respons dan persetujuan privasi wajib. Email wajib hanya untuk respons email. Catatan opsional. Tampilkan ringkasan yang bisa diedit, Kirim Brief dan Lanjut via WhatsApp.

Status sukses menyebut respons maksimal satu hari kerja. Jika pengiriman gagal, pertahankan data dan tampilkan Coba Lagi serta WhatsApp. Brief, chat dan penawaran tidak memesan slot.

## 6. Konten peluncuran

Semua contoh awal memakai label **Concept Project** pada kartu, detail dan pesan referensi. Jelaskan skenario desain, tujuan dan fitur yang dirancang. Jangan menampilkan klien, dampak bisnis, URL live atau testimoni rekaan. Nama di bawah merupakan judul kerja.

| Konsep | Fokus demonstrasi | Pilihan Home |
|---|---|---|
| Rona Coffee | Landing page promosi | Ya |
| Arunika Living | Company profile interior | Ya |
| Nusa Goods | Katalog produk | Tidak |
| Ruang Barber | Booking satu kalender | Ya |
| Forma Supply | Checkout toko online | Ya |
| Stockly | Web app inventaris | Tidak |

Siapkan delapan artikel awal. Daftar ini merupakan rencana editorial, bukan artikel yang sudah terbit.

1. Mengenal vourdev dan cara kami bekerja
2. Berapa biaya pembuatan website untuk UMKM?
3. Memilih landing page, company profile atau toko online
4. Domain dan hosting untuk pemilik bisnis
5. Perbedaan Web App, PWA dan Mobile App
6. Kapan website bisnis memerlukan maintenance?
7. Belajar membangun aplikasi fullstack dari template
8. Materi yang perlu disiapkan sebelum memesan website

Draft dan jadwal terbit mendatang tidak muncul. Topik artikel mencakup Tentang vourdev, Website, Aplikasi, Bisnis Digital, Tips & Insight dan Studi Kasus. Artikel studi kasus terkait dapat ditambahkan setelah proyek tersedia.

## 7. Data sementara

Gunakan placeholder hanya untuk pratinjau internal. Domain, WhatsApp, email, kota, jam operasional, founder, tim, media sosial dan kapasitas belum diberikan. Di produksi, sembunyikan informasi opsional yang kosong. Jangan menerbitkan placeholder atau jumlah slot spekulatif. Rilis publik menunggu kontak utama dan jalur email teruji. Jadikan status generik “Konsultasikan jadwal proyek” sebagai fallback sampai pemilik mengisi ketersediaan.
