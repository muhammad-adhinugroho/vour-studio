# Kelayakan rilis vourdev · Tiket #28

**22 Desember 2026 · Lulus pengujian lokal dengan catatan. Rilis publik masih menunggu verifikasi kontak dan penerimaan perangkat.** Tidak ditemukan kegagalan harga, kebocoran isi brief ke analitik, atau pengajuan ganda pada simulasi. Belum ada pengiriman ke inbox atau WhatsApp bisnis. Pertahankan design system saat ini sesuai arahan pemilik.

## Versi yang diperiksa

Workspace develop di atas `e3f1000`, termasuk perubahan lokal dan berkas yang belum dilacak sebelum audit. Commit audit saja tidak merekonstruksi aplikasi yang diuji. Header mobile dengan tombol Konsultasi, halaman Kontak dan beberapa tes masih bergantung pada perubahan lokal. Ulangi pengujian pada kandidat rilis lengkap. macOS 26.5.2, Node 22.23.5, pnpm 11.25.0, Next 16.5.3, ego-browser 2.3.1 (Chromium 158). Semua server lokal.

| Build Next | Kondisi |
|---|---|
| `0Ho8lvLHGK8zBqrjvnm40` | Preview, port 3391, kontak bawaan, pengiriman simulasi |
| `gwQ_4cvmrmfxR36CsXwMy` → `D5Q8FHjFE_FgEzrbY-6T3` | Preview 3391 dengan origin sintetis, sebelum dan sesudah koreksi tata letak |
| `cvccPHMqvKex5sEBi5PSK` | Preview final 3391, matriks 336 kombinasi dan pemeriksaan pesan setelah salam |
| `p2zMmQLxhLLZ9HmIC4O_l` | Salinan produksi 3392 untuk pengukuran ulang Lighthouse |
| `2ImMDYmTTHbnINPXI7LoF` | Salinan produksi lokal, port 3392, origin dan kredensial sintetis, GA mati |
| `sCD7JutmSOKpKTlBxuZEO` | Salinan preview, port 3393, nomor kosong, Rona Coffee draft, artikel biaya UMKM dijadwalkan tahun 2099 |
| `tQ1Zgdy7imKidJW9zyS3t` | Salinan produksi lokal, port 3394, dua slot sampai 1 Januari 2027 UTC, permintaan analitik dan kontak dicegat di browser |

## Bukti penerimaan

| ID | Hasil aktual |
|---|---|
| U01 | Lulus di Chromium. 11 rute × 7 ukuran × 2 arah × 2 mode JS = 308 kombinasi tanpa overflow halaman atau harga. Uji ulang memeriksa titik tengah wordmark, Konsultasi, tautan hero, pemesanan, kontak dan WhatsApp di konten utama setelah digulir ke tengah. Pada 320 px, wordmark ringkas berakhir di x=124, tombol Konsultasi mulai di x=151. |
| U02 | Katalog Produk Rp2.000.000 menjadi Toko Online Rp5.500.000. Total tahun pertama Rp2.350.000 menjadi mulai Rp6.350.000. Selisih infrastruktur Rp350.000 untuk static dan minimal Rp850.000 untuk dynamic, termasuk domain. |
| U03 | Hosting milik sendiri memicu pemeriksaan kompatibilitas. Custom mulai Rp3.500.000, Student Basic Rp300.000, Belum yakin tanpa nominal. Kontrol hosting nonaktif untuk ketiganya. |
| U04 | Dialog Paket Hemat dibuka pada Company Profile, Business, 6 bulan. Setelah memilih 12 bulan lalu Toko Online, Care berubah ke Pro dan durasi tetap 12. Escape mengembalikan fokus ke pemicu. Back dari Student Pack memulihkan #paket-hemat. Sesuai PRD §4, katalog berupa blok tanpa tab. |
| U05 | URL wa.me pada matriks rute memiliki satu parameter text. Chat mengarah ke nomor bisnis PRD §7, sedangkan Bagikan via WhatsApp tidak mematok penerima dan menyertakan canonical artikel. Satu decode brief memulihkan “UAT & + 🌿” dan dua baris, tanpa telepon atau email pengirim. [Tes template](../tests/whatsapp.test.ts) memeriksa kesetaraan pesan dan parameter text. [Kartu website](../tests/website-catalog.test.ts) dan [Student Pack](../tests/student-pack.test.ts) juga menguji pesan dari HTML. Pemeriksaan browser tidak membandingkan seluruh isi pesan setiap kartu. Klik keluar dicegat, tanpa auto-send. |
| U06 | Dari Rona Coffee, Back lalu masuk kembali serta refresh memulihkan isian. Empat kolom kosong ditandai, fokus ke brand. Email opsional sesuai PRD §5, format salah ditolak. Tanpa persetujuan fokus ke consent. Ringkasan memuat Concept Project. Saat pengiriman ganda tombol terkunci dan hanya satu permintaan masuk. |
| U07 | Simulasi browser 429 → 502 → 200 dengan confirmed=false. Isian dan alternatif WhatsApp tetap tersedia sampai sukses. Tiga permintaan, satu submissionId, draft terhapus setelah diterima. UI meminta pengguna tidak mengulang brief. [Mock Resend](../tests/contact.test.ts) menguji replay, kegagalan konfirmasi dan satu generate_lead. |
| U08 | Artikel biaya UMKM menautkan Rona Coffee dan Ruang Barber, keduanya menautkan balik. Filter PWA kosong lalu Tampilkan semua proyek memulihkan all. Build salinan berhenti dengan kode 1 dan “Proyek tidak ditemukan: slug-uat-hilang”. Setelah relasi dipulihkan, build berhasil. Draft dan artikel mendatang memberi 404. |
| U09 | Preview tanpa nomor menghasilkan nol tautan wa.me di Home dan mengarahkan konsultasi ke /kontak. Nomor kosong menggagalkan konfigurasi produksi. Sesudah jam simulasi melewati masa berlaku, dua slot berubah menjadi “Konsultasikan jadwal proyek”. Section testimoni absen di produksi. Contoh hanya di preview sesuai DESIGN. |
| U10 | Tab menuju tautan lewati konten, lalu tombol menu. Enter memindahkan fokus ke Tutup menu. Escape kembali ke pemicu. Tab dan Shift+Tab diuji di dialog. 34/34 pemeriksaan gerak lulus termasuk perubahan preferensi saat halaman terbuka. Pada 375 px, cache mati, latensi 300 ms, unduh 200 kB/detik, Home memuat H1 dan 20 harga dalam navigasi 2,53 detik. Tanpa JS masih ada 20 harga dan 22 tautan chat yang lolos checkVisibility di Home. |
| U11 | Dengan GA simulasi, klik dari widget dan brief mengirim click_whatsapp dengan source consultation atau brief. Tidak ada isi isian atau URL chat. Tanpa GA tidak ada request analitik. Canonical Home bebas utm_source. Sitemap 36 URL menjadi 34 saat dua konten disembunyikan. URL asing 404, preview noindex/nofollow. |
| U12 | Dua slot tetap dua setelah klik chat dan setelah brief diterima dalam simulasi. DP di luar situs sesuai KATALOG. Tidak ada transaksi DP nyata. Pemilik mengubah [konfigurasi slot](../src/config/availability.ts) setelah verifikasi manual. |

## Aksesibilitas dan konten

- Lebar 320, 360, 375, 768, 1120 dan 1440 px. Reflow zoom 200% disimulasikan pada 720 × 450 CSS px, DPR 2. Label konsultasi diperpanjang sedikitnya 30% pada 320, 375, 768, 1120 dan 1440 px tanpa overflow label. Pada 320 px, Rp125.000.000 memakai 196,51 dari 206 px. Digit 111111 dan 888888 sama lebar, 95,77 px pada harga dan 62,12 px pada rekomendasi. Nominal sintetis Rp123.456.789.000 melampaui kolom (252 dari 206 px). Uji ulang bila katalog mencapai 12 digit.
- axe-core 4.14.1 pada 11 rute di 375 px (WCAG 2.0 dan 2.1 A/AA) hanya menandai “digital studio” di footer. Lighthouse desktop juga menandai header. Rasio 3,27:1 (#8e8e8e di putih) di bawah target teks biasa 4,5:1, pengecualian wordmark di DESIGN §2. Border pilihan konsultasi pada putih 3,27:1 memenuhi target kontrol 3:1. Ring fokus biru 3 px. Tombol Konsultasi putih di atas warna dasar 16,86:1 dan saat hover 8,81:1. Teks error brief pada bidang gelap 8,79:1, placeholder 5,15:1 dan penanda langkah 8,78:1. Legenda hosting nonaktif memakai opasitas gabungan 35% (sekitar 2,17:1 pada putih). Periksa terpisah bila kontrol nonaktif harus mencapai ambang teks aktif.
- **Perbaikan dan uji ulang pembesaran teks.** Font browser 32 px semula membuat Home selebar 423 px di viewport 375 px. Di 320 px, rincian hosting, pertanyaan FAQ dan footer juga melewati tepi. Kartu sempit sekarang menyesuaikan ukuran nominal dan menaruh periode di bawahnya. Awalan “Mulai”, pertanyaan dan tautan footer boleh pindah baris. Hasil ulang di enam lebar dan simulasi zoom, LTR/RTL, dengan dan tanpa JS, lulus 28 kombinasi tambahan untuk Home. Tidak ada overflow halaman atau harga. Ukuran font diubah lewat Page.setFontSizes dan diverifikasi pada elemen html.
- **Selisih spesifikasi.** Tiket menyebut 6 konsep dan 4 unggulan. PRD §4 juga membatasi 4, tetapi tabel §6, TEKNIS §2 dan DESIGN menetapkan atau mengizinkan 6. Hasil aktual 14 konsep dan 6 portofolio, termasuk enam konsep awal. Home menampilkan GoTravel, Bakal Kopi, Restro, Agency AI, Tripzo dan Estate. Pertahankan pilihan saat ini dan selaraskan batas tertulis sebelum mengubah konten. Delapan artikel terbit. Tiga terbaru di Home berurutan tentang persiapan materi, belajar fullstack dan maintenance.

## Lighthouse Home

Satu pengukuran per profil sebelum dan setelah perbaikan, Lighthouse 13.9.1, Chrome headless 159 incognito, build 3392. Profil mobile bawaan dan preset desktop. Pengukuran awal menghasilkan performa desktop 99 dan mobile 97, LCP 0,69 dan 2,60 detik. Hasil ulang berikut memenuhi ambang [TEKNIS §6](TEKNIS.md).

| Profil | Performa | Aksesibilitas | SEO | Praktik terbaik | LCP lab | CLS lab | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Desktop | 100/95 | 97/95 | 100/95 | 100/95 | 0,61 dtk | 0 | 0 ms |
| Mobile | 99/90 | 97/95 | 100/95 | 100/95 | 2,11 dtk | 0 | 12 ms |

Angka setelah garis miring adalah ambang. **Data lapangan p75 belum tersedia.** Pantau LCP ≤2,5 detik, INP ≤200 ms dan CLS ≤0,1 setelah publikasi. Prioritaskan pengamatan LCP mobile. TBT lab tidak mengukur INP.

## Regresi dan pengujian ulang

`pnpm check` lulus, 256 tes di 26 berkas dan 45 halaman statis. Sembilan kasus [ROADMAP](ROADMAP.md) lulus, termasuk simulasi diskon 10% khusus H1 dan H2. Berikut tagihan awal dalam rupiah.

| Kasus | Tagihan awal sesuai urutan | Bukti |
|---|---|---|
| W1, W5 | 250.000, 2.200.000 | [Harga dan batas DP](../tests/pricing.test.ts), termasuk ±1 rupiah di sekitar 5 dan 15 juta |
| W2, W3, W4, W6 | 1.100.000, 900.000, 950.000, 3.050.000 | [Infrastruktur](../tests/infrastructure.test.ts) |
| H1, H2 | 2.825.000, 6.325.000 | [Care](../tests/maintenance.test.ts), DP H2 2.475.000 atas jasa neto 4.950.000 |
| S1 | 500.000 | [Student Plus](../tests/quotation.test.ts) |

Jalankan `export APP_ENV=preview NEXT_PUBLIC_SITE_URL=https://qa.vourdev.id` di terminal lokal sementara lalu `pnpm build && pnpm exec next start -p 3391` dengan nomor bawaan. Dari terminal lain jalankan `ego-browser nodejs < tests/e2e/uat.mjs` untuk [matriks layout dan tautan](../tests/e2e/uat.mjs). Setelah menambahkan pemeriksaan titik tengah tautan, seluruh matriks lulus ulang. Pengujian gerak memakai skrip lokal `tests/e2e/motion.mjs` dengan nama TaskSpace baru karena nama bawaan sudah dimiliki sesi lama. Uji interaksi dan simulasi di tabel dilakukan terpisah.

**Belum dijalankan secara manual** di Safari macOS, Firefox, iOS maupun Android. Sebelum rilis, ulangi U01, U04–U07 dan U10 pada perangkat tersebut termasuk zoom browser 200%, sentuhan, fokus, dan validasi tujuan kontak dengan izin pemilik. Periksa juga inbox nyata dan status slot setelah DP terverifikasi. Perbaikan tata letak terbatas pada komponen. Token desain dan aturan bisnis tetap.
