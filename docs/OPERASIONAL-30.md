# Rilis dan operasional vourdev · Tiket #30

**22 Desember 2026 — Belum dirilis.** Semua syarat di [kesiapan rilis #29](KESIAPAN-RILIS-29.md) yang berstatus tertahan masih terbuka. Dokumen ini berisi keputusan yang dibutuhkan, urutan rilis, pemulihan dan pemantauan. Belum ada bukti produksi. Hasil di bagian terakhir berasal dari kandidat lokal.

## Keputusan pemilik sebelum rilis

Akun Vercel yang masuk di mesin ini sudah memiliki proyek `vour-studio`. Proyek itu melayani `https://vour.dev`, situs vourdev sebelumnya, dari deployment produksi tanggal 6 November 2026.

| Keputusan | Alasan |
|---|---|
| Pakai `vour.dev` atau domain lain | PRD §7 belum menetapkan domain. `www.vour.dev` belum punya DNS. |
| Nasib URL lama bila memakai `vour.dev` | Sitemap situs lama memuat 38 URL. Hanya `/` dan `/projects` yang ada di situs baru. Sisanya, termasuk `/blog/*`, `/about` dan `/contact`, akan menjadi 404. Tentukan pengalihan per URL, arsip di subdomain, atau penghapusan sebelum mengganti situs. |
| Repo yang dihubungkan | Proyek Vercel punya alias cabang `main`, sedangkan checkout ini tidak punya remote. Bila proyek tersambung ke repo lama, push ke `main` di sana bisa langsung mengganti `vour.dev`. Periksa Settings → Git sebelum push pertama. |
| Paket Vercel dan versi Node | Situs ini komersial, jadi pastikan paketnya mengizinkan penggunaan bisnis. Proyek memakai Node 24.x, pengujian lokal memakai Node 22.23.5. Samakan ke 22.x atau ulangi `pnpm check` di Node 24. |
| Email pengirim dan penerima | MX `vour.dev` mengarah ke Cloudflare Email Routing dan SPF hanya mencantumkan Cloudflare. Domain pengirim perlu diverifikasi terpisah di Resend. |

## Urutan rilis

1. Commit seluruh sumber kandidat, lalu jalankan CI pada SHA tersebut. Saat dokumen ini ditulis, banyak berkas aplikasi belum dilacak Git.
2. Isi variabel produksi dan preview secara terpisah sesuai [pemeriksaan ulang konfigurasi](KESIAPAN-RILIS-29.md#pemeriksaan-ulang-konfigurasi). Pasang aturan firewall `contact`.
3. Buat deployment preview dari SHA itu. Jalankan smoke test dengan `SMOKE_STAGE=preview`, lalu ulangi UAT di Safari, Firefox, iOS dan Android.
4. Catat deployment produksi yang sedang aktif sebagai versi stabil. Untuk `vour.dev` saat ini nilainya `dpl_2bpA7dU4SakeD58rtdNV9ZPjKYUi`.
5. Setelah pemilik menyetujui rilis secara tertulis, bangun deployment produksi dari SHA yang sama. Nilai publik dibundel saat build, jadi jangan mempromosikan build preview.
6. Jalankan smoke test produksi dan pemeriksaan manual di bawah. Catat waktu, SHA, ID deployment dan hasil di tiket.

## Smoke test

[Skrip smoke test](../tests/e2e/smoke.mjs) hanya mengirim GET. Jalankan dari checkout SHA yang dirilis agar nominal dibandingkan dengan konfigurasi yang benar. Setel `NEXT_PUBLIC_WHATSAPP` bila produksi memakai nomor selain bawaan.

```bash
SMOKE_URL=https://domain-resmi node tests/e2e/smoke.mjs
```

Skrip memeriksa status dan H1 semua rute utama serta setiap URL sitemap, canonical, robots, noindex, 404, seluruh harga katalog, isi dan tujuan tautan WhatsApp, kebocoran penanda konfigurasi server, dan pengalihan ke HTTPS. Kode keluar 1 berarti ada kegagalan.

Pemeriksaan yang tetap manual:

- **HP dan desktop.** Selesaikan widget konsultasi, buka dialog pesanan dan bandingkan nominalnya dengan [KATALOG](KATALOG.md). Buka tautan WhatsApp tanpa menekan Kirim.
- **Form.** Kirim satu brief uji ke inbox yang sudah disetujui. Pastikan email bisnis dan konfirmasi masing-masing tiba satu kali, dan balasan mengarah ke nomor pengirim.
- **Slot.** Label ketersediaan harus tetap sama sesudah chat dan brief uji. Hanya pemilik yang mengubah [slot](../src/config/availability.ts) setelah DP terverifikasi, lalu membangun ulang situs.
- **GA4.** Buka laporan Realtime dan lakukan klik katalog serta brief uji. `generate_lead` muncul sekali. Di tab Network, `POST /api/analytics` hanya boleh memuat ID layanan, kategori, sumber, nilai dan durasi.
- **Search Console.** Verifikasi properti domain lewat DNS, kirim `/sitemap.xml`, lalu inspeksi Beranda, satu proyek dan satu artikel.

## Pemulihan

Lakukan segera bila harga salah, data bocor, atau form dan WhatsApp sama-sama gagal.

1. Kembalikan versi stabil dari folder yang sudah terhubung lewat `vercel link`. Perintah ini mengganti situs yang dilihat publik.

   ```bash
   vercel rollback <id-deployment-stabil> --scope zod3vs-projects
   ```

2. Bila hanya chat yang bermasalah, isi `NEXT_PUBLIC_WHATSAPP` dengan nomor yang benar lalu bangun ulang. Nilai kosong menggagalkan build produksi. Bila hanya GA4 yang bermasalah, kosongkan `GA_API_SECRET` lalu bangun ulang.
3. Bila kunci terbuka, cabut di Resend atau GA4 sebelum membuat yang baru. Rollback tidak mencabut kunci.
4. Ulangi smoke test pada domain publik. Rollback menahan domain di versi lama sampai ada promosi berikutnya, jadi promosikan perbaikan secara sadar.
5. Catat waktu, penyebab, ID deployment dan keputusan pemilik di tiket.

Untuk rilis pertama di domain baru belum ada versi stabil. Lepaskan domain dari proyek atau aktifkan Deployment Protection sampai perbaikan lolos smoke test.

## Minggu pertama

Pemilik menunjuk satu orang untuk pemeriksaan harian selama tujuh hari.

| Pemeriksaan | Sumber | Tindakan |
|---|---|---|
| Smoke test produksi | Perintah di atas | Kegagalan harga, chat atau form memicu pemulihan |
| Respons `/api/contact` | Log Vercel | Periksa setiap 502 dan 503 pada hari yang sama. 503 berulang bisa berarti aturan firewall `contact` hilang. Tinjau batas permintaan bila 429 mengenai pengunjung asli |
| Email gagal atau bounce | Resend | Cocokkan jumlah email bisnis yang diterima dengan inbox |
| 404 dan pengindeksan | Log Vercel, Search Console | Tambahkan pengalihan untuk URL lama yang masih dikunjungi |
| Waktu respons brief | Inbox bisnis | Setiap brief dibalas dalam satu hari kerja |

## Baseline 30 hari

Mulai hitung dari hari rilis dan jangan mengubah susunan CTA selama periode ini. Hitung client ID unik di GA4, bukan jumlah event. Client ID dibuat per sesi tab, jadi laporan pengguna GA4 setara dengan sesi pada PRD §1.

| Ukuran | Pembilang / penyebut | Sumber |
|---|---|---|
| Widget | `complete_consultation` / `start_consultation` | GA4 |
| Katalog | `click_whatsapp` setelah `select_package` / `select_package` | GA4 |
| Student Pack | `click_whatsapp` dengan source `student` / `view_student_pack` | GA4 |
| Brief | `generate_lead` / `start_brief` | GA4, cocokkan dengan inbox |
| Percakapan | Chat WhatsApp yang benar-benar masuk | Rekap manual pemilik |
| DP | Proyek dengan DP terverifikasi | Rekap manual pemilik |

Simpan rekap manual berupa tanggal, sumber dan ID layanan saja. Nama, nomor dan isi chat tetap di WhatsApp dan inbox.

## Serah terima akses

Catat pemegang akses untuk Vercel, DNS, Resend, GA4, Search Console, inbox bisnis dan repo. Undang tiap orang dengan akunnya sendiri. Simpan secret hanya di pengelola kata sandi dan variabel lingkungan Vercel, jangan di Git, tiket atau chat.

## Bukti kandidat lokal

Dijalankan 22 Desember 2026 pada workspace develop di atas `3cdca2e`, termasuk perubahan yang belum di-commit. Node 22.23.5, Next 16.5.3, konfigurasi dan origin sintetis, semua server terikat ke loopback. Tidak ada email atau chat yang dikirim.

| Pemeriksaan | Hasil |
|---|---|
| Smoke test, build produksi `qJVhLnhiVZiX1-Rig6M41` | Lulus. 36 halaman, 36 URL sitemap, 206 tautan chat, 16 skrip |
| Smoke test, build preview `u9n3PiWt_F65zKub2mXKB` | Lulus. 8 halaman, noindex, sitemap kosong |
| Uji negatif | Skrip keluar dengan kode 1 saat preview diperiksa sebagai produksi, saat origin dan nomor chat salah, dan saat tarif di konfigurasi berbeda dari halaman |
| [Matriks layout dan tautan](../tests/e2e/uat.mjs) | Lulus di build produksi. 336 kombinasi, 11 rute dari 320 sampai 1440 px, dengan dan tanpa JavaScript |
| [Pengujian gerak](../tests/e2e/motion.mjs) | 34 dari 34 lulus di build preview |

HTTPS, domain, Search Console, GA4, inbox, firewall dan rollback belum diuji karena belum ada rilis.
