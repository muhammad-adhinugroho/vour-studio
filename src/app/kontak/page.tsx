import { ArrowDown } from "lucide-react";
import { Breadcrumbs } from "@/components/seo";
import { pageMetadata } from "@/lib/seo";
import { inlineLink } from "@/components/ui/text-link";
import { Container } from "@/components/ui/container";
import { ChatLink } from "@/components/shared/chat-link";
import { StatusIndicator } from "@/components/shared/status-indicator";
import { readSite } from "@/config/site";
import { briefCatalog } from "@/lib/brief-catalog";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { BriefForm } from "./brief-form";
import styles from "./scroll-cue.module.css";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata(
  "/kontak",
  "Ceritakan kebutuhan website atau aplikasimu lewat brief singkat atau WhatsApp. Kami balas paling lambat satu hari kerja.",
  "Kontak dan Konsultasi Proyek",
);

export default function Contact() {
  const chat = buildWhatsAppLink({ type: "general" });
  const { email, indexable } = readSite(process.env);
  return (
    <>
      <Container className="flex flex-col items-center pt-intro pb-section text-center desktop:pt-28">
        <Breadcrumbs path="/kontak" visible={false} />
        <h1>
          Hubungi kami,{" "}
          <span className="accent-warm mx-auto block w-fit pb-[0.1em]">
            ceritakan proyekmu.
          </span>
        </h1>
        <div className="mt-glyph">
          Lebih suka chat? Hubungi kami langsung lewat{" "}
          <ChatLink chat={chat} className={inlineLink}>
            WhatsApp
          </ChatLink>
          {email && (
            <>
              {" "}
              atau{" "}
              <a
                href={`mailto:${email}`}
                className={cn(inlineLink, "[overflow-wrap:anywhere]")}
              >
                {email}
              </a>
            </>
          )}
          .
        </div>
        <div className="mt-group [&>*]:justify-center">
          <StatusIndicator />
        </div>
        <a
          href="#brief"
          className="mt-section flex items-center gap-field text-start"
        >
          <span
            aria-hidden
            className="grid h-13 w-9 shrink-0 place-items-center rounded-full border border-text"
          >
            <ArrowDown size={20} className={styles.arrow} />
          </span>
          <span>
            <span className="text-text-secondary">Gulir ke bawah.</span> Isi
            brief singkat,
            <br />
            kami balas paling lambat satu hari kerja.
          </span>
        </a>
      </Container>
      <section
        id="brief"
        tabIndex={-1}
        className="inverse inverse-form py-section outline-none"
      >
        <Container>
          <h2 className="max-w-[16ch]">Kirim brief proyekmu.</h2>
          <div className="mt-intro">
            <BriefForm catalog={briefCatalog()} simulate={!indexable} />
          </div>
          <noscript>
            <p>
              Aktifkan JavaScript untuk mengisi brief lima langkah atau gunakan
              pilihan kontak di atas.
            </p>
          </noscript>
        </Container>
      </section>
    </>
  );
}
