# vourdev · Panduan desain antarmuka

**MVP v1** · [PRD](PRD.md) · [Katalog & ketentuan](KATALOG.md) · [Spesifikasi teknis](TEKNIS.md) · [Logo asli](../public/images/brand/vourdev-logo.jpeg)

Halaman harus menjawab tiga pertanyaan dengan cepat. Apa yang bisa dibuat? Berapa biaya awal dan biaya berulangnya? Bagaimana cara membicarakan proyek? Beri ruang luas untuk karya, rapatkan informasi yang perlu dibandingkan, dan letakkan tindakan berikutnya tepat di dekat hasil pilihan.

Dokumen ini mengatur tampilan dan perilaku. KATALOG memegang aturan bisnis, PRD memegang cakupan, TEKNIS memegang kontrak data. Angka di contoh UI adalah kasus uji. Ambil angka produksi dari kalkulator terpusat. Untuk gerak MVP, arahan terbaru di §7 memakai CSS dengan Framer Motion opsional. Ini menyederhanakan usulan pustaka animasi di TEKNIS §5.

## 1. Cara kerja Clerica

**Metode pengukuran.** [Halaman utama Clerica](https://clerica-agency-website-template.webflow.io/) dibuka lewat Playwright di Chrome pada 1440 × 960 dan 375 × 960 CSS px. Pemeriksaan mencakup computed style, geometri, pseudo-elemen, font aktif, fokus keyboard, perubahan saat hover dan sampel selama halaman dibuka. HTML dan [stylesheet Webflow](https://cdn.prod.website-files.com/695dfa19ec04ae29ef781a2b/css/clerica-agency-website-template.webflow.shared.53f828bde.css) melengkapi pengukuran dengan aturan responsif dan konfigurasi drag.

| Terukur di Clerica | Desktop 1440 | Mobile 375 | Mekanisme yang bisa dipakai |
|---|---|---|---|
| Bingkai hero | Lebar 1400, inset 20 | Lebar 335, inset 20 | Tepi metadata, teks dan gambar sejajar. Gambar mengisi ruang lebih lebar daripada blok judul di desktop |
| H1 Hikasami 500 | 96/96 px, tracking −1 px, lebar 1160 | 40/40 px, tracking −0,7 px, lebar 335 | Baris rapat menjaga judul sebagai satu bentuk. Tinggi dibagi line-height menghasilkan dua baris di desktop dan tiga di mobile |
| H2 pertama, bobot 500 | 80/80 px | 38/38 px | Di mobile, ruang sebelum judul ikut menentukan hierarki karena ukuran H1 dan H2 hampir sama |
| Area hero | Padding atas 193 px, jarak metadata ke judul 32 px | 90 px dan 20 px | Jarak di dalam kelompok lebih kecil dari jeda menuju gambar |
| Jeda ke bingkai gambar | 64 px | 32 px | Selisih posisi antara akhir .hero-wrapper dan awal .hero-image-div. Bingkai memotong luapan, radius 0 |
| Kartu testimoni | Lebar 820 px, padding akhir 120 px | Lebar 300 px, padding akhir 32 px | Track flex dan kartu yang tidak menyusut menyisakan potongan kartu berikutnya |

**Bukti dari sumber.** Atribut data-wf-site, class w-nav dan aset webflow.shared mengarah ke Webflow. Judul tersedia dalam HTML awal. CSS memuat Hikasami OTF dari CDN, mendefinisikan variabel root dan berganti pada max-width 991, 767 dan 479 px. Sebanyak 26 gambar memakai srcset. Logo klien berada di grid. Marquee teknologi vourdev adalah keputusan PRD. Tidak ada dasar untuk menyebut grid itu marquee kontinu.

**Ritme terukur.** Saat desktop dimuat, H1 bergerak dari 32 px di bawah posisi akhir sambil berubah dari transparan ke opak. Dalam satu rekaman dengan interval sekitar 70 ms, judul selesai sekitar 1,00 detik sejak awal sampel, gambar 1,28 detik, dan tautan lingkaran 1,57 detik. Ini urutan waktu selesai, bukan durasi tween. Teks muncul sebelum gambar, lalu aksen terakhir menyusul. Hover tombol mengubah latar dan lebar outline selama 300 ms. Tombol awal putih di atas #312ECB, padding 14 × 28 px, radius 4 px. Dari 720 elemen yang diperiksa, 704 tanpa box-shadow.

**Drag.** Skrip halaman memanggil GSAP Draggable pada sumbu x dengan batas lintasan, inertia aktif, edgeResistance 0,9 dan dragResistance 0,12. Kartu mudah ditarik di tengah dan memberi tahanan di ujung. Angka konfigurasi ini tidak memetakan langsung ke Embla. Kurva persis reveal, tampilan pada semua lebar antara dua sampel dan perilaku sentuhan perangkat fisik belum diverifikasi.

**Yang dibawa ke vourdev** adalah urutan status → judul → tindakan → bukti visual, tepi bersama, jeda yang mengecil di layar sempit dan drag yang tetap punya batas. Gunakan font, logo, gambar, radius dan margin vourdev sendiri. Seluruh ukuran setelah bagian ini adalah spesifikasi vourdev.

## 2. Warna dan kontras

Logo JPEG asli berukuran 1600 × 1600 dengan bidang hitam. Dari 147.008 piksel dengan R < 140, G > 190, B > 190, median per kanal menghasilkan **#54DEE5**. Ini sampel sian dari JPEG, bukan kode resmi aset vektor. Gunakan bidang asli dengan object-fit contain. Judul brand tetap teks lowercase di sampingnya. Bila nama sudah menjadi teks dalam tautan Home, gunakan alt kosong pada logo agar tidak dibaca dua kali.

Gunakan dua lapis variabel. Misalnya `--color-text: var(--neutral-950)`. Komponen hanya memanggil nama semantik. Semua nama pada kolom peran memakai prefiks `--color-`.

| Primitif | sRGB | Peran semantik |
|---|---|---|
| --neutral-0 | #FFFFFF | canvas, text-on-action, text-inverse |
| --neutral-50 | #F5F5F5 | surface, hover-neutral |
| --neutral-200 | #E5E5E5 | separator, text-inverse-muted |
| --neutral-500 | #808080 | control-border |
| --neutral-650 | #626262 | text-muted, text-hint |
| --neutral-950 | #171717 | text, surface-inverse, text-on-brand |
| --blue-600 | #3548FF | action, link, focus |
| --blue-700 | #2937CB | action-hover, action-pressed |
| --cyan-300 | #54DEE5 | brand-on-dark, focus-inverse |
| --green-600 | #16834A | availability-mark |
| --green-700 | #126F40 | success-text |
| --red-700 | #B42318 | error-text, error-border |

### Pasangan yang diizinkan

Rasio dihitung dari luminans relatif sRGB solid sebelum pembulatan. Gunakan minimal **4,5:1** untuk semua teks termasuk harga besar, hint dan placeholder, serta **3:1** untuk indikator kontrol, ikon bermakna dan fokus. Rujukan [WCAG 2.2 untuk teks](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) dan [komponen nonteks](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

| Warna depan | Putih | Surface #F5F5F5 | Penggunaan |
|---|---:|---:|---|
| #171717 | 17,93:1 | 16,44:1 | Teks utama, ikon |
| #626262 | 6,10:1 | 5,59:1 | Deskripsi, harga lama, hint |
| #3548FF | 5,96:1 | 5,47:1 | Link bergaris bawah, fokus dan pilihan aktif. Label putih pada tombol biru 5,96:1 |
| #2937CB | 8,39:1 | 7,70:1 | Hover link. Label putih saat tombol ditekan 8,39:1 |
| #126F40 | 6,22:1 | 5,71:1 | Teks status tersedia atau sukses |
| #B42318 | 6,57:1 | 6,03:1 | Pesan error dan border |
| #808080 | 3,95:1 | 3,62:1 | Batas kontrol saja |
| #16834A | 4,80:1 | 4,40:1 | Titik status saja, sertakan label tertulis |

Pada permukaan #171717, putih mencapai 17,93:1, #E5E5E5 mencapai 14,23:1 dan sian 11,06:1. CTA penutup memakai latar sian dengan teks #171717 dan berubah putih saat hover. Sian pada putih hanya 1,62:1, dan #E5E5E5 pada putih 1,26:1. Jangan gunakan keduanya sebagai petunjuk penting di bidang terang. Hindari opacity yang mengubah kontras. Letakkan keterangan gambar di luar gambar.

Fokus keyboard memakai ring solid 3 px dengan offset 3 px, biru pada terang dan sian pada gelap. Gunakan lapisan pemisah sesuai warna permukaan bila tombol sewarna ring. Pilihan aktif punya garis bawah atau tanda centang, status memiliki label, error memiliki teks koreksi. Jangan mengandalkan warna saja.

## 3. Tipografi dan nominal

Muat subset Latin melalui next/font. Gunakan Space Grotesk 500/600 untuk judul, Inter 400/500/600 untuk isi, harga dan kontrol, IBM Plex Mono 400/500 untuk WIB, nomor langkah dan metadata singkat. Fallback system-ui untuk sans dan ui-monospace untuk mono.

| Peran | Font / bobot | Ukuran CSS dalam rem dan vw | Line-height | Tracking |
|---|---|---|---:|---:|
| Hero H1 | Space Grotesk 500 | clamp(2.75rem, 1.5rem + 5vw, 6.5rem) | 1.08 | −0.02em |
| Judul section H2 | Space Grotesk 500 | clamp(2.25rem, 1.25rem + 4vw, 5rem) | 1.12 | −0.02em |
| Judul fitur H3 | Space Grotesk 600 | clamp(1.75rem, 1.25rem + 2vw, 3rem) | 1.2 | −0.015em |
| Nama paket | Space Grotesk 600 | clamp(1.375rem, 1rem + 1vw, 2rem) | 1.25 | −0.01em |
| Harga utama | Inter 600 | clamp(1.5rem, 1rem + 3cqi, 2.5rem) | 1.2 | 0 |
| Lead | Inter 400 | 1.125rem–1.25rem | 1.5 | 0 |
| Isi / artikel | Inter 400 | 1rem–1.125rem | 1.6 | 0 |
| Tombol, input, pilihan | Inter 500 | 1rem minimum | 1.5 | 0 |
| Bantuan / error | Inter 400 | 0.875rem | 1.5 | 0 |
| Jam dan langkah | IBM Plex Mono 500 | 0.8125rem–0.875rem | 1.4 | 0.01em |

Pada root 16 px, H1 berukuran 96 px di 1440 dan 44 px di 375. Gunakan satu H1, text-wrap balance untuk judul, pretty untuk isi, lebar artikel 68ch dan deskripsi hero maksimal 48ch. Jangan memaksa pemenggalan lewat br khusus desktop. Jika kata panjang melampaui bingkai 320 px, lebarkan judul hingga seluruh grid dan gunakan overflow-wrap sebagai perlindungan terakhir.

### Setiap angka uang harus stabil

- Terapkan `font-variant-numeric: tabular-nums lining-nums` atau Tailwind `tabular-nums lining-nums` pada **seluruh harga, DP, diskon nominal dan persen, termin, subtotal, total, perpanjangan, harga coret, jam, jumlah slot dan ringkasan brief**. Sertakan nominal di FAQ dan kalimat penjelas dalam span berkelas sama. Aturan menjangkau pratinjau chat di situs. Font aplikasi WhatsApp ditentukan oleh perangkat.
- Format integer rupiah dengan Intl.NumberFormat id-ID, currency IDR, tanpa pecahan. Satukan simbol dan nominal dengan spasi tak terputus bila perlu. Contoh Rp1.850.000. Gunakan format konsisten di UI dan pesan. Jangan singkat angka keputusan menjadi 1,85jt.
- Rata akhir untuk kolom angka, rata awal untuk kartu. Tetapkan container-type inline-size pada pembungkus isi kartu untuk satuan cqi. Pada ruang sempit, pindahkan label “Mulai”, periode dan nominal ke baris tersendiri. Jangan memotong digit, memecah nominal, atau menyembunyikan biaya dengan elipsis.
- Bedakan “Total tahun pertama”, “DP jasa”, “Dibayar di awal”, “Pelunasan” dan “Perpanjangan per tahun”. Contoh Company Profile + domain + Static menghasilkan total Rp1.850.000, DP 50% sebesar Rp750.000, dibayar di awal Rp1.100.000 dan pelunasan Rp750.000. Perpanjangan Rp350.000/tahun berada di luar total awal.
- Ganti angka dalam satu pembaruan. Simpan ruang sesuai nilai terpanjang yang diuji, lalu umumkan satu hasil akhir melalui aria-live polite. Jangan menghitung naik dari nol.

## 4. Grid dan komponen

| Lebar kerja awal | Kolom | Margin inline | Gutter | Jarak antarsection |
|---|---:|---|---|---|
| ≥ 1120 px | 12 | 5vw, area isi maksimum 1440 px di tengah | 24–32 px | 120–160 px |
| 768–1119 px | 8 | 5vw | 24 px | 96 px |
| < 768 px | 4 | 20–24 px | 16 px | 72–96 px |

Gunakan satu jarak bersama di antara section. Jangan menjumlahkan padding bawah dan atas dua kali. Pakai 8 px antara label dan nilai, 16 px di antara field, 32 px untuk kelompok, 48–64 px dari pengantar ke konten utama. Tepi navbar, metadata hero, gambar dan judul section berada pada garis grid yang sama. Urutan DOM mengikuti urutan baca. Pakai minmax(0,1fr), min-inline-size 0 untuk teks dan flex-shrink 0 untuk ikon.

- **Aksi** — Satu CTA isi solid per kelompok keputusan. Tombol utama berbentuk pil dengan tinggi minimum 48 px, padding inline 24 px dan jarak ikon 8 px. Sekunder bergaris bawah atau outline. Seluruh target minimal 44 × 44 px. Pertahankan 12 px antarbutton, 24 px antarglif tanpa bingkai.
- **Bidang** — Kartu harga radius 16 px, padding 24–32 px. Gambar radius 12–20 px. Input radius 12 px dengan label terlihat dan border kontrol 1 px. Divider dekoratif 1 px. Gunakan latar dan jarak untuk kelompok teks biasa.
- **Responsif** — Angka breakpoint adalah titik awal. Saat isi tidak muat, pindah ke kolom lebih sedikit sebelum label bertabrakan. Gunakan container query untuk kartu. Batasi overflow horizontal pada track tab dan carousel. Jangan memakai overflow-x hidden di root untuk menutupi masalah layout.
- **Navigasi** — Header sticky minimum 80 px desktop, 64 px mobile. Pasang scroll-padding-block-start setinggi header aktual + 16 px. Fokus keyboard selalu memunculkan header. Menu HP setinggi maksimal 100dvh, dapat digulir. Kunci fokus selama dialog terbuka, Escape menutup dan mengembalikan fokus.

## 5. Home dari atas ke bawah

### 01 · Navbar dan hero bergambar

Navbar menempatkan logo dan vourdev di awal, lima tautan di tengah, “Mulai proyek” menuju /kontak di akhir. Di HP, tampilkan logo dan “Buka menu”. Navbar tetap netral ketika CTA hero terlihat.

1. Baris status membentang penuh. Tulis “Konsultasikan jadwal proyek” jika data kosong atau kedaluwarsa. Hanya tampilkan jumlah slot terverifikasi. Jam 24 jam di ujung, misalnya 14:32:08 WIB. Di HP izinkan dua baris, jam tidak diumumkan ulang tiap detik.
2. Beri jeda 32 px menuju H1 selebar 10–11 kolom. Gunakan “Website dan aplikasi yang tumbuh bersama bisnismu.” Di HP gunakan empat kolom dan jeda 20 px.
3. Di bawah judul, lead 6 kolom dan kelompok aksi 5 kolom di ujung. “Mulai konsultasi” menuju #konsultasi, “Lihat Projects” menuju #projects. Di HP urutkan lead lalu tombol dan biarkan tombol membungkus.
4. Setelah 64 px desktop atau 32 px HP, tampilkan satu gambar karya yang memenuhi lebar isi. Contoh awal berupa tampilan beranda Arunika Living dengan label **Concept Project** dan nama proyek di caption. Gunakan rasio 16:9 desktop dan 4:3 mobile dengan crop khusus yang menjaga layar utama tetap terbaca. Jika crop memotong fungsi utama, gunakan contain. Sediakan dimensi sejak render server, prioritaskan gambar LCP dan tulis alt yang menjelaskan tampilan. Tidak ada video autoplay, teks di atas foto atau slider hero.

### 02 · Teknologi

Satu strip tanpa kumpulan kartu. Beri label “Teknologi yang kami gunakan”, logo setinggi 24–32 px dan jarak 48 px. Pakai logo teknologi yang pemilik sudah verifikasi. Tampilkan kontrol “Jeda gerakan” atau “Lanjutkan gerakan”. Salinan visual untuk loop memakai aria-hidden dan tanpa target fokus. Jika daftar kosong, hilangkan section.

### 03 · Konsultasi dua langkah · #konsultasi

Desktop memakai pembagian 5:7. Di awal letakkan H2 “Website atau aplikasi seperti apa yang kamu butuhkan?” dan penjelasan singkat. Di akhir letakkan indikator “Langkah 1 dari 2”, fieldset dengan legend dan dua kolom pilihan. Tablet sempit dan HP menumpuk konten, pilihan satu kolom. Seluruh baris radio bisa dipilih. Centang, border biru dan teks menyatakan pilihan. “Lanjutkan” membawa fokus ke pertanyaan berikutnya.

| Pilihan pertama | Langkah kedua | Hasil |
|---|---|---|
| Promosi, portfolio, profil usaha, katalog, booking, toko | Domain dan hosting yang dimiliki | Paket sesuai fungsi, biaya tahun pertama, perpanjangan, waktu |
| Website custom atau aplikasi | Tujuan atau fitur utama | Layanan dan harga mulai, DP final setelah penawaran |
| Maintenance | Jenis sistem | Care minimum dan tarif per bulan |
| Mahasiswa | Tingkat pendampingan | Student Basic atau Plus |
| Belum yakin | Tujuan bisnis atau diskusi umum | Saran atau konsultasi tanpa harga rekaan |

Bedakan “Terima pesanan lewat WhatsApp” dan “Terima pembayaran online dan kelola stok”. Untuk hosting belum terverifikasi, beri catatan pemeriksaan. Bila belum tahu, pisahkan jasa saja dan simulasi lengkap. Hasil mengganti panel langkah kedua dengan alasan singkat, rincian biaya, “Ubah pilihan” dan “Konsultasi via WhatsApp”. Jangan minta kontak sebelum hasil.

### 04 · Yang kamu dapat dari vourdev · #keunggulan

Enam manfaat dalam grid teks 3 × 2, tablet dua kolom, HP satu. Pasangkan nomor mono, judul dan satu kalimat bukti. Bahas desain, responsivitas, transparansi harga, SEO dasar, source code setelah lunas dan dukungan. Bedakan template dari desain yang dibuat dari nol. Gunakan garis antarkelompok seperlunya.

### 05 · Katalog · #harga

Tab memakai garis bawah aktif 3 px, label lengkap dan indikator fokus terpisah. Gunakan Radix Tabs, arah kiri/kanan, Home/End, pengaitan tab–panel dan Back/Forward. Di HP, biarkan judul tab berikutnya mengintip 24 px. Bawa tab aktif ke area terlihat tanpa menggulir seluruh halaman. Dukungan tautan langsung mengikuti TEKNIS §3.

| Tab dan parameter | Desktop | Isi dan aksi |
|---|---|---|
| Paket Website · website | 3 × 2 | Landing Page, Personal Portfolio, Company Profile, Katalog Produk, Booking & Reservasi, Toko Online. Hanya Company Profile mendapat “Rekomendasi”. Buka chat sesuai paket |
| Website Custom & Aplikasi · custom | 2 × 2 | Custom Website, Web Application, PWA dan Mobile Application untuk Android. Upgrade PWA di dalam kartu PWA. Tampilkan “Mulai” dan “Diskusikan proyek” menuju brief terisi |
| Bundling & Maintenance · bundling | 3 kolom | Siap Online, Paket Hemat, Maintenance. Pilih jenis website, infrastruktur, Care dan durasi yang relevan. Perbarui rincian dan pesan bersamaan |

Tablet memakai dua kolom bila cukup, satu untuk konfigurator yang sempit. HP satu kolom. Urutan kartu adalah nama → siapa yang cocok → harga dan periode → fitur pembeda → waktu dan garansi → rincian → aksi. Ratakan dasar tombol dalam baris dengan layout flex, tanpa mengunci tinggi teks. Buka rincian dalam disclosure atau dialog. Gunakan tombol netral untuk opsi sejajar dan solid untuk pilihan aktif.

- **Siap Online** hanya menagih komponen yang diperlukan. Tampilkan renewal terpisah dan “Mulai” untuk Dynamic.
- **Paket Hemat** menampilkan 3, 6, 12 bulan dengan 6 bulan terpilih. Diskon hanya atas jasa awal. Selama tarif promo belum disahkan, tampilkan “Minta penawaran paket” tanpa angka penghematan, harga coret atau badge promo.
- **Maintenance** menampilkan Basic, Business, Pro dan Custom dengan cakupan dan biaya per bulan dari katalog. Tanpa batas jumlah atau menit selama sesuai cakupan. Integrasi dan fitur baru perlu penawaran.
- **Student Pack** berupa banner selebar grid setelah panel, selalu ada di ketiga tab. “Belajar membuat aplikasi dengan template dan pendampingan.” Tampilkan “Mulai Rp300.000” dan “Lihat Student Pack” ke /student-pack. Jangan jadikan Laravel headline atau menambah tab keempat.

### 06 · Featured Projects · #projects

Maksimal empat Concept Project dalam dua kolom. Buat ritme asimetris lewat rasio 4:3 dan 5:4 bergantian, tanpa memindahkan urutan baca. HP satu kolom. Satu tautan per karya dengan gambar, nama, label Concept Project, kategori dan tahun bila valid. Hover memperbesar gambar di dalam bingkai, fokus menegaskan tautan. “Lihat semua Projects” menuju /projects. Tanpa metrik, logo klien atau hasil rekaan.

### 07 · Cara kami bekerja · #proses

Judul sticky 5 kolom dan daftar bernomor 7 kolom. Urutan konsultasi → penawaran → verifikasi DP, materi dan desain → pengembangan → pengujian dan revisi → pelunasan dan peluncuran → dukungan. Tegaskan bahwa DP mengonfirmasi slot. Gunakan garis dan angka aktif, pertahankan keterbacaan langkah lain. Di HP dan pada layar pendek gunakan daftar biasa tanpa pinning.

### 08 · Testimoni yang bisa digeser · nonaktif di MVP

Saat testimonialsEnabled false atau data berizin kosong, jangan render section, anchor, navigasi, schema, gap atau bundle carousel. Ketika siap, gunakan Embla horizontal tanpa autoplay. Lebar kartu sekitar 58% track desktop. HP menyisakan 24 px potongan kartu berikutnya setelah gap 16 px. Satu testimoni cukup menjadi kutipan statis.

Tampilkan kutipan, nama, peran dan tautan proyek hanya dengan izin. Sediakan drag, swipe, tombol “Testimoni sebelumnya” dan “Testimoni berikutnya”, indikator “2 dari 4” dan batas ujung. Pertahankan scroll vertikal, jangan membuka tautan setelah drag. Jangan memindahkan fokus otomatis. Umumkan indeks sesudah gerakan berhenti.

### 09 · Artikel terbaru

Tiga artikel terbit terbaru dalam tiga kolom, satu kolom di HP. Gambar 3:2, kategori, tanggal lokal, waktu baca dan judul. Sediakan “Lihat semua artikel”. Jangan menampilkan kartu kosong bila baru satu artikel tersedia.

### 10 · FAQ, ajakan akhir dan footer

FAQ memakai judul 4 kolom dan accordion 8 kolom. Tombol selebar baris, ikon Plus/Minus dari Lucide, aria-expanded dan fokus jelas. Bahas biaya, DP, jadwal, hosting, revisi, garansi, source code dan maintenance. Penutup memakai bidang #171717 dengan pertanyaan “Apa yang ingin kamu buat?” dan “Ceritakan proyekmu” menuju /kontak. Footer memuat logo, navigasi, kebijakan, kontak terverifikasi dan “Kembali ke atas”.

Tombol WhatsApp melayang muncul setelah hero, 56 px desktop atau 48 px HP, ikon putih di atas ink. Jaga jarak 16 px dari safe area. Sembunyikan saat menu atau dialog aktif dan di /kontak. Jangan menutupi footer, tombol form atau fokus keyboard.

## 6. Bahasa antarmuka

Gunakan Bahasa Indonesia profesional, kami–kamu dan sentence case. Pertahankan nama paket, Projects, Student Pack dan WhatsApp. Awali tombol dengan kata kerja. Bedakan “Lihat rincian”, “Buka WhatsApp” dan “Kirim brief”. Gunakan “Lanjutkan” dan “Kembali” secara konsisten. Tulis kalimat utuh per kondisi dan hilangkan baris yang tidak punya data. Gunakan angka dari konfigurasi yang sama dengan tampilan.

### Dari halaman ke WhatsApp

Setiap CTA ke WhatsApp membuka pesan siap edit. Salinan pendampingnya “Kamu bisa mengubah pesan sebelum mengirimnya di WhatsApp.” Pada pratinjau tanpa nomor asli, ganti aksi dengan “Pratinjau pesan”. Jangan mengarahkan pengunjung ke nomor contoh. Gunakan seluruh konteks di TEKNIS §4, termasuk tombol melayang, footer, Student Pack, artikel dan maintenance.

| Pemicu | CTA | Contoh pesan yang dibuka |
|---|---|---|
| Umum | Konsultasi via WhatsApp | Halo vourdev, saya ingin membuat website untuk usaha saya. Bisa bantu memilih paket? |
| Widget | Bahas rekomendasi di WhatsApp | Halo vourdev, saya ingin menampilkan produk dan menerima pesanan lewat WhatsApp. Saya mendapat rekomendasi Katalog Produk seharga Rp2.000.000 untuk jasa pembuatan. Bisa kita bahas? |
| Siap Online | Bahas paket di WhatsApp | Halo vourdev, saya tertarik Company Profile dengan domain dan hosting. Estimasi tahun pertama Rp1.850.000, termasuk pembayaran awal Rp1.100.000. Kapan proyek bisa dimulai? |
| Concept Project | Bahas proyek serupa | Halo vourdev, saya melihat Arunika Living (Concept Project). Saya ingin membahas website serupa untuk bisnis saya. |
| Brief | Lanjut via WhatsApp | Halo vourdev, saya ingin membuat sistem reservasi untuk satu cabang. Saya menargetkan peluncuran bulan depan. Bisa kita bahas jadwalnya? |

Contoh memakai sudut pandang calon klien. Jangan mengisi kebutuhan, anggaran atau target yang tidak dipilih. Tampilkan pratinjau ringkasan brief sebelum membuka WhatsApp. Jangan otomatis menyertakan nomor, email atau tautan privat. Membuka chat belum mengirim pesan, membayar DP atau mengunci slot.

### Form brief di /kontak

Desktop 40:60, pengantar dan kontak langsung di awal, form di akhir. HP menampilkan heading, jalur WhatsApp singkat, kemudian form. Setiap langkah punya judul, posisi, label persisten, bantuan sebelum input dan tombol kembali. Fokuskan judul langkah baru. Placeholder memberi contoh saja.

| Tahap | Judul dan bantuan | Aksi |
|---|---|---|
| 1 dari 3 | “Apa yang ingin kamu buat?” Pilih layanan atau “Belum yakin”. Pilihan dari katalog bisa diubah | Lanjutkan |
| 2 dari 3 | “Ceritakan kebutuhan proyekmu.” Contoh deskripsi “Saya ingin pelanggan bisa memilih jadwal potong rambut.” Tandai anggaran, target dan URL sebagai opsional | Lanjutkan |
| 3 dari 3 | “Bagaimana kami bisa menghubungimu?” Nama dan WhatsApp wajib. Email wajib jika dipilih untuk respons. “Saya setuju data saya digunakan untuk menanggapi brief ini.” Tautkan Kebijakan Privasi | Ubah pilihan · Kirim brief · Lanjut via WhatsApp |

| Kondisi | Teks antarmuka |
|---|---|
| Belum memilih layanan | Pilih layanan atau pilih “Belum yakin”. |
| Deskripsi kosong | Tuliskan tujuan proyek dan satu fitur yang kamu butuhkan. |
| WhatsApp tidak valid | Periksa nomor WhatsApp. Gunakan awalan 08 untuk Indonesia atau kode negara untuk nomor lain. |
| Respons email dipilih | Masukkan alamat email agar kami bisa membalas lewat email. |
| Belum menyetujui penggunaan data | Baca Kebijakan Privasi dan centang persetujuan untuk mengirim brief. |
| Mengirim | Mengirim brief… |
| Email utama diterima penyedia | Brief kamu sudah terkirim. Kami akan menghubungimu paling lambat satu hari kerja. |
| Terlalu banyak percobaan | Tunggu sebentar sebelum mencoba lagi, atau lanjutkan via WhatsApp. |
| Pengiriman gagal | Brief belum terkirim. Isianmu masih tersedia di tab ini. Coba lagi atau lanjutkan via WhatsApp. |
| Filter kosong | Belum ada proyek untuk kategori ini. Tampilkan semua proyek. |
| Ketersediaan penuh | Jadwal bulan ini sudah penuh. Tanyakan jadwal berikutnya. |

Hubungkan pesan error ke input dengan aria-describedby dan aria-invalid. Fokuskan field pertama yang perlu diperbaiki. Selama pengiriman cegah kirim ganda. Pertahankan draft saat gagal. Umumkan sukses satu kali. Jika hanya email konfirmasi klien gagal, jangan minta kirim ulang.

**Teks DP wajib** pada rincian paket, proses dan FAQ mengikuti KATALOG. “DP adalah tanda jadi dan konfirmasi pemesanan slot. Kami mulai mengerjakan proyek setelah DP terverifikasi, ruang lingkup disepakati, dan materi serta akses yang diperlukan lengkap. Konsultasi awal gratis.” Jelaskan pembayaran penuh Student Pack, infrastruktur dan maintenance pada rincian masing-masing.

## 7. Gerak ringan di Next.js

Pakai CSS untuk perubahan state dan transisi sederhana. Gunakan Framer Motion hanya bila koordinasi antarpanel perlu state React. Batasi pada Client Component kecil, muat sesuai kebutuhan, dan pertahankan HTML halaman yang terbaca dari server. Embla khusus carousel aktif. Jangan memuat GSAP, ScrollTrigger, Lenis dan Framer Motion bersamaan. Scroll browser tetap native.

| Interaksi | Perilaku standar | prefers-reduced-motion: reduce |
|---|---|---|
| Navbar dan menu | Header bergerak maksimal setinggi dirinya 300 ms. Menu masuk 300–400 ms | Header stabil, menu langsung terbuka |
| Hero | H1 naik 12 px dalam 800 ms, jeda antarbaris 70 ms jika pemenggalan aman. Gambar settle dari skala 1,015 ke 1 dalam 900 ms tanpa menunda LCP | Posisi final sejak awal |
| Tombol dan tautan | Warna 180–250 ms, panah bergeser 3 px hanya pada pointer presisi. Ring fokus langsung | Warna langsung, panah diam |
| Marquee | Transform satu panjang kelompok selama 25–40 detik linear, pause pada hover, fokus, tombol atau di luar viewport | Daftar statis membungkus |
| Section dan karya | Reveal sekali 400–600 ms dengan perpindahan 12 px. Hover karya 1 → 1,025 dalam 500 ms | Tanpa reveal, zoom, parallax atau cursor khusus |
| Widget, tab dan harga | Panel masuk 240–300 ms dari 8 px. Nominal baru tampil langsung, aksen berubah maksimal 350 ms | Perubahan instan tanpa transisi angka |
| Timeline | CSS sticky dan IntersectionObserver mengubah penanda langkah saat melintas | Daftar statis |
| Testimoni bila aktif | Drag mengikuti jari dan berhenti di kartu terdekat. Tombol geser satu kartu | Navigasi manual instan, tanpa momentum pascalepas |
| FAQ | Disclosure 250–350 ms hanya jika tinggi dinamis aman, ikon berputar 90° | Buka tutup instan |
| Navigasi halaman | Fade konten sekunder opsional 200 ms, tanpa overlay yang menghalangi tujuan | Tanpa fade |

Gunakan ease-out cubic-bezier(0.22, 1, 0.36, 1) untuk elemen masuk. Utamakan transform dan opacity, hindari transition all, blur bergerak, listener scroll per kartu dan pengukuran layout setiap frame. Hindari animasi tinggi pada panel panjang. Pasang efek dekoratif hanya dalam media query prefers-reduced-motion: no-preference. Untuk JS, baca preferensi saat mount, dengarkan perubahannya, hentikan animasi dan lepaskan observer saat unmount. Jangan sembunyikan H1 atau gambar utama sambil menunggu hydration.

## 8. Aturan Anti-Slop

- Tanpa gradasi neon generik, glow, orb, noise dekoratif atau tulisan bergradasi. Gunakan gambar proyek yang menjelaskan hasil kerja.
- Tanpa shadow berlebihan. Kartu biasa datar. Dialog boleh memakai satu lapisan bayang tipis bila perlu membedakan bidang.
- Tanpa emoji sebagai ikon UI. Gunakan Lucide dengan stroke konsisten. Ikon dekoratif memakai aria-hidden dan kontrol tanpa teks punya nama aksi.
- Hindari kartu bersarang, setiap judul ditempeli badge, atau seluruh section di tengah. Gunakan grid editorial, ruang kosong dan satu penekanan utama.
- Hindari urgensi palsu, testimoni rekaan, proyek konsep yang disajikan sebagai pesanan klien, klaim “terlaris”, harga coret fiktif dan tombol “Pesan sekarang” jika tujuan hanya konsultasi.
- Tanpa preloader yang menahan konten, autoplay carousel, scroll paksa atau interaksi yang hanya bekerja saat hover.

## 9. Pemeriksaan sebelum rilis

1. Uji 320, 375, 768, 1120 dan 1440 px, zoom 200%, pembesaran teks, label 30% lebih panjang dan arah RTL sebagai uji ketahanan. Pastikan urutan DOM, safe area, judul, CTA, tab dan form tetap terbaca.
2. Bandingkan lebar digit 111111 dan 888888 pada font aktual. Coba nominal Rp125.000.000, diskon, DP dan periode. Periksa jumlah awal dengan kasus W2 serta batas DP pada H2 di [roadmap](ROADMAP.md).
3. Inspeksi kontras terkomputasi untuk default, hover, active, focus, error, hint, disabled dan inverse. Uji Tab, Shift+Tab, Escape, panah, swipe, jeda marquee dan reduced motion yang berubah ketika halaman terbuka.
4. Buka semua template chat tanpa mengirimnya. Pastikan konteks, angka, encoding, label Concept Project dan privasi sesuai. Uji retry, kegagalan email, nomor kosong dan data slot kedaluwarsa.
5. Periksa Home tanpa testimoni dan dengan data berizin di fixture terpisah. Pastikan tanpa JavaScript tetap ada judul, gambar, harga dasar dan tautan kontak yang valid. Ukur LCP, CLS dan INP sesuai TEKNIS §6.

**Batas verifikasi.** Rasio di §2 dihitung dari token sRGB solid. Studi Clerica memakai dua lebar layar. Tampilan akhir vourdev, font yang dimuat, kontras hasil komposisi nyata, perangkat sentuh, zoom, RTL dan performa baru bisa diuji setelah implementasi. Untuk mempertahankan ritme editorial, prioritaskan urutan baca, ruang antara judul dan gambar, serta kejelasan rincian pembayaran sebelum menambahkan gerak.
