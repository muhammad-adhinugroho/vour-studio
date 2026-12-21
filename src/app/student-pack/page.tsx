import Image from "next/image";
import { publishedStudentTemplates } from "@/lib/student-templates";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { FaqItem } from "@/components/home/faq-item";
import { FloatingChat } from "@/components/home/floating-chat";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { TextLink } from "@/components/ui/text-link";
import { studentPackages, studentTerms } from "@/config/pricing";
import { formatRupiah } from "@/lib/pricing";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata = {
  title: "Student Pack | vourdev",
  description:
    "Belajar membuat aplikasi dari template fullstack dengan source code, bantuan instalasi dan pendampingan teknis. Bandingkan Student Basic dan Student Plus.",
};

type StudentPackage = (typeof studentPackages)[number];

function StudentChat({
  item,
  template,
}: {
  item: StudentPackage;
  template?: string;
}) {
  const chat = buildWhatsAppLink({
    type: "student",
    serviceId: item.id,
    template,
  });
  const context = (
    <span className={template ? "" : "sr-only"}>
      {" "}
      {item.name}
      {template && <span className="sr-only"> untuk {template}</span>}
    </span>
  );
  return chat.href ? (
    <Button asChild variant="secondary">
      <a href={chat.href}>
        Buka WhatsApp{context}
        <ArrowUpRight aria-hidden />
      </a>
    </Button>
  ) : (
    <details>
      <Button asChild variant="secondary">
        <summary className="list-none [&::-webkit-details-marker]:hidden">
          <MessageCircle aria-hidden />
          Pratinjau pesan{context}
        </summary>
      </Button>
      <p className="mt-field numeric">{chat.message}</p>
    </details>
  );
}

export default function StudentPack() {
  const templates = publishedStudentTemplates();
  return (
    <Container className="pt-group pb-section tablet:pt-intro">
      <header id="hero">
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
        <p className="mt-label text-text-muted">
          Kamu bisa mengubah pesan sebelum mengirimnya di WhatsApp.
        </p>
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
      {templates.length > 0 && (
        <section id="template" className="mt-section">
          <h2>Template yang tersedia</h2>
          {templates.map((template) => (
            <article
              key={template.slug}
              className="page-grid mt-group gap-y-group border-t border-separator pt-group"
            >
              <div className="relative col-span-full aspect-[4/3] tablet:col-span-3 desktop:col-span-5">
                <Image
                  src={template.cover}
                  alt={template.coverAlt}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-contain"
                />
              </div>
              <div className="col-span-full space-y-field tablet:col-span-5 desktop:col-span-7">
                <h3>{template.title}</h3>
                <p>{template.summary}</p>
                <h4 className="font-semibold">Yang kamu pelajari</h4>
                <ul className="list-disc pl-5">
                  {template.learningGoals.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ul>
                <p className="text-text-muted">
                  Teknologi yang digunakan — {template.stack.join(", ")}
                </p>
                <TextLink href={template.preview}>
                  Lihat pratinjau {template.title}
                  <ArrowUpRight aria-hidden />
                </TextLink>
                <div className="grid gap-field">
                  {studentPackages
                    .filter((item) => template.packageIds.includes(item.id))
                    .map((item) => (
                      <StudentChat
                        key={item.id}
                        item={item}
                        template={template.title}
                      />
                    ))}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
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
            <p>
              Kami tidak mengerjakan ujian, laporan atau tugas untuk kamu
              kumpulkan sebagai karya sendiri. Paket tidak mencakup jaminan
              nilai, hosting atau desain dari nol.
            </p>
          </FaqItem>
        </div>
      </section>
      <FloatingChat {...buildWhatsAppLink({ type: "general" })} />
    </Container>
  );
}
