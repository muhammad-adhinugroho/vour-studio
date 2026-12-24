# vourdev · Panduan desain antarmuka

**MVP v1** · [PRD](PRD.md) · [Katalog & ketentuan](KATALOG.md) · [Spesifikasi teknis](TEKNIS.md) · [Logo untuk favicon](../public/images/brand/vourdev-logo.jpeg)

Halaman harus menjawab tiga pertanyaan dengan cepat. Apa yang bisa dibuat? Berapa biaya awal dan biaya berulangnya? Bagaimana cara membicarakan proyek? Beri ruang luas untuk karya, rapatkan informasi yang perlu dibandingkan, dan letakkan tindakan berikutnya tepat di dekat hasil pilihan.

Dokumen ini mengatur tampilan dan perilaku. KATALOG memegang aturan bisnis, PRD memegang cakupan, TEKNIS memegang kontrak data. Angka di contoh UI adalah kasus uji. Ambil angka produksi dari kalkulator terpusat. Untuk gerak MVP, arahan terbaru di §7 memakai CSS dengan Framer Motion opsional. Ini menyederhanakan usulan pustaka animasi di TEKNIS §5. Navbar, logo, footer dan testimoni di dokumen ini menggantikan uraian lama di PRD dan TEKNIS.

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

**Yang dibawa ke vourdev** adalah warna netral berbasis alpha, biru #312ECB, judul besar berbobot ringan, sudut 4 px, gambar tanpa radius, panel menu biru, tab “Let’s chat”, baris layanan selebar halaman, section gelap, dan wordmark raksasa. Font, teks, gambar dan data tetap milik vourdev. Seluruh ukuran setelah bagian ini adalah spesifikasi vourdev.

## 2. Warna dan kontras

Gunakan dua lapis variabel di globals.css. Komponen hanya memanggil nama semantik dengan prefiks `--color-`. Sian tidak dipakai lagi di antarmuka.

| Primitif | Nilai | Peran semantik |
|---|---|---|
| --ink | #1D1D1D | text, surface-inverse, tombol default |
| --ink-70 | #1D1D1DB3 | text-secondary, text-hint |
| --ink-50 | #1D1D1D80 | text-muted, control-border |
| --ink-20 | #1D1D1D33 | separator-hover |
| --ink-10 | #1D1D1D1A | separator |
| --white | #FFFFFF | canvas, text-on-action, text-inverse, focus-inverse |
| --white-70 | #FFFFFFB3 | text-inverse-secondary |
| --white-20 | #FFFFFF33 | separator-inverse |
| --grey | #F6F6F6 | surface |
| --lavender | #F5F5FF | surface-tint, latar route map |
| --moccasin | #FFE6BE | label, pil di kartu route map |
| --charcoal | #2E2E2E | surface-inverse-raised, tombol default di bidang gelap |
| --blue | #312ECB | action, link, focus |
| --blue-dark | #2623A3 | action-hover |
| --green | #126F40 | success-text |
| --red | #B42318 | error-text, error-border |
| --red-light | #FFA399 | error-text dan error-border di form gelap |
| --white-50 | #FFFFFF80 | control-border di form gelap |
| --purple | #A010FF | action-bright, hover tab “Let’s chat” dan ujung `accent-warm` |
| --orange | #F5421B | accent-start, awal `accent-warm` |
| --sky, --violet, --pink | #4A7BFF, #A24BE0, #FF1A8C | hanya di dalam `accent-cool` |
| --whatsapp, --whatsapp-dark | #25D366, #128C7E | chat, chat-hover, hanya untuk tombol WhatsApp melayang |

### Pasangan yang diizinkan

Rasio dihitung dari sRGB setelah alpha dikomposisikan ke latar. Gunakan minimal **4,5:1** untuk teks biasa dan **3:1** untuk teks besar, indikator kontrol, ikon bermakna dan fokus. Rujukan [WCAG 2.2 untuk teks](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) dan [komponen nonteks](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

| Pasangan | Depan | Latar | Rasio |
|---|---|---|---:|
| Teks utama | #1D1D1D | #FFFFFF | 16,86:1 |
| Teks utama di kartu | #1D1D1D | #F6F6F6 | 15,60:1 |
| Teks sekunder | #1D1D1DB3 | #FFFFFF | 6,25:1 |
| Teks sekunder di kartu | #1D1D1DB3 | #F6F6F6 | 6,03:1 |
| Muted dan batas input | #1D1D1D80 | #FFFFFF | 3,30:1 |
| Link dan fokus | #312ECB | #FFFFFF | 8,81:1 |
| Link di kartu | #312ECB | #F6F6F6 | 8,15:1 |
| Putih di biru | #FFFFFF | #312ECB | 8,81:1 |
| Putih 70% di biru | #FFFFFFB3 | #312ECB | 5,09:1 |
| Putih di gelap | #FFFFFF | #1D1D1D | 16,86:1 |
| Putih 70% di gelap | #FFFFFFB3 | #1D1D1D | 8,84:1 |
| Putih di #2E2E2E | #FFFFFF | #2E2E2E | 13,58:1 |
| Sukses | #126F40 | #FFFFFF | 6,22:1 |
| Error | #B42318 | #FFFFFF | 6,57:1 |
| Teks di pil label | #1D1D1D | #FFE6BE | 13,90:1 |
| Teks sekunder di route map | #1D1D1DB3 | #F5F5FF | 6,02:1 |

- **text-muted** berada di bawah 4,5:1. Pakai hanya untuk “digital studio” di wordmark. Teks lain yang perlu dibaca, termasuk harga, hint dan placeholder, memakai text-secondary atau text.
- Garis separator bersifat dekoratif. Batas input memakai control-border agar mencapai 3:1.
- Gradien teks hanya ada di frasa kunci H1 Home, H1 /projects, H1 /kontak, halaman 404 (semuanya `accent-warm`, oranye–biru–ungu) dan baris kedua ajakan penutup (`accent-cool`, biru–ungu–pink). Semuanya teks besar dengan kontras minimal 3:1 di titik warna gradien. Pada forced colors, teks kembali ke warna sistem.

Fokus keyboard memakai ring solid 3 px dengan offset 3 px, biru pada bidang terang dan putih pada bidang gelap atau biru. Pengecualian hanya untuk kolom isian di form brief, yang memakai garis bawah 2 px. Gunakan lapisan pemisah sesuai warna permukaan bila tombol sewarna ring. Ring pada tautan teks mengikuti tinggi teks lewat `textTarget`, sedangkan area sentuhnya tetap 44 px. Section tujuan tautan (`tabIndex={-1}`) memakai `outline-none` agar tidak dibingkai saat dibuka dari halaman lain. Pilihan aktif punya garis bawah atau tanda centang, status memiliki label, error memiliki teks koreksi. Jangan mengandalkan warna saja.

## 3. Tipografi dan nominal

Muat subset Latin melalui next/font. Gunakan Outfit 400/500 untuk judul, Inter 400/500/600 untuk isi, harga dan kontrol, IBM Plex Mono 400/500 untuk nomor langkah dan metadata singkat. Fallback system-ui untuk sans dan ui-monospace untuk mono.

| Peran | Font / bobot | Ukuran CSS dalam rem dan vw | Line-height | Tracking |
|---|---|---|---:|---:|
| Hero H1, headline penutup, judul artikel | Outfit 500 | clamp(2.5rem, 5.556vw, 5rem) | 1 | −0.0104em |
| Judul section H2 | Outfit 500 | clamp(2.25rem, 4.444vw, 4rem) | 1 | −0.025em |
| Baris layanan | Outfit 500 | clamp(1.5rem, 3.611vw, 3.25rem) | 1 | −0.0156em |
| Tautan menu | Outfit 500 | 2.5rem | 1.1 | −0.03em |
| Judul fitur H3 | Outfit 500 | clamp(1.75rem, 2.361vw, 2.125rem) | 1.05 | −0.025em |
| Kutipan testimoni | Outfit 500 | clamp(1.5rem, 2.5vw, 2.25rem) | 1.1 | 0 |
| Nama paket, proyek dan artikel | Outfit 500 | clamp(1.125rem, 1.667vw, 1.5rem) | 1.1 | −0.0083em |
| Pertanyaan FAQ, judul manfaat | Outfit 500 | clamp(1.125rem, 1.389vw, 1.25rem) | 1.2 | −0.01em |
| Harga utama | Outfit 500 | clamp(1.75rem, 12cqi, 3rem) | 1 | −0.02em |
| Lead | Inter 500 | clamp(1rem, 1.25vw, 1.125rem) | 1.4 | 0.0111em |
| Isi | Inter 500 | 1rem | 1.45 | 0.0125em |
| Isi artikel | Inter 500 | clamp(1.0625rem, 1.389vw, 1.25rem) | 1.4 | −0.01em |
| Tombol, input, pilihan | Inter 500 | clamp(1rem, 1.25vw, 1.125rem) | 1.4 | 0 |
| Bantuan / error, metadata kartu | Inter 500 | 0.875rem | 1.4 | 0.0143em |
| Langkah | IBM Plex Mono 500 | 0.8125rem–0.875rem | 1.4 | 0.01em |

Clerica memakai lebar isi 1400 px dengan H1 96, H2 80, baris layanan 64 dan H3 40 px. Isi vourdev 1136 px, jadi judul turun sekitar 0,8 kali menjadi 80, 64, 52 dan 34 px. Nama kartu tetap 24 px. H1 menjadi 40 px di 375. Outfit dipilih karena paling dekat dengan Hikasami milik Clerica yang berlisensi. Gunakan satu H1, text-wrap balance untuk judul, pretty untuk isi, lebar artikel 68ch dan deskripsi hero maksimal 48ch. Jangan memaksa pemenggalan lewat br khusus desktop. Jika kata panjang melampaui bingkai 320 px, lebarkan judul hingga seluruh grid dan gunakan overflow-wrap sebagai perlindungan terakhir.

### Setiap angka uang harus stabil

- Terapkan `font-variant-numeric: tabular-nums lining-nums` atau Tailwind `tabular-nums lining-nums` pada **seluruh harga, DP, diskon nominal dan persen, termin, subtotal, total, perpanjangan, harga coret, jam, jumlah slot dan ringkasan brief**. Sertakan nominal di FAQ dan kalimat penjelas dalam span berkelas sama. Font aplikasi WhatsApp ditentukan oleh perangkat.
- Format integer rupiah dengan Intl.NumberFormat id-ID, currency IDR, tanpa pecahan. Satukan simbol dan nominal dengan spasi tak terputus bila perlu. Contoh Rp1.850.000. Gunakan format konsisten di UI dan pesan. Jangan singkat angka keputusan menjadi 1,85jt.
- Rata akhir untuk kolom angka, rata awal untuk kartu. Tetapkan container-type inline-size pada pembungkus isi kartu untuk satuan cqi. Pada ruang sempit, pindahkan label “Mulai”, periode dan nominal ke baris tersendiri. Jangan memotong digit, memecah nominal, atau menyembunyikan biaya dengan elipsis.
- Bedakan total, DP jasa, pembayaran awal dan pelunasan. Company Profile seharga Rp1.500.000 tanpa Care memiliki DP dan pelunasan masing-masing Rp750.000. Domain dan hosting disediakan klien.
- Ganti angka dalam satu pembaruan. Simpan ruang sesuai nilai terpanjang yang diuji, lalu umumkan satu hasil akhir melalui aria-live polite. Jangan menghitung naik dari nol.

## 4. Grid dan komponen

| Lebar kerja awal | Kolom | Margin inline | Gutter | Jarak antarsection |
|---|---:|---|---|---|
| ≥ 1120 px | 12 | 32 px, container maksimum 1200 px di tengah | 20 px | 120–160 px |
| 768–1119 px | 8 | 32 px | 24 px | 96 px |
| < 768 px | 4 | 32 px | 16 px | 72–96 px |

Seluruh halaman memakai Container dengan `max-width: 1200px`, `margin: 0 auto` dan `padding-inline: 32px`. Lebar isi terbesar menjadi 1136 px. Gunakan satu jarak bersama di antara section. Jangan menjumlahkan padding bawah dan atas dua kali. Pakai 8 px antara label dan nilai, 16 px di antara field, 32 px untuk kelompok, 48–64 px dari pengantar ke konten utama. Tepi navbar, metadata hero, gambar dan judul section berada pada garis grid yang sama. Urutan DOM mengikuti urutan baca. Pakai minmax(0,1fr), min-inline-size 0 untuk teks dan flex-shrink 0 untuk ikon.

- **Aksi** — Semua tombol memakai sudut 4 px, tinggi minimum 48 px dan padding 12 × 28 px tanpa panah dekoratif. Hanya ada enam varian. Saat hover, `default`, `white` dan `light-gray` menjadi biru, sedangkan `blue` menjadi #1D1D1D. Di atas biru, `default` menjadi putih. `blue` (#312ECB, teks putih) untuk aksi utama. `default` (#1D1D1D, teks putih) untuk navbar dan kartu, otomatis menjadi #2E2E2E di bidang gelap. `white` (teks #1D1D1D) untuk aksi utama di bidang gelap. `light-gray` (#F6F6F6) untuk aksi pendamping. `outline` (transparan, border 1 px warna teks 25%) untuk aksi kedua di form brief. `underline` hanya memakai garis bawah 1 px, tanpa kotak dan padding samping, untuk “Lihat rincian” dan “Lihat konsep” di bawah aksi utama kartu harga. Area sentuhnya tetap 44 px. Aksi berupa tautan memakai TextLink bergaris bawah. Satu tombol `blue` per kelompok keputusan. Target minimal 44 × 44 px, jarak antartombol 12 px. Lingkaran hanya untuk ikon sosial, tombol WhatsApp melayang, chevron FAQ dan kontrol testimoni. Pil hanya untuk pilihan di widget konsultasi.
- **Bidang** — Kartu harga #F6F6F6, radius 4 px, padding 24–32 px. Gambar tanpa radius. Input radius 4 px dengan label terlihat dan border kontrol 1 px. Divider 1 px memakai separator. Tanpa box-shadow. Gambar konten memakai garis tepi 1 px hitam 10% di sisi dalam (`mediaFrame`) agar foto terang tetap terpisah dari latar.
- **Dialog** — Semua dialog isi memakai `Dialog` di `src/components/ui/dialog.tsx`. Lebar maksimal 44rem, radius 16 px, tinggi maksimal 92dvh. Judul dan tombol tutup tetap di atas, aksi tetap di bawah, hanya isi yang menggulir dengan `overscroll-behavior: contain`. Pada layar sangat pendek seluruh dialog menggulir. Pembuka memakai `command` dan `commandfor`, jadi dialog tetap berfungsi sebelum JavaScript siap di browser yang mendukungnya. Rincian paket memakai `DetailsDialog`.
- **Dropdown** — Semua pilihan memakai `Select` di `src/components/ui/select.tsx`, yaitu select native dengan chevron Lucide yang berjarak tetap dari tepi. Jangan menata ulang chevron per halaman.
- **Responsif** — Angka breakpoint adalah titik awal. Saat isi tidak muat, pindah ke kolom lebih sedikit sebelum label bertabrakan. Gunakan container query untuk kartu. Batasi overflow horizontal pada track tab dan carousel. Jangan memakai overflow-x hidden di root untuk menutupi masalah layout.
- **Navigasi** — Header sticky minimum 80 px desktop, 64 px mobile, di semua lebar memakai menu yang sama. Pasang scroll-padding-block-start setinggi header + 16 px. Garis bawah 1 px `separator-hover` selebar layar muncul setelah halaman digulir, tanpa bayangan. Browser tanpa scroll-driven animation selalu menampilkan garis. Menu memakai dialog native. Kunci fokus selama dialog terbuka, Escape dan klik latar menutup, fokus kembali ke pemicu. Sebelum JavaScript siap, tombol menu menuju navigasi footer.

## 5. Home dari atas ke bawah

### 01 · Navbar, menu dan hero bergambar

Logo ringkas hanya dipakai sebagai favicon, yaitu satu huruf V putih di dalam lingkaran #312ECB (`src/app/icon.svg`, `favicon.ico`, `apple-icon.png`). Navbar berisi tombol dua garis, wordmark teks “vourdev” dengan “digital studio” redup, dan satu tombol `default` “Konsultasi” menuju /kontak. Di bawah 480 px, “digital studio” disembunyikan.

Menu adalah panel #312ECB yang mengambang di atas ikon menu, lebar 350 px, setinggi isinya, tanpa radius dan tanpa penggelap latar. Tepi kirinya sejajar isi container. Panel membuka dari atas ke bawah. Di bawah 48rem, tombol “Konsultasi” berukuran lebih kecil dan tetap di tempatnya saat menu dibuka. Panel menutupi bagian tombol yang berada di belakangnya. Tombol tutup “−” putih menempati posisi ikon menu. Tautan besar berakhiran titik: Beranda, Layanan, Proyek, Student Pack, Artikel, Tentang, Kontak. Bagian bawah berisi Kebijakan Privasi, Syarat & Ketentuan, lalu ikon WhatsApp dan email. Ikon Instagram, LinkedIn dan Facebook baru tampil setelah URL resmi diisi di `src/config/navigation.ts`.

1. Baris status berisi jam WIB dan titik biru dengan label ketersediaan. Titik menjadi lingkaran kosong saat jadwal penuh atau studio libur. Tulis “Konsultasikan jadwal proyek” jika data kosong atau kedaluwarsa. Hanya tampilkan jumlah slot terverifikasi. Jam tidak diumumkan ulang tiap detik.
2. H1 “Situs jasa pembuatan website & aplikasi di Depok” dengan `accent-warm` pada “website & aplikasi di Depok”. Paragrafnya “Jasa pembuatan website dan aplikasi untuk UMKM, perusahaan, dan mahasiswa di seluruh Indonesia. Mari kembangkan bisnismu bersama vourdev.” dan dipakai juga sebagai deskripsi pencarian (`heroDescription`). Keduanya ditentukan pemilik.
3. Subjudul maksimal 60ch, lalu tombol `blue` “Mulai konsultasi” dan `light-gray` “Lihat proyek”.
4. Gambar hero menampilkan mockup situs vourdev, tanpa keterangan atau tautan di bawahnya. Tab setengah lingkaran biru “LET’S CHAT” berukuran 136 × 68 px, 112 × 56 px di HP, menempel di tepi kanan atas bingkai gambar dan langsung membuka WhatsApp. Saat hover warnanya berubah menjadi #A010FF tanpa bergerak. Gambar memakai rasio 16:9 desktop dan 4:3 mobile, tanpa radius. Sediakan dimensi sejak render server, prioritaskan gambar LCP dan tulis alt yang menjelaskan tampilan. Tidak ada video autoplay, teks di atas foto atau slider hero.

### 02 · Teknologi

Satu strip tanpa kumpulan kartu. Beri label “Teknologi yang kami gunakan”, logo setinggi 24–32 px dan jarak 48 px. Pakai logo teknologi yang pemilik sudah verifikasi. Tampilkan kontrol “Jeda gerakan” atau “Lanjutkan gerakan”. Salinan visual untuk loop memakai aria-hidden dan tanpa target fokus. Jika daftar kosong, hilangkan section.

### 03 · Konsultasi · #konsultasi

Satu kartu putih dengan border separator dan radius 8 px. Isinya H2 berukuran H3 “Website atau aplikasi seperti apa yang kamu butuhkan?”, pilihan kebutuhan, lalu baris rekomendasi di bawah divider.

| Pertanyaan | Kontrol | Pilihan |
|---|---|---|
| Apa yang ingin kamu buat? | Pil radio, bidang biru bergeser ke pilihan | Enam paket website, Website custom, Aplikasi web, Aplikasi Android, Student Pack, Belum yakin |

“Company Profile” terpilih sejak awal. Setiap perubahan langsung memperbarui “Rekomendasi: {paket}, {harga jasa}” dan satu kalimat pendamping melalui `role="status"`. Untuk website, tampilkan DP dan jelaskan bahwa klien menyediakan domain dan hosting sendiri. “Belum yakin” tidak menampilkan harga. Tombol `blue` “Konsultasi gratis” membuka WhatsApp dengan pesan yang sesuai pilihan. Tanpa JavaScript, pertanyaan diganti tautan ke daftar harga dan tombol tetap berupa tautan.

### 04 · Yang kamu dapat dari vourdev · #keunggulan

Enam manfaat dalam grid teks 3 × 2, tablet dua kolom, HP satu. Pasangkan judul 20 px dan satu kalimat bukti 14 px di bawah garis separator. Section ini sengaja ringkas. Bahas desain, responsivitas, transparansi harga, SEO dasar, source code setelah lunas dan dukungan. Bedakan template dari desain yang dibuat dari nol.

### 05 · Layanan dan katalog · #layanan, #harga

Daftar layanan memakai baris selebar grid dengan separator, tinggi minimum 80 px di desktop dan judul berukuran `package` agar H2 tetap paling menonjol. Baris hanya memberi informasi, bukan tautan. Di desktop dengan pointer, deskripsi muncul saat baris di-hover atau difokus lewat Tab, bersamaan dengan latar biru dan teks putih. Pada layar sentuh dan tata letak bertumpuk, deskripsi selalu terlihat. Teksnya tetap ada di HTML.

Di bawah 48rem, setiap layanan menjadi kartu putih dengan border separator dan radius 8 px. Saat halaman digulir, kartu menempel di bawah header dan menutupi kartu sebelumnya, sementara tepi atas kartu lama tetap terlihat 10 px dan mengecil 3% per tingkat. Tidak ada efek hover atau isian biru di lebar ini. Mekanismenya `position: sticky` dan scroll-driven animation CSS tanpa JavaScript. Browser yang belum mendukungnya tetap menumpuk kartu tanpa mengecil.

Harga tampil berurutan di satu halaman tanpa tab, mengikuti urutan membeli seperti di [Aje Media](https://ajemediaservices.com/). Setiap blok memakai H3 di kiri dan satu kalimat di kanan. Gaya kartu mengikuti halaman harga Clerica, yaitu putih, border separator, radius 8 px dan tanpa bayangan. Company Profile memakai kartu biru sebagai satu-satunya rekomendasi.

| Blok | Desktop | Isi dan aksi |
|---|---|---|
| Paket website · #harga-website | 3 × 2 | Enam paket. “Pesan …” membuka dialog add-on. “Lihat rincian” membuka dialog berisi harga, termin dan cakupan. “Lihat konsep” membuka contoh website sejenis di tab baru, bukan halaman detail proyek. Tautan disembunyikan bila paket belum punya contoh |
| Custom · #harga-custom | 4 kolom | Custom Website, Web Application, PWA dan Android. Harga upgrade PWA menjadi butir fitur di kartu PWA dan cakupannya ada di dalam dialog PWA. Chat WhatsApp hanya ada di dialog. Tampilkan “Mulai” dan “Diskusikan proyek” menuju brief terisi |
| Perawatan · #maintenance | 4 kolom | Empat tingkat Care per bulan |
| Paket Hemat · #paket-hemat | 1 baris | Durasi 3, 6 dan 12 bulan. Jenis website dipilih di dialog |

**Satu rekomendasi per blok.** Paket website menandai Company Profile, Custom menandai Web Application (`recommendedCustomId`), dan Perawatan mengikuti Care minimum paket yang direkomendasikan. Penandanya `Badge` varian `recommended` di tengah tepi atas kartu bersama bidang biru. Di bawah 48rem, penanda berada di dalam kartu, rata kiri di atas nama paket. “Best seller” atau “terlaris” hanya boleh dipakai setelah ada data penjualan.

**Rincian selalu berupa dialog.** Kartu website dan custom tidak pernah memanjang untuk menampilkan rincian. Isinya dibuka dengan panel harga biru. Untuk website, satu bilah membagi harga menjadi DP, termin dan pelunasan sesuai porsinya. Setelah itu tiga fakta dengan ikon (pengerjaan, revisi, garansi), lalu cakupan dan pembayaran dalam baris. Mulai tablet, judul baris berada di kiri dan tetap terlihat saat daftarnya digulir.

**Dialog add-on** menampilkan paket terpilih, pilihan perawatan Care dan rincian biaya. Kartu terpilih memakai `surface-tint` dan border biru, harganya biru. Total dan pembayaran awal tetap terlihat di bagian bawah dan berubah langsung melalui `role="status"`. Aksi utamanya “Lanjut pesan lewat WhatsApp” dengan pesan yang sama persis dengan pilihan, pendampingnya “Isi brief dulu”. Tanpa nomor WhatsApp, aksi utama menjadi brief. Tanpa JavaScript, tombol “Pesan” menjadi tautan biasa ke WhatsApp atau brief.

Tablet memakai dua kolom. HP memakai carousel geser dengan titik 8 px berjarak 8 px, titik aktif selebar 20 px, dan area sentuh 16 × 44 px. Kartu tetap bisa digeser langsung. Urutan kartu adalah nama → siapa yang cocok → harga → waktu → fitur pembeda → aksi utama → tombol `underline`. Fitur memakai ikon `BadgeCheck`. Padding vertikal kartu 40 px, jarak antarkelompok 32 px dan antarfitur 16 px. Aksi sejajar di tepi bawah semua kartu dalam satu baris. Baris nama, audiens dan harga sejajar lewat subgrid, tanpa mengunci tinggi teks.

- Jelaskan bahwa klien menyiapkan domain dan hosting sendiri di pengantar paket custom, dialog pesanan, konsultasi dan FAQ. Kartu harga tidak mengulangnya. Dialog rincian website mencantumkannya di “Di luar paket”.
- Tulis jumlah revisi sebagai 1x, 2x atau 3x, bukan “putaran”. Kuota awal di KATALOG tidak ditampilkan di kartu maupun dialog rincian.
- **Paket Hemat** menampilkan 3, 6, 12 bulan dengan 6 bulan terpilih di dialog. Diskon hanya atas jasa awal. Selama tarif promo belum disahkan, tampilkan “Minta penawaran paket” tanpa angka penghematan, harga coret atau badge promo.
- **Maintenance** menampilkan Basic, Business, Pro dan Custom dengan cakupan dan biaya per bulan dari katalog. Tanpa batas jumlah atau menit selama sesuai cakupan. Integrasi dan fitur baru perlu penawaran.
- **Student Pack** berupa banner selebar grid setelah blok harga terakhir. “Belajar membuat aplikasi dengan template dan pendampingan.” Tampilkan “Mulai Rp300.000” dan “Lihat Student Pack” ke /student-pack. Jangan jadikan Laravel headline.

### 06 · Proyek Pilihan · #projects

Header tiga kolom berisi H2 dua baris “Proyek Pilihan.”, subjudul singkat, dan tombol `default` “Lihat semua proyek” menuju /projects. Tampilkan enam proyek pilihan dalam 3 × 2. Rasio gambar mengikuti kolom, yaitu 5:4, 4:5 dan 16:10. Tablet memakai dua kolom dan HP satu kolom, dengan rasio seragam 16:10 supaya lebar tangkapan layar tetap utuh.

Kartu tanpa latar, border atau bayangan. Isinya gambar, nama, `tagline` satu baris, lalu tag biru dipisah titik dengan “Concept Project” atau “Portofolio” di urutan pertama. Portofolio dipakai untuk situs yang sudah ada di luar vourdev, jadi tidak boleh disebut konsep. Crop selalu dimulai dari tepi atas gambar supaya navigasi dan judul rancangan terlihat. Isi `coverFocus` di frontmatter bila crop 4:5 memotong tulisan pada gambar. Satu tautan per karya. Saat pointer mouse berada di atas kartu, lingkaran biru 185 px “Explore Portfolios” mengikuti pointer dan kursor sistem disembunyikan. Tanpa metrik, logo klien atau hasil rekaan.

Halaman /projects mengikuti halaman Our Work Clerica dan memakai kartu yang sama (`ProjectShowcase`). Urutannya H1 dengan `accent-warm`, satu baris berisi pengantar dan filter, grid tiga kolom dengan rasio campuran, lalu ajakan akhir. Breadcrumb hanya berupa data terstruktur.

Halaman /projects/[slug] menjawab satu pertanyaan per bagian. Semua H2 berukuran judul fitur agar H1 tetap paling menonjol.

1. Pembuka berisi H1, ringkasan, tombol `blue` “Buat proyek serupa” dan `light-gray` “Kunjungi website”. Di kanan ada daftar fakta berisi jenis, layanan, bidang, teknologi, dan tahun bila ada. Concept Project diberi keterangan bahwa proyek itu contoh rancangan, bukan pesanan klien. “Kunjungi website” hanya tampil bila pemilik menyetujui tautannya (`url`).
2. Gambar sampul selebar grid.
3. Cerita dalam baris berpemisah, judul di kiri dan teks di kanan. Concept Project memakai Kebutuhan, Masalah, Solusi. Portofolio memakai Tentang proyek, Masalah, Solusi, tanpa menyebut peran vourdev.
4. Fitur utama dengan judul dan satu kalimat penjelas.
5. Tampilan halaman, yaitu dua potongan tangkapan layar 16:10 dengan keterangan. Tombol di sudut gambar membuka ukuran penuh di tab baru.
6. Paket yang mendekati, dengan harga dan lama pengerjaan dari konfigurasi. Tulis bahwa itu harga proyek baru, bukan biaya proyek yang sedang dibuka.
7. Artikel terkait dan proyek berikutnya.

### 07 · Alur pengerjaan proyek · #proses

Section selebar layar dengan latar #F5F5FF dan tinggi maksimal satu layar, termasuk pada 1280 × 720 dan 375 × 812. H2 di kiri, subjudul di kanan. Enam langkah disusun 3 × 2 berpola S pada ≥ 1120 px. Baris pertama berjalan 1 → 2 → 3, garis putus-putus berbelok di sisi kanan, lalu baris kedua berjalan kanan ke kiri 4 → 5 → peluncuran. Urutan DOM tetap 1 sampai 6. Di bawah 1120 px, langkah berurutan vertikal dengan garis vertikal. Jarak menyusut lebih dulu pada layar pendek.

| Langkah | Label | Informasi wajib |
|---|---|---|
| 1 Konsultasi dan estimasi | Gratis | Perkiraan biaya dan waktu |
| 2 Penawaran dan DP | Tanda jadi | Hasil kerja, termin, revisi, garansi. DP mengonfirmasi slot |
| 3 Materi dan desain | Persetujuan | Mulai setelah DP terverifikasi dan materi lengkap |
| 4 Pengembangan | Lingkungan uji | Termin kedua setelah target tertulis tercapai |
| 5 Pengujian dan revisi | Revisi minor | Perbaikan kesalahan studio tidak mengurangi jatah |
| 6 Peluncuran dan perawatan | Pelunasan | Serah akses, garansi sejak serah terima, perawatan |

Lingkaran nomor 44 px berwarna biru, 32 px di HP, dan langkah terakhir #1D1D1D dengan ikon roket. Kartu putih memakai border separator dan pil label #FFE6BE, yang disembunyikan di HP. Teks DP wajib dan aturan pembatalan berada di disclosure “Ketentuan DP dan pembatalan” di bawah peta.

### 08 · Testimoni · #testimoni

Section #1D1D1D dengan H2 putih di kiri, subjudul di kanan dan track horizontal native. Mouse bisa menarik track, sentuhan dan keyboard memakai scroll native. Di atas track, kursor mouse berubah menjadi lingkaran biru 185 px “< Drag >”. Di bawah kutipan ada tombol bulat “Testimoni sebelumnya” dan “Testimoni berikutnya” beserta posisi seperti “1–2 dari 4” untuk keyboard dan sentuhan. Tanpa autoplay. Satu testimoni menjadi kutipan statis.

Data ada di `src/data/testimonials.ts`. Isi saat ini adalah **contoh**, bernama “Klien contoh A–D” dan bertanda `dummy: true`. Build produksi selalu membuang entri dummy, sehingga section hilang sampai ada kutipan berizin. Ganti data atau ubah `testimonialsEnabled` pada tiket 29.

### 09 · Artikel terbaru

Diletakkan setelah FAQ. Tiga artikel terbit terbaru dalam tiga kolom, satu kolom di HP, tanpa border, radius atau bayangan. H2 di kiri dan tombol `default` di kanan. Gambar 14:9, lalu kategori dan tanggal lokal berwarna biru dengan pemisah titik, judul dan ringkasan. Sediakan “Lihat semua artikel”. Jangan menampilkan kartu kosong bila baru satu artikel tersedia.

Halaman /artikel mengikuti halaman blog Clerica. Urutannya H1 “Artikel terbaru”, kalimat pengantar, satu artikel pilihan dua kolom dengan tombol “Baca artikel”, satu baris tombol kategori, lalu grid tiga kolom. Sampul artikel adalah karya abstrak buatan sendiri di `public/images/articles`. Artikel pilihan tetap di atas saat menyaring dan ikut masuk ke grid jika kategorinya dipilih, sehingga tidak ada kategori kosong. Kategori berupa radio berbentuk kotak bersudut 4 px dengan “Semua” di awal, dan pilihan aktif berwarna biru. Tidak ada kolom pencarian. “Muat lebih banyak” berada di tengah. Jumlah hasil hanya tampil saat menyaring. Kartu menampilkan kategori dan tanggal, waktu baca ada di halaman artikel. Breadcrumb di /artikel dan /kontak hanya berupa data terstruktur. Halaman artikel dibuka dengan header #1D1D1D berisi metadata, H1, ringkasan, penulis, tombol bagikan dan gambar selebar grid. Isi memakai daftar isi di kiri dan kolom baca maksimal 68ch. Kedua halaman ditutup dengan ajakan akhir.

Halaman /tentang-kami mengikuti halaman tentang Aje Media. Urutannya panel biru berisi H1 dan ilustrasi, strip fakta studio, empat layanan dengan harga mulai dari konfigurasi, alur kerja, kepemilikan aset, perawatan Care, enam prinsip kerja, teknologi, lalu ajakan akhir menuju proyek. Setiap fakta berasal dari KATALOG, PRD atau konfigurasi. Panel tidak punya tombol karena navbar sudah memuat “Konsultasi”. Ilustrasinya menggambarkan kalimat pembuka, yaitu katalog dan pesanan toko Nusa Goods serta jadwal Ruang Barber. Keduanya hanya nama di dalam ilustrasi dan tidak punya halaman proyek. Di HP, layar jadwal turun ke bawah katalog. Di desktop, fakta studio menjadi strip ringkas di tepi bawah panel. Di HP dan tablet, fakta menjadi section “Sekilas vourdev” dengan ikon. Perawatan Care tampil sebagai satu panel daftar yang tingginya mengikuti diagram kepemilikan aset.

Halaman /student-pack dibuka dengan teks di kiri dan ilustrasi di atas bidang biru di kanan. Ilustrasi menampilkan formulir tambah buku dan kode Laravel di baliknya. Angka 1 sampai 3 menghubungkan setiap kontrol dengan baris kodenya. Ilustrasi dibuat dengan HTML, bukan gambar, tanpa keterangan di bawahnya. Setelah itu tiga kartu isi template, lalu Student Basic dan Student Plus dengan `PriceCard` yang sama seperti paket website.

### 10 · FAQ, ajakan akhir dan footer

FAQ satu kolom selebar grid. H2 besar rata kiri di atas, pertanyaan 20 px dipisah garis 1 px, chevron dalam lingkaran 45 px di kanan. Jawaban pertama terbuka saat halaman dimuat dan hanya satu jawaban terbuka pada satu waktu. Saat terbuka, lingkaran menjadi #1D1D1D dan garis bawah menjadi 4 px. Pertanyaan dan jawaban memakai Outfit. Jawaban 18 px bobot 400, line-height 1,2 di desktop dan 1,4 di HP, selebar grid, 24 px di bawah pertanyaan. Bahas biaya, DP, jadwal, hosting, revisi, garansi, source code dan maintenance.

Penutup memakai #1D1D1D dengan titik status “Konsultasi terbuka”, headline dua baris “Punya rencana website?” (putih) dan “Bahas dulu dengan kami.” (`accent-cool`), tombol `white` “Ceritakan proyekmu” dan tombol `default` “Tentang kami”. Stempel melingkar biru “vourdev • web & app studio •” berada di kanan bawah. Lingkaran jatuh dan memantul seperti bola sebelum diam. Tulisannya berputar, wordmark di tengah tetap diam.

Footer putih dengan empat kolom. Kolom berisi wordmark, bio dan ikon kontak, lalu navigasi, legal, serta kontak dan lokasi. Lokasi berisi “Depok, Jawa Barat” dan “Melayani seluruh Indonesia”. Wordmark “vourdev” #312ECB membentang selebar container di baris terakhir.

Halaman 404 memakai H1 dua baris dengan baris kedua `accent-warm`, tombol `blue` “Kembali ke Beranda”, tautan ke layanan, lalu angka 404 bergradasi selebar grid.

Tombol WhatsApp melayang muncul setelah hero, 56 px desktop atau 48 px HP, berbentuk lingkaran, logo WhatsApp putih di atas hijau #25D366. Hijau ini hanya untuk tombol tersebut. Jaga jarak 16 px dari safe area. Sembunyikan saat menu atau dialog aktif dan di /kontak. Jangan menutupi footer, tombol form atau fokus keyboard.

## 6. Bahasa antarmuka

Gunakan Bahasa Indonesia profesional, kami–kamu dan sentence case. Sebut pelaku dan tindakannya. Hindari pembuka “Bayangkan”, slogan penutup, rentang semu “dari X sampai Y”, judul berupa pertanyaan retoris dan tanda pisah em dash. Pakai koma sebelum “dan” atau “atau” pada rincian tiga unsur atau lebih. Pertahankan nama paket, Projects, Student Pack dan WhatsApp. Awali tombol dengan kata kerja. Bedakan “Lihat rincian”, “Buka WhatsApp” dan “Kirim brief”. Gunakan “Lanjutkan” dan “Kembali” secara konsisten. Tulis kalimat utuh per kondisi dan hilangkan baris yang tidak punya data. Gunakan angka dari konfigurasi yang sama dengan tampilan.

### Dari halaman ke WhatsApp

Setiap CTA ke WhatsApp membuka pesan siap edit. Semua tautan langsung menuju WhatsApp tanpa pratinjau di situs, lewat `ChatLink`. Jika nomor dimatikan, tautan yang sama menuju formulir brief. Jangan mengarahkan pengunjung ke nomor contoh. Gunakan seluruh konteks di TEKNIS §4, termasuk tombol melayang, footer, Student Pack, artikel dan maintenance.

| Pemicu | CTA | Contoh pesan yang dibuka |
|---|---|---|
| Umum | Konsultasi via WhatsApp | Halo vourdev, saya ingin membuat website untuk usaha saya. Bisa bantu memilih paket? |
| Widget | Konsultasi gratis | Halo vourdev, saya ingin menampilkan produk dan menerima pesanan lewat WhatsApp. Saya mendapat rekomendasi Katalog Produk seharga Rp2.000.000 untuk jasa pembuatan. Bisa kita bahas? |
| Website | Lanjut pesan lewat WhatsApp | Halo vourdev, saya tertarik paket Company Profile seharga Rp1.500.000. Saya menyiapkan domain dan hosting sendiri. Bagaimana proses pemesanannya? |
| Concept Project | Bahas proyek serupa | Halo vourdev, saya melihat GoTravel (Concept Project). Saya ingin membahas website serupa untuk bisnis saya. |
| Brief | Lanjut via WhatsApp | Halo vourdev, saya ingin membuat sistem reservasi untuk satu cabang. Saya menargetkan peluncuran bulan depan. Bisa kita bahas jadwalnya? |

Contoh memakai sudut pandang calon klien. Jangan mengisi kebutuhan, anggaran atau target yang tidak dipilih. Tampilkan ringkasan brief sebelum membuka WhatsApp. Jangan otomatis menyertakan nomor, email atau tautan privat. Membuka chat belum mengirim pesan, membayar DP atau mengunci slot.

### Form brief di /kontak

Bagian atas mengikuti halaman Contact Clerica, putih dan rata tengah, berisi H1 dua baris dengan `accent-warm`, tautan WhatsApp dan email, jam WIB, lalu ajakan gulir berikon panah. Isian dan alur form mengikuti halaman brief Aje Media (https://ajemediaservices.com/brief/), sedangkan tampilannya memakai gaya vourdev. Form berada di section #1D1D1D (`inverse-form`) dengan H2 putih, selebar grid. Penanda langkah berisi “Langkah 1 dari 5” dalam IBM Plex Mono dan lima garis 2 px yang memutih sampai langkah aktif. Nama langkah tampil mulai tablet. Kolom bergaris bawah tanpa latar, dua kolom mulai tablet, label di atas, teks isian 16 px, contoh isian sebagai placeholder putih 50% dan tanda * untuk yang wajib. Di kolom beberapa baris, teks menempel ke garis bawah. Kolom aktif ditandai garis bawah putih 2 px tanpa bingkai. Pilihan dan tombol tetap memakai garis fokus. Pilihan berbentuk kotak bersudut 4 px. Pilihan tunggal memakai bidang biru yang bergeser, pilihan ganda mengisi tiap kotak. Jadwal dan ringkasan dipisah garis, tanpa kartu. Tombol utama `white`, Kembali `light-gray`, aksi kedua `outline`. Fokuskan judul langkah baru.

| Langkah | Isi | Wajib |
|---|---|---|
| 1 Bisnis | Nama usaha, bidang, kota, tautan, cerita usaha, produk, pelanggan, pembeda, nama penanggung jawab, WhatsApp, email | Nama usaha, bidang, penanggung jawab, WhatsApp |
| 2 Tujuan & paket | Tujuan utama, tindakan pengunjung, layanan, paket berharga dari konfigurasi, halaman, fitur | Tujuan, layanan atau “Belum yakin” |
| 3 Konten & desain | Aset, penulis teks, folder aset, website referensi, kesan (maks. 3), yang dihindari | Tidak ada |
| 4 Domain & jadwal | Domain dan hosting, nama domain, target online, paket Care, usulan jadwal Zoom, catatan, persetujuan | Tanggal, jam, persetujuan |
| 5 Cek & kirim | Ringkasan per langkah dengan tombol “Ubah” | `white` “Kirim brief ke WhatsApp”, `outline` “Kirim lewat email” dan “Salin isi brief” |

Jam Zoom adalah usulan yang dikonfirmasi lewat WhatsApp, bukan jam operasional. Tanggal paling awal besok menurut WIB.

| Kondisi | Teks antarmuka |
|---|---|
| Ada kolom wajib kosong | Lengkapi kolom yang ditandai dulu. |
| Belum memilih layanan | Pilih layanan atau pilih “Belum yakin”. |
| WhatsApp tidak valid | Periksa nomor WhatsApp. Gunakan awalan 08 untuk Indonesia atau kode negara untuk nomor lain. |
| Belum menyetujui | Centang persetujuan untuk melanjutkan. |
| Mengirim | Mengirim brief… |
| Email utama diterima penyedia | Brief kamu sudah terkirim. Kami akan menghubungimu lewat WhatsApp paling lambat satu hari kerja untuk mengonfirmasi jadwal. |
| Terlalu banyak percobaan | Tunggu sebentar sebelum mencoba lagi, atau kirim lewat WhatsApp. |
| Pengiriman gagal | Pengiriman belum terkonfirmasi. Isianmu masih tersedia di tab ini. Coba lagi atau kirim lewat WhatsApp. |
| Filter kosong | Belum ada proyek untuk kategori ini. Tampilkan semua proyek. |
| Ketersediaan penuh | Jadwal bulan ini sudah penuh. Tanyakan jadwal berikutnya. |

Semua keadaan kosong memakai `EmptyState`. Pesan dan satu aksinya berada di tengah area, mendatar dan tegak, dengan tinggi minimal 320 px.

Hubungkan pesan error ke input dengan aria-describedby dan aria-invalid. Fokuskan field pertama yang perlu diperbaiki. Selama pengiriman cegah kirim ganda. Pertahankan draft saat gagal. Umumkan sukses satu kali. Jika hanya email konfirmasi klien gagal, jangan minta kirim ulang.

**Teks DP wajib** pada rincian paket, proses dan FAQ mengikuti KATALOG. “DP adalah tanda jadi dan konfirmasi pemesanan slot. Kami mulai mengerjakan proyek setelah DP terverifikasi, ruang lingkup disepakati, dan materi serta akses yang diperlukan lengkap. Konsultasi awal gratis.” Jelaskan pembayaran penuh Student Pack dan maintenance pada rincian masing-masing.

## 7. Gerak ringan di Next.js

Pakai CSS untuk perubahan state dan transisi sederhana. Pertahankan HTML halaman yang terbaca dari server. Testimoni memakai scroll native tanpa pustaka carousel. Jangan memuat GSAP, ScrollTrigger, Lenis dan Framer Motion bersamaan. Scroll browser tetap native.

Timing mengacu pada pengamatan langsung situs Clerica, 22 Desember 2026. Reveal di sana sekitar 1 detik dengan jeda 100 ms, isi baris layanan 200 ms, ikon menu 300 ms, dan FAQ 300 ms. Nilai vourdev tersimpan sebagai token `--motion-*` di globals.css.

| Interaksi | Perilaku standar | prefers-reduced-motion: reduce |
|---|---|---|
| Hero | Status, dua baris H1, subjudul dan tombol muncul berurutan, 900 ms dengan jeda 100 ms dan naik 32 px. Gambar LCP tidak disembunyikan, hanya settle dari skala 1,015 | Posisi final sejak awal |
| Tab “Let’s chat” | Mengintip dari balik gambar saat halaman dibuka. Hover dan fokus hanya mengubah warna dalam 300 ms | Langsung berwarna |
| Menu | Panel terbuka dari tepi atas ke bawah dalam 500 ms dan menutup 300 ms. Ikon mengikuti Clerica, yaitu dua garis 24 × 3 px bergeser 26 px dalam 200 ms sambil menyatu selama 300 ms dengan jeda 100 ms. Saat menutup, gerakannya berbalik tanpa jeda. Item muncul berjeda 50 ms | Langsung terbuka dan tertutup |
| Section | Judul dan item di bawah layar muncul sekali saat masuk 12% dari tepi bawah, 900 ms dengan jeda 100 ms | Selalu terlihat |
| Baris layanan | Teks bergeser 24 px dalam 200 ms, biru mengisi dari bawah dan deskripsi muncul dalam 350 ms | Langsung biru dan terbuka |
| Kartu layanan mobile | Menempel di bawah header dan menumpuk mengikuti scroll native, kartu di belakang mengecil 3% per tingkat, tanpa hover dan reveal | Daftar kartu biasa, juga pada layar yang lebih pendek dari 32rem |
| Tab dan filter | Satu penanda bergeser ke tab terpilih dalam 350 ms (`tabs.module.css`, CSS anchor positioning) | Langsung pindah |
| Dropdown | Daftar turun 8 px dan memudar masuk dalam 200 ms, chevron berputar | Langsung terbuka |
| Route map | Langkah muncul berurutan, garis tergambar mengikuti baris lalu mengalir sekitar 5 detik. Saat hover, garis mengalir dan kartu naik 6 px | Garis utuh dan diam |
| Proyek Pilihan | Lingkaran “Explore Portfolios” membesar dari 0 dalam 300 ms dan mengikuti pointer | Langsung muncul di posisi pointer |
| Artikel dan daftar karya | Gambar 1 → 1,04 dalam 400 ms dan judul bergaris bawah | Garis bawah langsung, tanpa zoom |
| Widget konsultasi dan pilihan tunggal di form brief | Bidang biru bergeser ke pilihan baru dalam 350 ms, teks rekomendasi langsung berganti | Langsung |
| Modal | Fade, naik 12 px dan skala 0,98 → 1 dalam 350 ms, keluar 200 ms | Langsung |
| FAQ | Tinggi grid 0fr → 1fr dan chevron 180° dalam 300 ms | Langsung |
| Testimoni | Kursor menjadi lingkaran “Drag”, mengecil dan panahnya melebar saat ditekan. Drag mengikuti penunjuk, lemparan cepat meneruskan ke kutipan berikutnya | Navigasi instan, lingkaran tanpa transisi |
| Garis bawah navbar | Muncul mengikuti 48 px pertama gulir | Selalu terlihat |
| Panah “Gulir ke bawah” di /kontak | Memantul 8 px lalu 3 px, kemudian diam. Satu putaran 1,8 detik | Diam |
| Stempel penutup | Jatuh dari tepi atas section saat 60% tempat mendaratnya terlihat, memantul tiga kali yang makin rendah lalu diam, total 1,6 detik dan hanya sekali. Tulisannya berputar linear, 18 detik per putaran | Diam |
| Tombol dan tautan | Warna 300 ms | Warna langsung |
| Marquee | Linear 32 detik, pause pada hover, fokus, tombol atau di luar viewport | Daftar statis membungkus |

Semua gerak memakai CSS dan IntersectionObserver tanpa pustaka animasi. Tanpa JavaScript, semua konten langsung terlihat.

Gunakan ease-out cubic-bezier(0.22, 1, 0.36, 1) untuk elemen masuk. Utamakan transform dan opacity, hindari transition all, blur bergerak, listener scroll per kartu dan pengukuran layout setiap frame. Pasang efek dekoratif hanya dalam media query prefers-reduced-motion: no-preference. Untuk JS, baca preferensi saat mount, dengarkan perubahannya, hentikan animasi dan lepaskan observer saat unmount. Jangan sembunyikan H1 atau gambar utama sambil menunggu hydration.

## 8. Aturan Anti-Slop

- Tanpa gradasi neon generik, glow, orb, noise dekoratif pada antarmuka. Pengecualian hanya untuk gambar sampul artikel, atas permintaan pemilik agar sejajar dengan blog Clerica. Tulisan bergradasi terbatas pada tiga tempat di §2. Gunakan gambar proyek yang menjelaskan hasil kerja.
- Tanpa shadow berlebihan. Kartu biasa datar. Dialog boleh memakai satu lapisan bayang tipis bila perlu membedakan bidang.
- Tanpa emoji sebagai ikon UI. Gunakan Lucide dengan stroke konsisten. Ikon dekoratif memakai aria-hidden dan kontrol tanpa teks punya nama aksi.
- Hindari kartu bersarang, setiap judul ditempeli badge, atau seluruh section di tengah. Gunakan grid editorial, ruang kosong dan satu penekanan utama.
- Hindari urgensi palsu, testimoni rekaan di produksi, proyek konsep yang disajikan sebagai pesanan klien, klaim “terlaris”, harga coret fiktif dan tombol “Pesan sekarang” jika tujuan hanya konsultasi.
- Tanpa preloader yang menahan konten, autoplay carousel, scroll paksa atau interaksi yang hanya bekerja saat hover.

## 9. Pemeriksaan sebelum rilis

1. Uji 320, 375, 768, 1120 dan 1440 px, zoom 200%, pembesaran teks, label 30% lebih panjang dan arah RTL sebagai uji ketahanan. Pastikan urutan DOM, safe area, judul, CTA, tab dan form tetap terbaca.
2. Bandingkan lebar digit 111111 dan 888888 pada font aktual. Coba nominal Rp125.000.000, diskon, DP dan periode. Periksa jumlah awal dengan kasus W2 serta batas DP pada H2 di [roadmap](ROADMAP.md).
3. Inspeksi kontras terkomputasi untuk default, hover, active, focus, error, hint, disabled dan inverse. Jalankan `pnpm test:motion` pada build pratinjau di port 3391 untuk memeriksa gerak per frame dan reduced motion. Uji Tab, Shift+Tab, Escape, panah, swipe, jeda marquee dan reduced motion yang berubah ketika halaman terbuka.
4. Buka semua template chat tanpa mengirimnya. Pastikan konteks, angka, encoding, label Concept Project dan privasi sesuai. Uji retry, kegagalan email, nomor kosong dan data slot kedaluwarsa.
5. Periksa Home dengan testimoni contoh di pratinjau dan tanpa section testimoni pada build produksi. Pastikan tanpa JavaScript tetap ada judul, gambar, harga dasar dan tautan kontak yang valid. Ukur LCP, CLS dan INP sesuai TEKNIS §6.

**Batas verifikasi.** Rasio di §2 dihitung dari token sRGB solid. Studi Clerica memakai dua lebar layar. Tampilan akhir vourdev, font yang dimuat, kontras hasil komposisi nyata, perangkat sentuh, zoom, RTL dan performa baru bisa diuji setelah implementasi. Untuk mempertahankan ritme editorial, prioritaskan urutan baca, ruang antara judul dan gambar, serta kejelasan rincian pembayaran sebelum menambahkan gerak.

## 10. Standar komponen

Pakai komponen di bawah ini sebelum membuat yang baru. Ekstrak pola menjadi komponen bersama setelah dipakai di dua tempat atau lebih. Section yang hanya muncul sekali tetap lokal.

| Folder | Isi |
|---|---|
| `src/components/ui` | Primitif tanpa data bisnis |
| `src/components/shared` | Komponen yang dipakai beberapa halaman |
| `src/components/home`, `projects`, `articles` | Section dan kartu per domain |
| `src/components/layout` | Header, menu dan footer |

### Primitif

Primitif mengikuti pola shadcn/ui, yaitu CVA untuk varian, Radix Slot untuk `asChild`, dan `cn()` untuk menggabungkan class. Dialog, dropdown dan accordion memakai elemen native agar tetap berfungsi tanpa JavaScript.

| Komponen | Kegunaan |
|---|---|
| `Button` | Semua aksi berbentuk tombol. Enam varian, yaitu `blue`, `default`, `white`, `light-gray`, `outline` dan `underline`. `outline` hanya untuk aksi kedua di form brief. `underline` hanya bergaris bawah, untuk aksi kedua di kartu harga |
| `TextLink`, `inlineLink` | Tautan yang berdiri sendiri dengan area sentuh 44 px, dan tautan di dalam kalimat |
| `Dialog`, `DetailsDialog` | Semua dialog isi. Menu utama punya dialog sendiri di `SiteMenu` |
| `Disclosure` | Ketentuan singkat di balik tautan bergaris bawah |
| `Badge`, `Dot` | Pil label, penanda “Rekomendasi”, dan pemisah tag |
| `Input`, `Select` | Kolom isian dan dropdown |
| `Container`, `EmptyState` | Lebar halaman dan keadaan kosong |
| `choiceRing`, `circleControl` | Ring fokus untuk radio atau checkbox tersembunyi, dan bentuk tombol bulat |
| `tabs.module.css` | Penanda bergeser untuk pilihan tunggal |

### Komponen bersama

| Komponen | Kegunaan |
|---|---|
| `SectionHeader` | Judul section. Kolomnya mengikuti isi, yaitu judul dan kalimat, ditambah aksi, atau judul dan aksi saja |
| `ProjectShowcase`, `ProjectCard` | Semua daftar proyek |
| `ArticleSection`, `ArticleCard`, `ArticleMeta` | Semua daftar artikel |
| `PriceCard` | Paket website, custom, Care dan Student Pack |
| `FaqItem` | Tanya jawab di Home dan Student Pack |
| `StatusIndicator` | Jam WIB dan ketersediaan di hero dan /kontak |
| `ChatLink`, `FloatingChat` | Semua tautan ke WhatsApp. Pesannya dibuat oleh `buildWhatsAppLink` |

Komponen yang sengaja lokal adalah `Hero` beserta tab “Let’s chat”, `Services`, `RouteMap`, `Testimonials`, `FinalCallToAction`, `Header`, `SiteMenu` dan `Footer`.

### Larangan

- Jangan menulis hex, `rgb()`, `oklch()`, warna bawaan Tailwind atau `cubic-bezier()` di luar `globals.css`. `tests/design-tokens.test.ts` menggagalkan tes jika ada.
- Jangan menata `<button>` atau `<a>` agar menyerupai tombol. Pakai `Button`.
- Jangan menambah varian `Button` tanpa memperbarui bagian ini dan §4.
- Jangan menggabungkan class dengan template string di `className`. Pakai `cn()`.
- Daftarkan ukuran teks baru di `src/lib/utils.ts`. Tanpa itu, `cn()` menganggapnya warna dan menghapusnya.
