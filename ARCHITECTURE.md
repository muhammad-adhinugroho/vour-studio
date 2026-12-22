# Fondasi vourdev

Tiket 01 menyediakan satu rute statis `/` untuk memeriksa identitas, tipografi, contoh biaya jasa dan pratinjau pesan. Navigasi, halaman fitur, kalkulator, konten terbit dan integrasi eksternal belum aktif.

## Menjalankan proyek

Gunakan Node 22.23 dan pnpm 11.25.0 sesuai `packageManager`. Jalankan `pnpm install --frozen-lockfile`, lalu `pnpm dev`. Tanpa berkas environment, situs berjalan dalam mode lokal. Salin [.env.example](./.env.example) ke `.env.local` untuk mencoba konfigurasi lain. Bangun ulang setelah mengubah nilai.

`pnpm check` menjalankan ESLint, Prettier, `next typegen` dan TypeScript strict, Vitest, lalu `next build`. CI memakai perintah yang sama dengan APP_ENV=preview. Jalankan `pnpm start` setelah build untuk memeriksa HTML, fokus keyboard, ukuran 375 dan 1440 px serta perilaku tanpa JavaScript. Pengujian lokal tidak memerlukan remote Git atau unduhan font saat build.

## Alur render dan data

- [App Router](./src/app/) memakai Server Components. Layout menetapkan bahasa, metadata dan font Latin lokal dari Fontsource melalui next/font. Halaman mengambil contoh biaya integer dari [konfigurasi harga](./src/config/pricing.ts) sesuai [KATALOG](./docs/KATALOG.md). Gunakan pemformat IDR tanpa pecahan. Pertahankan server Next untuk Route Handler mendatang.
- [Konfigurasi Next](./next.config.ts) memeriksa lingkungan sebelum build. Plugin @next/mdx mengenali ekstensi MDX dan memakai [pemetaan komponen](./src/mdx-components.tsx). Hanya gunakan sumber lokal tepercaya. Validasi frontmatter dan penyaringan publikasi sesuai [TEKNIS §2](./docs/TEKNIS.md) harus tersedia sebelum koleksi dibuka.
- [Komponen UI](./src/components/ui/) mengikuti pola shadcn/ui dengan Radix Slot, CVA dan Lucide. Button memakai type button secara default. Gunakan asChild dengan satu tautan atau summary asli. Beri Input label terlihat dan hubungkan bantuan atau error dengan aria-describedby. Komponen yang dipakai beberapa halaman berada di [shared](./src/components/shared/). Daftar lengkap dan larangannya ada di [DESIGN §10](./docs/DESIGN.md).
- [Tema Tailwind](./src/app/globals.css) memetakan palet ke peran semantik. Pakai Container dan page-grid untuk 4, 8 atau 12 kolom. Gunakan metadata untuk teks mono, numeric untuk angka dan price untuk nominal utama. Gunakan inverse untuk bidang gelap dan on-blue untuk bidang biru. Keduanya memakai ring fokus putih. Tambahkan inverse-form bila bidang gelap berisi form. Ikuti [DESIGN](./docs/DESIGN.md), termasuk larangan mengubah tema dalam tiket fitur di [AGENTS](./AGENTS.md).
- Utamakan CSS dan scroll native. Tidak ada pustaka animasi. Hormati reduced motion.

## Batas publikasi

[readSite](./src/config/site.ts) mendahulukan VERCEL_ENV atas APP_ENV. Mode local, development dan preview mengirim noindex dan nofollow. Alamat email kosong atau tidak valid menghasilkan disclosure pesan tanpa tujuan aktif. Tidak ada pengiriman pesan atau email otomatis.

Mode production memerlukan origin HTTPS, email publik, nomor WhatsApp internasional berupa digit, CONTACT_FROM dan CONTACT_TO berupa alamat email, RESEND_API_KEY serta CONTACT_DOMAIN_VERIFIED=true. Setel penanda terakhir hanya sesudah verifikasi domain di penyedia. Pemeriksaan lokal hanya memvalidasi konfigurasi. Kepemilikan nomor, keaktifan kunci dan pengiriman aktual perlu diuji sebelum rilis. Simpan rahasia di server dan pisahkan nilai per lingkungan. NEXT_PUBLIC_GA_ID opsional.

Lihat [PRD](./docs/PRD.md) untuk cakupan, [TEKNIS](./docs/TEKNIS.md) untuk batas data dan [ROADMAP](./docs/ROADMAP.md) untuk uji penerimaan.

## Pengukuran konversi (#25)

Aktifkan hanya di produksi dengan NEXT_PUBLIC_GA_ID dan GA_API_SECRET dari stream web yang sama saat build dan runtime. Gunakan properti dengan mata uang IDR. Nonaktifkan Enhanced Measurement dan pengumpulan data pengguna. Jangan memasang tag otomatis di halaman. Batasi trafik POST /api/analytics di firewall platform.

Browser mengirim event eksplisit ke server. Server memvalidasi nama dan parameter sebelum mengirim melalui [GA4 Measurement Protocol](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference). client_id berasal dari token acak per sesi tab. Gunakan jumlah ID unik untuk rasio sesi PRD. value dalam rupiah, duration dalam bulan Care. Klik WhatsApp terpisah dari percakapan dan DP yang direkap pemilik.

Hanya penerimaan email bisnis oleh Resend yang memicu generate_lead. Abaikan [respons replay](https://github.com/resend/resend-openapi/blob/main/resend.yaml) dengan header idempotent-replayed. Pengiriman analitik bersifat best effort. Respons pertama yang hilang atau gangguan GA4 bisa mengurangi hitungan. Gunakan inbox bisnis untuk rekonsiliasi.
