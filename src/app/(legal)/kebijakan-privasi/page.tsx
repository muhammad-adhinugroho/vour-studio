import { Breadcrumbs } from "@/components/seo";
import { pageMetadata } from "@/lib/seo";
import { TextLink } from "@/components/ui/text-link";
import { readSite } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Section } from "../section";

export const metadata = pageMetadata(
  "/kebijakan-privasi",
  "Pelajari cara vourdev menggunakan data brief, menyimpan pesan, dan menangani permintaan terkait data pribadi.",
);

export default function PrivacyPage() {
  const { email } = readSite(process.env);
  const whatsapp = buildWhatsAppLink({ type: "general" }).href;
  return (
    <>
      <Breadcrumbs path="/kebijakan-privasi" />
      <h1>Kebijakan privasi</h1>
      <Section title="Data yang kamu berikan">
        <p>
          Saat mengisi brief, kamu memilih tujuan, layanan, dan usulan jadwal
          konsultasi. Kami meminta nama usaha, bidang usaha, nama penanggung
          jawab, nomor WhatsApp, dan persetujuan penggunaan data. Alamat email
          opsional.
        </p>
        <p>
          Kamu juga bisa menyertakan cerita usaha, kota, akun media sosial,
          halaman dan fitur, tautan folder aset, website referensi, status
          domain, target waktu, dan catatan. Hindari mengirim kata sandi.
          Pastikan tautan folder hanya berisi materi yang boleh kami lihat.
        </p>
      </Section>
      <Section title="Penggunaan dan pengiriman">
        <p>
          Kami menggunakan brief, sumber permintaan, dan estimasi untuk menilai
          kebutuhan, menyiapkan penawaran, dan menjawab pertanyaanmu.
        </p>
        <p>
          Jika kamu memilih kirim lewat email, Resend memproses email berisi
          brief ke kotak masuk bisnis vourdev. Jika kamu mencantumkan email,
          kami juga mengirim konfirmasi ke alamat itu.
        </p>
        <p>
          Jika kamu memilih WhatsApp, periksa ringkasan sebelum melanjutkan.
          Kamu bisa mengubah pesan di WhatsApp sebelum mengirimnya. Pesan yang
          kamu kirim mengikuti kebijakan WhatsApp.
        </p>
      </Section>
      <Section title="Akses dan masa simpan">
        <p>
          Draf formulir tersimpan sementara di tab browser agar isian tetap ada
          saat halaman dimuat ulang. Draf dihapus setelah pengiriman berhasil,
          saat kamu mengatur ulang formulir, atau saat sesi tab berakhir.
        </p>
        <p>
          Kami mengarsipkan brief di kotak masuk bisnis tanpa membuat basis data
          calon klien terpisah. Akses ditujukan bagi tim yang menangani
          permintaanmu.
        </p>
        <p>
          <strong>Perlu tinjauan pemilik sebelum rilis.</strong> Pemilik vourdev
          belum menetapkan siapa yang boleh membuka kotak masuk, berapa lama
          email disimpan, dan kapan arsip dihapus. Masa simpan di Resend juga
          perlu dikonfirmasi.
        </p>
      </Section>
      <Section title="Analitik situs">
        <p>
          Jika diaktifkan, Google Analytics 4 membantu kami memahami layanan
          yang dilihat dan langkah konsultasi yang digunakan. Data peristiwa
          dibatasi pada ID layanan, kategori, sumber kunjungan, nilai dalam
          rupiah, dan durasi.
        </p>
        <p>
          Kami tidak menyertakan nama, nomor telepon, email, isi brief, tautan
          privat, atau URL percakapan WhatsApp dalam peristiwa analitik.
        </p>
      </Section>
      <Section title="Pertanyaan tentang data">
        <p>
          Kamu bisa menanyakan penggunaan data, meminta salinan, memperbaiki,
          atau meminta penghapusan brief. Sertakan tanggal pengiriman agar kami
          bisa menemukan pesanmu.
        </p>
        {email || whatsapp ? (
          <div className="flex flex-wrap gap-field">
            {email && (
              <TextLink href={`mailto:${email}`}>
                Kirim email ke vourdev
              </TextLink>
            )}
            {whatsapp && (
              <TextLink href={whatsapp}>Hubungi via WhatsApp</TextLink>
            )}
          </div>
        ) : (
          <p>
            Kontak untuk permintaan data belum tersedia. Pemilik vourdev perlu
            mengonfirmasi alamat email dan nomor WhatsApp sebelum rilis.
          </p>
        )}
      </Section>
    </>
  );
}
