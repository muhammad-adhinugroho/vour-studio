# Lampiran PRD · Katalog dan ketentuan proyek

[Kembali ke PRD](PRD.md) · [Aturan implementasi](TEKNIS.md)

Semua harga dalam rupiah. Durasi pengerjaan dalam hari kerja sejak persyaratan mulai terpenuhi. Garansi dalam hari kalender sejak serah terima resmi. Harga custom adalah batas awal untuk penawaran, bukan janji biaya seluruh fitur.

## 1. Website

Semua paket reguler memakai template sesuai brand, responsive, animasi dasar, WhatsApp, SEO dasar, Google Analytics dan Search Console. Domain dan hosting terpisah. Klien menyediakan materi. Serahkan source code setelah lunas. Desain dari nol, animasi kompleks, integrasi ekstra, tambahan fitur, multibahasa dan copywriting penuh perlu penawaran tambahan.

| Paket | Harga | Hari kerja | Revisi minor | Garansi | Infrastruktur / care minimum |
|---|---:|---:|---:|---:|---|
| Landing Page | 500.000 | 2–3 | 2 | 7 | Static / Basic |
| Personal Portfolio | 750.000 | 3–5 | 2 | 7 | Static / Basic |
| Company Profile · Rekomendasi | 1.500.000 | 5–7 | 3 | 14 | Static / Business |
| Katalog Produk | 2.000.000 | 7–10 | 3 | 14 | Static / Business |
| Booking & Reservasi | 3.000.000 | 10–14 | 3 | 30 | Dynamic / Pro |
| Toko Online | 5.500.000 | 15–21 | 3 | 30 | Dynamic / Pro |

### Batas tiap paket

- **Landing Page** — 1 halaman, 6 section di luar navbar dan footer, form ke WhatsApp, hover dan scroll sederhana. Tanpa CMS.
- **Personal Portfolio** — 3 halaman, 10 karya awal, 3 kategori, galeri lightbox, filter, modal detail, CV, media sosial dan form WhatsApp. Halaman studi kasus individual, blog dan CMS merupakan tambahan.
- **Company Profile** — 5 halaman fleksibel dengan kompleksitas setara, 8 layanan, 10 proyek, galeri, 6 anggota tim, 6 testimoni, 10 FAQ, Maps 1 lokasi, form WhatsApp dan perapian teks ringan. Detail terpisah dan CMS merupakan tambahan.
- **Katalog Produk** — 5 halaman utama dan detail bertemplate di luar kuota. Input 30 produk, 5 kategori, 4 foto per produk, SKU, spesifikasi, status manual, varian sederhana tanpa selisih harga, opsi sembunyikan harga, pencarian, filter, sorting, produk terkait dan unggulan, bagikan tautan, pesan WhatsApp berisi produk dan varian. Tanpa CMS, keranjang, checkout, kalkulasi ongkir dan stok otomatis. CMS berbayar mengubah kebutuhan hosting.
- **Booking & Reservasi** — 5 halaman, 10 layanan awal, satu cabang dan satu kalender. Durasi per layanan, slot harian, satu reservasi aktif per rentang waktu, cegah bentrok saat penyimpanan. Pending menahan slot 30 menit lalu dilepas jika belum dikonfirmasi. Nomor reservasi, pesan WhatsApp dikirim pelanggan, pembayaran manual, tanpa akun pelanggan. Dashboard satu admin mengelola reservasi, layanan, harga, hari libur, jam, blokir slot, pencarian dan filter. Termasuk database dan panduan. Multi-staff, multi-resource, multi-hari, DP otomatis, API WhatsApp dan sinkronisasi kalender merupakan tambahan.
- **Toko Online** — 5 halaman informasi di luar halaman sistem, input awal 50 produk, 10 kategori, 5 foto per produk, 2 atribut, 20 kombinasi varian per produk saat input, harga dan stok per varian, 3 banner. Keranjang, guest checkout, akun, alamat, riwayat, invoice, voucher sederhana, notifikasi email, pencarian, filter, produk terkait dan tracking transaksi dasar. Satu toko, penjual, gudang, produk fisik, domestik IDR. Satu admin mengelola katalog, pesanan, pelanggan, stok, pembayaran, pengiriman, voucher, banner, pengaturan toko, laporan dan CSV. Kuota input awal tidak membatasi penambahan mandiri sesuai infrastruktur.

**Level 2 Toko Online** — Midtrans untuk satu gateway. Validasi notifikasi server, nominal dan identitas transaksi, cegah duplikasi, cek ulang status terlambat, tahan stok hingga batas bayar dan lepaskan saat kedaluwarsa. Transfer manual diverifikasi lewat mutasi. RajaOngkir menghitung ongkir dan menampilkan riwayat saat tracking dibuka atau disegarkan. Admin memasukkan resi. Sediakan tautan privat untuk guest, status terakhir dan tautan kurir bila tersedia. Jangan jadikan ongkir nol saat API gagal. Pisahkan status pembayaran, pesanan dan pengiriman. Level 3 berupa booking ekspedisi, cetak label, resi, pickup dan webhook pengiriman otomatis dikenai biaya tambahan. Persetujuan akun merchant, biaya transaksi dan layanan pihak ketiga di luar paket.

## 2. Website Custom & Aplikasi

Empat kartu. Harga awal mencakup analisis dan desain sesuai paket, file Figma untuk desain yang dibuat, source code setelah lunas, serta dua putaran revisi desain. Finalisasi melalui scope tertulis. Server, domain, langganan eksternal dan maintenance terpisah.

| Kartu | Mulai | Hari kerja | Revisi development | Garansi |
|---|---:|---:|---:|---:|
| Custom Website | 3.500.000 | 14–21 | 2 | 30 |
| Web Application | 7.500.000 | 21–35 | 3 | 60 |
| PWA | 9.500.000 | 25–40 | 3 | 60 |
| Mobile Application · Android | 12.000.000 | 30–45 | 3 | 90 |

- **Custom Website** — 5 halaman informasional, wireframe, desain Figma dari nol, komponen dasar, interaksi khusus sederhana, form email, SEO, analytics, aksesibilitas dasar dan optimasi performa. CMS, backend dan animasi kompleks sesuai penawaran.
- **Web Application** — 3 modul sederhana, 2 role, autentikasi dan otorisasi, dashboard, CRUD, filter, pagination, CSV, API, database, upload sederhana dan log aktivitas penting. Contoh tiga modul inventaris adalah data barang, masuk dan keluar. Dokumentasi dan satu training 60 menit.
- **PWA** — Fondasi aplikasi setara Web Application, mobile-first, manifest, service worker, instalasi, cache aset, fallback offline, data tertentu read-only, indikator koneksi, satu jenis push sesuai dukungan dan izin. Penulisan offline, sinkronisasi dan penanganan konflik merupakan tambahan. **Upgrade PWA** mulai 2.000.000, 5–10 hari, garansi 14 hari, audit kode, instalasi, ikon, caching aset, fallback dan panduan. Tanpa backend baru, push, redesign besar dan data offline khusus.
- **Mobile Android** — Flutter atau React Native, 15 layar aplikasi unik, 3 modul sederhana, 2 role, autentikasi, profil, cache, fallback, satu jenis push, upload, backend, database dan dashboard web standar di luar kuota layar. Dua sesi training 60 menit. Build, signing, listing, screenshot dasar dan pengajuan awal Play Store. Akun dan biaya atas nama klien. Review dan persetujuan di luar kendali studio. Sembunyikan iOS dari katalog.
- **Standar aplikasi** — Validasi server, otorisasi, penyimpanan kredensial aman, HTTPS, rate limit, error handling, backup sesuai infrastruktur, testing alur utama, UAT, dokumentasi dan deployment sesuai kontrak. Audit keamanan independen terpisah.

## 3. Siap Online, Paket Hemat dan Maintenance

| Komponen | Tarif |
|---|---:|
| Domain standar per tahun | 200.000 |
| Static Hosting per tahun | 150.000 |
| Dynamic Hosting per tahun | mulai 650.000 |
| Static + domain | 350.000 |
| Dynamic + domain | mulai 850.000 |

Biaya perpanjangan memakai tarif tahunan tanpa biaya pembuatan ulang. Domain di atas alokasi, kapasitas tambahan dan perubahan tarif perlu persetujuan. Konfirmasi biaya aktual provider sebelum publikasi. Infrastruktur existing yang kompatibel tidak ditagih lagi. Custom mengikuti penawaran. CMS aktif atau backend memakai Dynamic dan evaluasi ulang Care.

**Siap Online tahun pertama** — Dengan domain dan hosting lengkap, urutan enam paket menghasilkan 850.000, 1.100.000, 1.850.000, 2.350.000, mulai 3.850.000 dan mulai 6.350.000.

**Hybrid managed hosting** — Domain, data, analytics dan akun provider bisnis milik klien. Beri vourdev akses delegasi. Hosting bisa dikelola studio atau klien. Managed hosting meliputi DNS, SSL, deployment awal, monitoring dasar, backup kode, backup database mingguan untuk Dynamic, gangguan infrastruktur dan pemulihan jika backup tersedia. Maintenance menambah perawatan aplikasi. Pisahkan tanggung jawab agar pekerjaan sama tidak ditagih dua kali.

Ingatkan perpanjangan H−30, H−14, H−7 dan H−1. Untuk hosting dalam kendali studio dan bila diizinkan provider, penangguhan H+7, jadwal penghapusan H+30 setelah pemberitahuan final dan kesempatan ekspor. Domain mengikuti registrar. Klien berhak memperoleh aset dan ekspor sesuai kontrak. Migrasi aktif dapat ditagihkan. Pengingat ditangani operasional, tanpa sistem penagihan otomatis di MVP.

| Care | Per bulan | Cakupan kumulatif |
|---|---:|---|
| Basic | 150.000 | Monitoring website, cek domain dan SSL, pengingat, backup, error ringan, teks dan gambar |
| Business | 300.000 | Basic + produk, katalog, artikel, optimasi ringan, keamanan dan dependency |
| Pro | 500.000 | Business + server, database, error server, pemulihan, troubleshooting API existing dan prioritas |
| Custom | mulai 1.000.000 | Web app, PWA, mobile dan kebutuhan khusus sesuai penawaran |

**Tanpa kuota jumlah permintaan atau menit.** Antrekan pekerjaan sesuai prioritas dalam cakupan paket dan penggunaan wajar. Fitur baru, redesign, perubahan arsitektur dan migrasi besar terpisah. Penanganan domain habis mencakup bantuan teknis dan administrasi, biaya perpanjangan tetap ditagih. Care dan garansi berjalan bersamaan setelah peluncuran atau serah terima sesuai kesepakatan. Website pihak lain perlu audit.

**Paket Hemat** — Pilih paket website, infrastruktur, Care minimal atau lebih tinggi dan durasi 3 / 6 / 12 bulan. Default 6 bulan. Diskon hanya untuk pembuatan website saat pembelian awal. Simulasi sementara memakai 5% / 10% / 15%. Persentase belum dikonfirmasi eksplisit. Jangan tampilkan promo produksi sebelum tarif disahkan. Maintenance dibayar penuh di muka dan diperpanjang dengan tarif normal.

## 4. Student Pack

Banner menuju /student-pack, terpisah dari tab. Manfaat utama berupa template fullstack, source code, instalasi dan pendampingan teknis. Laravel, Blade dan MySQL menjadi detail teknis, tanpa headline khusus Laravel.

| Paket | Harga | Fitur | Penyediaan / dukungan |
|---|---:|---|---|
| Basic | 300.000 | Login, dashboard, 1 contoh CRUD, 1 role, pencarian, pagination, migration, seeder, README, bantuan instalasi | 1 hari kerja / 3 hari |
| Plus | 500.000 | Fondasi Basic dengan 3 contoh CRUD, 2 role, contoh upload dan PDF, sesi penjelasan 60 menit | 1–2 hari kerja / 7 hari |

Contoh tema inventaris, perpustakaan dan kasir. Tawarkan hanya template siap pakai. Mahasiswa mengembangkan tugasnya sendiri. Tanpa pengerjaan ujian, laporan atau tugas untuk dikumpulkan sebagai karya sendiri, jaminan nilai, hosting maupun desain dari nol.

## 5. DP, serah terima dan pembatalan

**Teks wajib pada detail paket, proses, FAQ, quotation dan invoice**

> DP adalah tanda jadi dan konfirmasi pemesanan slot. Kami mulai mengerjakan proyek setelah DP terverifikasi, ruang lingkup disepakati, dan materi serta akses yang diperlukan lengkap. Konsultasi awal gratis.

Untuk skema bayar penuh, pembayaran awal menggantikan DP. Respons awal maksimal satu hari kerja. Konfirmasi slot dilakukan manual setelah pembayaran terverifikasi. Tidak ada pemotongan slot dari klik, pengisian form atau invoice yang belum dibayar.

| Nilai jasa development setelah diskon | DP | Termin milestone | Pelunasan |
|---|---:|---:|---:|
| Hingga 5.000.000 | 50% | — | 50% |
| Di atas 5.000.000 sampai 15.000.000 | 40% | 30% | 30% |
| Di atas 15.000.000 | 30% | 40% | 30% |

Domain, hosting, maintenance untuk durasi terpilih, serta Student Pack dibayar 100% di muka. Transfer bank atau QRIS bila tersedia, invoice PDF dan verifikasi manual di luar situs.

1. Konsultasi gratis dan estimasi.
2. Quotation, ruang lingkup, deliverables, milestone, jadwal, revisi, garansi dan invoice DP.
3. Verifikasi DP, kelengkapan materi, desain dan persetujuan.
4. Development dan staging. Tagih termin kedua jika milestone tertulis tercapai.
5. Uji fungsi, responsive, performa, UAT, revisi dan persetujuan.
6. Pelunasan, deployment, domain, SSL, analytics, penyerahan akses, dokumentasi, training dan aset.
7. Garansi dan maintenance sesuai perjanjian.

**Revisi** — Satu putaran adalah satu kumpulan masukan dalam scope. Koreksi kesalahan implementasi tidak memakai kuota. Perubahan besar memerlukan persetujuan biaya dan waktu sebelum pekerjaan. Revisi tambahan mulai 50.000 per putaran reguler, 100.000 dinamis, 250.000 desain custom. Aplikasi dan fitur baru berdasarkan kompleksitas.

**Pembatalan** — Terima permohonan tertulis lewat email atau WhatsApp. Rinci pekerjaan aktual, milestone dan bukti biaya eksternal, lalu kembalikan bagian belum dipenuhi sesuai hak konsumen. Tidak ada DP hangus otomatis. Jika studio membatalkan, kembalikan nilai yang belum dipenuhi. Ketidaksesuaian hasil perlu dikoreksi atau diselesaikan sesuai hak klien. Refund disetujui diproses maksimal 7 hari kerja atau lebih cepat bila diwajibkan. Serahkan hasil terbayar sesuai kontrak.

**Menunggu klien** — Ingatkan pada hari kerja ke-3 dan ke-7. Hari kalender ke-14 jeda, ke-30 nonaktif, ke-60 evaluasi penutupan tertulis. Jadwalkan ulang sesuai slot dan evaluasi perubahan scope. Hitung pembayaran terdahulu terhadap progres.

**Garansi** — Bug terhadap spesifikasi, termasuk integrasi dan deployment oleh studio. Perubahan pihak lain, gangguan eksternal dan biaya perpanjangan dikecualikan sejauh bukan tanggung jawab studio. Prioritas respons awal untuk laporan bug kritis 4 jam kerja, tinggi 8 jam kerja, normal 1 hari kerja dan visual minor 2 hari kerja. Tetap akui kontak masuk dalam satu hari kerja. Waktu perbaikan tergantung diagnosis.

**Aset** — Setelah lunas serahkan source code, data, akses dan file desain sesuai paket. Domain, data, konten dan branding milik klien. Komponen reusable dan lisensi pihak ketiga mengikuti kontrak. Publikasi karya klien perlu izin dan tunduk NDA.
