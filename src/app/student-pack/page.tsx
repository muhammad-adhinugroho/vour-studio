import { Breadcrumbs } from "@/components/seo";
import { pageMetadata } from "@/lib/seo";
import { LearningTiles, LibraryMockup } from "./mockups";
import { StudentTemplates, StudentChat } from "./templates";
import { publishedStudentTemplates } from "@/lib/student-templates";
import { FaqItem } from "@/components/shared/faq-item";
import { FloatingChat } from "@/components/shared/floating-chat";
import { SectionHeader } from "@/components/shared/section-header";
import { Container } from "@/components/ui/container";
import { PriceCarousel } from "@/components/shared/price-carousel";
import { PriceCard } from "@/components/shared/price-card";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { studentPackages, studentTerms } from "@/config/pricing";
import { lowestPrice } from "@/lib/pricing";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata = pageMetadata(
  "/student-pack",
  "Belajar membuat aplikasi dari template fullstack dengan source code, bantuan instalasi, dan pendampingan teknis. Bandingkan Student Basic dan Student Plus.",
  "Student Pack, Belajar dari Template Fullstack",
);

const audience = {
  "student-basic": "Untuk memahami satu modul dari awal sampai berjalan.",
  "student-plus": "Untuk belajar beberapa modul dengan hak akses berbeda.",
};

export default function StudentPack() {
  const templates = publishedStudentTemplates();
  return (
    <Container className="pt-group pb-section tablet:pt-intro">
      <header id="hero">
        <Breadcrumbs path="/student-pack" />
        <div className="page-grid mt-glyph items-center gap-y-group">
          <div className="col-span-full desktop:col-span-5">
            <h1>Student Pack</h1>
            <p className="mt-glyph max-w-description text-lead text-text-secondary">
              Belajar membuat aplikasi dari template fullstack. Kami membantumu
              memasang aplikasi, membaca source code, dan memahami cara kerja
              tiap modul.
            </p>
            <div className="mt-group flex flex-wrap items-center gap-x-glyph gap-y-actions">
              <Button variant="blue" asChild>
                <a href="#paket">Pilih paket</a>
              </Button>
              <p className="numeric">Mulai {lowestPrice(studentPackages)}</p>
            </div>
          </div>
          <div className="col-span-full desktop:col-span-7">
            <LibraryMockup />
          </div>
        </div>
      </header>
      <section className="mt-section" aria-labelledby="dipelajari">
        <h2 id="dipelajari">Yang ada di dalam template</h2>
        <LearningTiles />
      </section>
      <section id="paket" tabIndex={-1} className="mt-section outline-none">
        <SectionHeader
          title="Pilih tingkat pendampingan"
          intro={studentTerms.payment}
        />
        <PriceCarousel
          label="Student Pack"
          names={studentPackages.map((item) => item.name)}
          className="mt-intro"
        >
          {studentPackages.map((item, index) => {
            const [min, max] = item.workingDays;
            // Plus repeats the Basic scope, so only its additions are listed.
            const below = studentPackages[index - 1];
            return (
              <PriceCard
                key={item.id}
                heading="h3"
                name={item.name}
                audience={audience[item.id]}
                amount={item.price}
                notes={[
                  `Disiapkan dalam ${min === max ? min : `${min}–${max}`} hari kerja`,
                ]}
                action={<StudentChat item={item} className="w-full" />}
                features={[
                  `${item.crudExamples} contoh modul CRUD`,
                  `${item.roles} role pengguna`,
                  `Dukungan teknis ${item.supportDays} hari`,
                  ...(below ? [`Semua cakupan ${below.name}`] : []),
                  ...item.included.slice(below?.included.length ?? 0),
                ]}
              />
            );
          })}
        </PriceCarousel>
        <div className="mt-glyph grid max-w-article gap-label text-help text-text-secondary">
          <p>{studentTerms.learning}</p>
          <p>
            {templates.length ? (
              <TextLink href="#template">Lihat template yang tersedia</TextLink>
            ) : (
              "Belum ada template yang bisa dipratinjau. Tanyakan ketersediaannya lewat paket pilihanmu."
            )}
          </p>
        </div>
      </section>
      {templates.length > 0 && <StudentTemplates templates={templates} />}
      <section className="mt-section">
        <h2>Tanya jawab</h2>
        <div className="mt-intro">
          <FaqItem question="Apa yang saya pelajari dari modul CRUD?">
            <p>
              Kamu belajar menambah, membaca, mengubah, dan menghapus data.
              Misalnya, di aplikasi perpustakaan kamu bisa mencoba mencatat buku
              baru dan memperbarui judulnya.
            </p>
          </FaqItem>
          <FaqItem question="Teknologi apa yang digunakan?">
            <p>
              Template menggunakan {studentTerms.stack.join(", ")}. Ikuti README
              untuk memasangnya di komputermu.
            </p>
          </FaqItem>
          <FaqItem question="Apa batas pendampingan akademik?">
            <p>Di luar cakupan Student Pack</p>
            <ul className="list-disc ps-5">
              {studentTerms.excluded.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
          </FaqItem>
        </div>
      </section>
      <FloatingChat href={buildWhatsAppLink({ type: "general" }).href} />
    </Container>
  );
}
