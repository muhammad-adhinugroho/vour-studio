import { Breadcrumbs } from "@/components/seo";
import { pageMetadata } from "@/lib/seo";
import { StudentTemplates, StudentChat, editReminder } from "./templates";
import { publishedStudentTemplates } from "@/lib/student-templates";
import { ArrowLeft } from "lucide-react";
import { FaqItem } from "@/components/home/faq-item";
import { FloatingChat } from "@/components/home/floating-chat";

import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { TextLink } from "@/components/ui/text-link";
import { studentPackages, studentTerms } from "@/config/pricing";
import { formatRupiah } from "@/lib/pricing";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata = pageMetadata(
  "/student-pack",
  "Belajar membuat aplikasi dari template fullstack dengan source code, bantuan instalasi dan pendampingan teknis. Bandingkan Student Basic dan Student Plus.",
);

export default function StudentPack() {
  const templates = publishedStudentTemplates();
  return (
    <Container className="pt-group pb-section tablet:pt-intro">
      <header id="hero">
        <Breadcrumbs path="/student-pack" />

        <TextLink href="/#harga">
          <ArrowLeft aria-hidden />
          Kembali ke katalog
        </TextLink>
        <h1 className="mt-group">Student Pack</h1>
        <p className="mt-group max-w-description text-lead text-text-muted">
          Belajar membuat aplikasi dari template fullstack. Kami membantumu
          memasang aplikasi, membaca source code dan memahami cara kerja tiap
          modul.
        </p>
      </header>
      <section className="mt-intro">
        <h2>Pilih tingkat pendampingan</h2>
        <p className="mt-field numeric">{studentTerms.payment}</p>
        <p className="mt-field">
          {templates.length ? (
            <TextLink href="#template">Lihat template yang tersedia</TextLink>
          ) : (
            "Belum ada template yang bisa dipratinjau. Tanyakan ketersediaannya lewat paket pilihanmu."
          )}
        </p>
        <p className="mt-label text-text-muted">{editReminder}</p>
        <div className="mt-group grid gap-gutter tablet:grid-cols-2">
          {studentPackages.map((item) => {
            const [min, max] = item.workingDays;
            return (
              <Card key={item.id} className="flex flex-col gap-group numeric">
                <h3>{item.name}</h3>
                <p className="price">{formatRupiah(item.price)}</p>
                <dl className="grid gap-label">
                  {[
                    ["Contoh modul CRUD", item.crudExamples],
                    ["Role pengguna", item.roles],
                    [
                      "Penyediaan",
                      (min === max ? min : min + "–" + max) + " hari kerja",
                    ],
                    ["Dukungan teknis", item.supportDays + " hari"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex flex-wrap justify-between gap-label border-b border-separator pb-label"
                    >
                      <dt>{label}</dt>
                      <dd className="font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mb-auto list-disc space-y-label pl-5">
                  {item.included.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <StudentChat item={item} />
              </Card>
            );
          })}
        </div>
        <p className="mt-group">{studentTerms.learning}</p>
      </section>
      {templates.length > 0 && <StudentTemplates templates={templates} />}
      <section className="mt-section page-grid items-start gap-y-group">
        <h2 className="col-span-full desktop:col-span-4">Tanya jawab</h2>
        <div className="col-span-full border-t border-separator desktop:col-span-8">
          <FaqItem question="Apa yang saya pelajari dari modul CRUD?">
            <p>
              Kamu belajar menambah, membaca, mengubah dan menghapus data.
              Misalnya, di aplikasi perpustakaan kamu bisa mencoba mencatat buku
              baru dan memperbarui judulnya.
            </p>
          </FaqItem>
          <FaqItem question="Teknologi apa yang digunakan?">
            <p>
              Template menggunakan {studentTerms.stack.join(", ")}. README
              memandu instalasi di komputer kamu.
            </p>
          </FaqItem>
          <FaqItem question="Apa batas pendampingan akademik?">
            <p>Di luar cakupan Student Pack</p>
            <ul className="list-disc pl-5">
              {studentTerms.excluded.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
          </FaqItem>
        </div>
      </section>
      <FloatingChat {...buildWhatsAppLink({ type: "general" })} />
    </Container>
  );
}
