# vourdev · Spesifikasi teknis MVP

[PRD](PRD.md) · [Aturan bisnis](KATALOG.md) · [Roadmap](ROADMAP.md)

Kontrak berikut menjadi acuan implementasi. Belum ada aplikasi atau integrasi aktif dalam repo.

## 1. Arsitektur

- Next.js App Router, TypeScript strict, pnpm dan lockfile. Server Components dan halaman statis secara default. Bangun slug dari MDX saat build. Hindari ekspor statis penuh karena ada POST /api/contact.
- Tailwind CSS dan CSS variables, komponen custom, Radix UI, Lucide, next/font. Batasi Client Components pada menu, jam, interaksi, animasi, filter, form dan kalkulator.
- GSAP, ScrollTrigger, Lenis, Embla Carousel saat testimoni aktif. React Hook Form dan Zod untuk brief, Resend di server saja. GA4 dan Search Console.
- GitHub private, develop untuk integrasi, preview per PR, main untuk produksi di Vercel. Pisahkan kredensial lokal, preview dan produksi. Gunakan paket hosting yang cocok untuk penggunaan bisnis setelah biaya dikonfirmasi. Tidak ada CMS, database lead atau server terpisah.
- ESLint, Prettier, pemeriksaan tipe, Vitest, Playwright dan production build sebelum merge.

| Lokasi target | Tanggung jawab |
|---|---|
| src/app | layout, halaman PRD, dynamic segments, not-found, sitemap.ts, robots.ts, api/contact/route.ts |
| src/components | layout, sections, ui, animations, pricing, consultation, forms, projects, articles |
| src/config | site, availability, navigation, pricing, maintenance, infrastructure, consultation, whatsapp |
| src/lib | pricing, mdx, validation, whatsapp, seo, analytics, mail |
| content/{projects,articles,student-pack} | MDX lokal dari penulis tepercaya |
| public/images/brand | vourdev-logo.jpeg asli, turunan ikon setelah ditinjau |
| tests | unit, integrasi dan E2E |

## 2. Data, placeholder dan publikasi

Contoh konfigurasi awal. Nilai null dirender sebagai label internal di preview bila diperlukan. Jangan membuat link ke nomor, alamat atau profil palsu.

```ts
const site = {
  name: "vourdev", locale: "id-ID", timeZone: "Asia/Jakarta",
  domain: null, whatsapp: null, email: null, city: null,
  founder: null, officeHours: null, socials: [],
  availability: { status: "unknown", slots: null, validUntil: null },
  testimonialsEnabled: false,
  promoRatesApproved: false,
}
```

Status manual unknown/open/limited/full/waitlist/holiday. Kedaluwarsa kembali ke unknown. Saat penuh, arahkan ke permintaan jadwal berikutnya, tanpa menjanjikan tanggal. Jam diinisialisasi di klien dengan Intl.DateTimeFormat, hindari hydration mismatch dan hentikan interval saat unmount.

**Variabel environment** — Dokumentasikan di .env.example tanpa nilai asli. NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_WHATSAPP, NEXT_PUBLIC_GA_ID dan NEXT_PUBLIC_CONTACT_EMAIL hanya untuk data publik. RESEND_API_KEY, CONTACT_FROM, CONTACT_TO dan konfigurasi pencegah spam tetap di server. Preview gunakan mock mailer dan pratinjau teks chat. Produksi harus menolak konfigurasi kontak utama yang kosong, placeholder, atau domain pengirim belum siap. Analytics boleh dinonaktifkan jika ID belum tersedia.

**Konten MDX** — Validasi frontmatter dengan Zod sebelum build. Field bersama slug unik per koleksi, title, summary, cover, coverAlt, published, publishedAt dan featured. Slug berasal dari nama file atau harus identik. Gunakan tanggal dengan zona waktu eksplisit. Terbit bila published benar dan publishedAt tidak di masa depan pada waktu build. Lakukan rebuild untuk publikasi terjadwal.

- Project menambah kind (concept/internal/client), service (website/web-app/pwa/mobile), industry, features, stack, featuredOrder, year opsional, dan metadata klien atau URL bila diizinkan. Pada v1 semua kind harus concept. Larang testimoni, nama klien dan klaim dampak bisnis nyata pada concept.
- Article menambah author, category dan relatedProjects berupa array slug. Bentuk indeks balik per proyek dari artikel saat build. Hanya referensi yang terbit ditampilkan, slug tak dikenal menyebabkan build gagal. Deduplicate, urutkan terbaru dan sembunyikan blok kosong. Hitung waktu baca dan daftar isi dari konten.
- Student template menambah preview, packageIds, learningGoals dan stack. Hanya tampilkan yang sudah tersedia. Laravel boleh muncul dalam detail teknis.
- Urutkan proyek pilihan dengan featuredOrder lalu slug, maksimal 4. Artikel Home berdasarkan publishedAt terbaru, maksimal 3. Pastikan slug draft, konten mendatang dan referensi privat tidak bocor ke pencarian, sitemap atau bundle klien.

## 3. Kontrak harga

Seluruh angka [katalog](KATALOG.md) dimasukkan sekali ke konfigurasi bertipe. Simpan integer rupiah dan format dengan Intl.NumberFormat id-ID tanpa desimal. Gunakan fungsi murni yang sama untuk kartu, widget, form, email dan chat.

```ts
type EstimateInput = {
  serviceId: string
  mode: "service" | "online" | "bundle" | "care" | "student"
  ownsDomain?: boolean
  hosting?: "none" | "compatible" | "unverified" | "unknown"
  careId?: "basic" | "business" | "pro" | "custom"
  months?: 3 | 6 | 12
}
type Estimate = {
  kind: "fixed" | "from" | "quote"
  serviceNet: number | null
  discount: number
  infrastructure: number
  prepaidCare: number
  total: number | null
  developmentDP: number | null
  dueAtStart: number | null
  laterPayments: number[]
  annualRenewal: number
  monthlyCare: number
  notes: string[]
}
```

1. Validasi ID, mode, tipe hosting, durasi dan tier minimum. Tolak kombinasi yang tidak sah. Gunakan configuration version untuk mendeteksi perubahan di antara halaman dan submit.
2. Website Only mengecualikan infrastruktur. Siap Online dan Hemat menambah domain bila belum punya dan hosting sesuai kelas bila dibutuhkan. Hosting unverified memberi estimasi bersyarat beserta alternatif biaya penggantian. Unknown menampilkan dua skenario. Jangan hitung ganda. Harga minimum Dynamic tetap berlabel “mulai”.
3. Paket Hemat hanya untuk enam website dengan care sesuai tier atau lebih tinggi. Diskon = pembulatan rupiah terdekat dari harga pembuatan × tarif. Tarif default produksi tidak aktif sampai disetujui. Saat belum disetujui sembunyikan nominal promo, badge penghematan dan klaim diskon. Gunakan permintaan penawaran untuk Hemat. Saat aktif, default 6 bulan. Simulasi 3/6/12 menggunakan 5/10/15 persen.
4. Jasa neto = jasa − diskon. Total = jasa neto + infrastruktur + tarif Care × bulan. Perpanjangan tahunan hanya untuk infrastruktur yang dikelola. Tampilkan biaya Care bulanan terpisah. Jangan menambah renewal ke total awal.
5. Tentukan persentase termin dari jasa neto. Bulatkan DP dan termin kedua ke rupiah terdekat, termin akhir menjadi selisih. Tagihan awal = DP + infrastruktur + seluruh Care terpilih. Student dan pembelian mandiri Care/infrastruktur 100% di muka, tanpa DP tambahan.
6. Untuk custom, estimasi minimum boleh ditampilkan. Biaya infrastruktur dan DP final menunggu quotation. Jangan menampilkan harga nol untuk kebutuhan belum jelas. Gunakan total null untuk quote. Server menghitung ulang dari ID, tidak mempercayai harga yang dikirim klien.

Tab membaca /?tab=website#harga, /?tab=custom#harga atau /?tab=bundling#harga. Fallback ke website. Dukung Back/Forward. Simpan filter nonpribadi saja di URL. Reset opsi turunan yang tidak kompatibel ketika pilihan berubah.

## 4. WhatsApp dan brief

Semua tautan dibuat oleh satu fungsi buildWhatsAppLink(context). Nomor tujuan dari konfigurasi bisnis berformat internasional digit saja. Normalisasi awalan 08 ke 628 untuk nomor Indonesia. Pertahankan nomor internasional valid. Bangun URL https://wa.me/{nomor} dengan parameter text di-encode sekali. Jangan membuka chat tanpa template. Pengguna boleh menyunting dan mengirim sendiri. Sediakan tautan dasar terisi dari server bila JavaScript tidak aktif.

| Konteks | Contoh pesan dasar |
|---|---|
| Floating, footer, kontak | Halo vourdev! Saya ingin konsultasi tentang proyek saya. Bisa dibantu? |
| Widget | Halo vourdev! Saya butuh {tujuan}. {statusInfrastruktur}. Rekomendasinya {paket} dengan estimasi {harga}. Boleh diskusi? |
| Website | Halo vourdev! Saya tertarik paket {paket} seharga {harga}. {cakupanHosting}. Bagaimana proses pemesanannya? |
| Custom | Halo vourdev! Saya ingin membahas {layanan}, mulai {harga}. Kebutuhan utama saya {tujuan}. |
| Siap Online | Halo vourdev! Saya memilih {paket} dengan {infrastruktur}. Total awal {total} dan perpanjangan {renewal}. Bisa dibantu? |
| Hemat | Halo vourdev! Saya tertarik {paket}, jasa {harga}, diskon {diskon}, infrastruktur {infra}, {care} selama {durasi} senilai {biayaCare}. Estimasi total {total}. Boleh cek jadwal? |
| Maintenance | Halo vourdev! Saya ingin konsultasi {care} dengan tarif {tarif} per bulan untuk {jenis}. |
| Student | Halo vourdev! Saya tertarik {paket} seharga {harga}. Saya ingin membahas {template} dan pendampingannya. |
| Project | Halo vourdev! Saya melihat {judul} ({jenisProyek}) di {url}. Saya ingin membahas kebutuhan serupa. |
| Artikel | Halo vourdev! Setelah membaca {judul} di {url}, saya ingin konsultasi tentang {topik}. |
| Brief | Halo vourdev! Saya ingin membahas {layanan}. {ringkasan}. {anggaran}. {target}. Bisa dibantu? |

Susun kalimat lengkap per field yang tersedia. Hilangkan baris kosong, placeholder, potongan kalimat tanpa nilai, dan harga yang belum diketahui. Pertahankan label “mulai”. Saat belum memilih template, tanyakan pilihan yang tersedia. Tampilkan pratinjau ringkasan brief dan minta tindakan eksplisit sebelum meneruskan ke WhatsApp. Jangan sertakan email, nomor pelanggan atau tautan privat secara otomatis. Jangan rekam URL chat lengkap di analytics.

### POST /api/contact

- Terima JSON berisi submissionId, source, serviceId, estimateInput opsional, projectSlug opsional, description, name, whatsapp, contactMethod, email opsional, consent serta detail bisnis opsional dari PRD. Simpan draft di sessionStorage per tab, pulihkan saat refresh, hapus setelah sukses atau reset. Tidak ada file dan tidak ada data pribadi di query string situs.
- Skema bersama klien/server. Trim, batasi panjang dan ukuran payload, cek email jika diminta, hanya URL http/https, format telepon valid, consent harus true. Tidak mengambil isi URL kiriman. Escape isi template email. Penerima dan pengirim tetap dari konfigurasi server.
- Cek origin, honeypot, limit request di lapisan platform, validasi server. Gunakan ID unik per pengajuan dan kunci idempotensi konsisten untuk retry payload yang sama. Hindari bergantung pada memori satu instance. Button disabled selama submit. Pertimbangkan Turnstile bila spam meningkat.
- Kirim ke inbox bisnis lebih dahulu. Subjek memuat layanan dan nama bisnis yang disanitasi. Sertakan ringkasan, sumber CTA, estimasi terhitung, nomor dan tautan balasan WhatsApp kontekstual. Konfirmasi pelanggan bila email ada. Jika email kedua gagal, jangan kirim ulang brief bisnis. Jangan log isi brief.
- Respons 200 setelah penyedia menerima email utama, 400 untuk field tidak valid, 429 untuk pembatasan, 502/503 untuk kegagalan layanan. Tampilkan error ramah, pertahankan draft, beri pilihan WhatsApp. Tanpa database lead, inbox bisnis menjadi arsip. Tetapkan akses dan masa simpan inbox sebelum rilis.

## 5. Sistem visual dan aksesibilitas

| Token | Nilai |
|---|---|
| Warna | Ink #171717, white #FFFFFF, soft #F5F5F5, Electric Blue #3548FF, muted #626262, border #E5E5E5, status #16834A |
| Huruf | Space Grotesk heading, Inter UI dan body, IBM Plex Mono jam dan metadata |
| Skala desktop / mobile | Hero 88–104 / 44–56 px, H2 64–80 / 36–44, body 16–18 / 16. Gunakan clamp dan cek kata panjang |
| Grid | Maksimum 1440 px, 12/8/4 kolom, padding desktop 5vw, mobile 20–24 px, jarak section 120–160 / 72–96 px |
| Bentuk | Sudut kartu 12–16 px, gambar 12–20 px, CTA pill, divider 1 px, shadow minimal |
| Layout | Konsultasi 5:7, kontak 40:60, projects 2 kolom, artikel 3, seluruhnya 1 kolom pada HP. Tab mendukung geser horizontal tanpa overflow halaman |

Navbar slide 300 ms, heading per baris 800–1000 ms, showcase 900 ms, hover 250 ms, reveal section 400–600 ms, tab 300 ms, harga dan FAQ 350 ms, transisi halaman 400–600 ms. Marquee 25–40 detik. Timeline sticky desktop menjadi daftar vertikal mobile. Kursor khusus hanya pada pointer presisi. Floating WA 56/48 px, tidak menutupi CTA atau keyboard.

Pertahankan scroll native untuk reduced motion, nonaktifkan parallax dan marquee otomatis, hindari konten awal tersembunyi, bersihkan animator dan listener saat navigasi. Hormati anchor, fokus keyboard, tombol Escape dan pengembalian fokus modal. Label error terhubung ke field, hasil estimasi diumumkan melalui aria-live tanpa membaca setiap frame. Uji kontras dan zoom 200%. Jangan mengandalkan warna untuk status.

## 6. SEO, performa dan pengukuran

- Dokumen lang=id, judul dan deskripsi unik. Home menargetkan “jasa pembuatan website dan aplikasi”. Gunakan judul “Jasa Pembuatan Website & Aplikasi Profesional | vourdev”. Student Pack fokus belajar dari template. Detail proyek fokus kebutuhan industri, artikel fokus intent spesifik.
- Canonical absolut dari domain valid, hapus parameter tab/filter. sitemap.xml dan robots.txt berdasarkan rute publik. Preview noindex. OG image, alt, breadcrumb, satu H1, tautan internal, 404 nyata. JSON-LD Organization, WebSite, Service, Offer, Article, BreadcrumbList dan CreativeWork hanya bila sesuai data terlihat. Jangan menghasilkan AggregateRating rekaan.
- Gambar responsif AVIF/WebP, optimalkan LCP hero, tentukan dimensi, lazy load di bawah fold, self-host font, tunda skrip tambahan. Target Lighthouse performa desktop ≥95 dan mobile ≥90, accessibility, SEO dan best practices ≥95. Sasaran data lapangan p75 LCP ≤2,5 detik, INP ≤200 ms, CLS ≤0,1. Pisahkan hasil lab dari data nyata.
- GA4 setelah konfigurasi privasi. Event click_whatsapp, start_consultation, complete_consultation, view_pricing, select_package, change_pricing_tab, calculate_bundle, view_project, view_student_pack, start_brief, generate_lead, click_project_cta. Emit generate_lead sekali saat email utama diterima provider. Izinkan hanya ID layanan, kategori, sumber, nilai IDR dan durasi. Cegah auto-tracking link keluar atau form membocorkan nomor, isi pesan maupun URL privat.
- Pantau Search Console setelah domain terverifikasi. Landing page SEO tambahan per layanan masuk fase berikutnya.

Referensi implementasi dari pembahasan — [Next.js MDX](https://nextjs.org/docs/app/guides/mdx), [Metadata](https://nextjs.org/docs/app/getting-started/metadata-and-og-images), [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers), [Resend](https://resend.com/docs/send-with-nextjs), [Google structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data), [Web Vitals](https://web.dev/articles/vitals).
