import styles from "./header.module.css";
import Link from "next/link";
import Image from "next/image";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { ArrowUp, ArrowUpRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { MobileMenu } from "./mobile-menu";
import { Navigation } from "./navigation";
import logo from "../../../public/images/brand/vourdev-logo.jpeg";

function Brand() {
  return (
    <Link
      href="/"
      aria-label="vourdev, Beranda"
      className="flex min-h-target items-center gap-label font-heading text-package"
    >
      <Image
        src={logo}
        alt=""
        width={48}
        height={48}
        className="size-10 object-contain tablet:size-12"
      />
      vourdev
    </Link>
  );
}

export function Header() {
  return (
    <header className={`sticky top-0 z-10 bg-canvas ${styles.header}`}>
      <TextLink
        href="#utama"
        className="sr-only focus:fixed focus:top-label focus:left-margin focus:z-10 focus:not-sr-only focus:bg-canvas focus:p-actions"
      >
        Lewati ke konten utama
      </TextLink>
      <Container className="flex min-h-header items-center justify-between gap-label border-b border-separator">
        <Brand />
        <Navigation />
        <MobileMenu>
          <Navigation placement="menu" />
        </MobileMenu>
      </Container>
    </header>
  );
}

export function Footer({ email }: { email: string | null }) {
  const chat = buildWhatsAppLink({ type: "general" });
  return (
    <footer
      id="navigasi"
      tabIndex={-1}
      className="inverse focus-visible:-outline-offset-4 max-[16rem]:[&_.page-grid>*]:col-span-full max-[16rem]:[&_a]:flex-wrap"
    >
      <Container className="flex flex-col items-start justify-between gap-group py-intro tablet:flex-row tablet:flex-wrap">
        <Brand />
        <Navigation placement="footer" />
        <div className="grid w-full max-w-description min-w-0 gap-label tablet:w-72">
          {chat.href ? (
            <>
              <TextLink href={chat.href} className="w-fit text-brand-on-dark">
                Konsultasi via WhatsApp <ArrowUpRight aria-hidden size={20} />
              </TextLink>
              <p id="chat-hint" className="text-help text-text-inverse-muted">
                Kamu bisa mengubah pesan sebelum mengirimnya di WhatsApp.
              </p>
            </>
          ) : (
            <details>
              <summary className="flex min-h-target w-fit cursor-pointer list-none items-center gap-label text-control text-brand-on-dark underline underline-offset-4 [&::-webkit-details-marker]:hidden">
                <MessageCircle aria-hidden size={20} />
                Pratinjau pesan
              </summary>
              <p className="mt-label numeric">{chat.message}</p>
            </details>
          )}
          {email && (
            <TextLink
              className="max-w-full text-brand-on-dark [overflow-wrap:anywhere]"
              href={`mailto:${email}`}
            >
              {email}
            </TextLink>
          )}
        </div>
        <TextLink href="#atas">
          Kembali ke atas <ArrowUp aria-hidden size={20} />
        </TextLink>
      </Container>
    </footer>
  );
}
