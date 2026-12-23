import type { CSSProperties } from "react";
import styles from "./header.module.css";
import menu from "./site-menu.module.css";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { ChatLink } from "@/components/shared/chat-link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { textTarget, TextLink } from "@/components/ui/text-link";
import { contactHref, destinations, legalPages } from "@/config/navigation";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { ContactIcons } from "./contact-icons";
import { SiteMenu } from "./site-menu";
import { cn } from "@/lib/utils";

function Wordmark({ descriptor = "" }: { descriptor?: string }) {
  return (
    <Link
      href="/"
      aria-label="vourdev digital studio, Beranda"
      className={cn(
        textTarget,
        "inline-flex items-center gap-[0.3em] font-heading text-lead tracking-[-0.02em] whitespace-nowrap",
      )}
    >
      vourdev{" "}
      <span className={cn("text-text-muted", descriptor)}>digital studio</span>
    </Link>
  );
}

function Drawer({ email }: { email: string | null }) {
  return (
    <SiteMenu>
      <nav aria-label="Utama">
        <ul role="list" className="grid justify-items-start gap-1">
          {destinations.map(({ label, href }, index) => (
            <li
              key={label}
              className={menu.item}
              style={{ "--order": index } as CSSProperties}
            >
              <a
                href={href}
                className="block font-heading text-menu decoration-2 underline-offset-8 hover:underline"
              >
                {label}.
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div
        className={cn("grid gap-glyph", menu.item)}
        style={{ "--order": destinations.length } as CSSProperties}
      >
        <ul role="list" className="grid justify-items-start">
          {legalPages.map(({ label, href }) => (
            <li key={href}>
              <TextLink
                href={href}
                className="text-text-inverse-secondary hover:text-text-inverse"
              >
                {label}
              </TextLink>
            </li>
          ))}
        </ul>
        <ContactIcons email={email} inverse />
      </div>
    </SiteMenu>
  );
}

export function Header({ email }: { email: string | null }) {
  return (
    <header className={cn("sticky top-0 z-10 bg-canvas", styles.header)}>
      <a
        href="#utama"
        className="sr-only text-control underline underline-offset-4 focus:fixed focus:top-label focus:start-margin focus:z-10 focus:not-sr-only focus:bg-canvas focus:p-actions"
      >
        Lewati ke konten utama
      </a>
      <Container className="flex min-h-header items-center justify-between gap-label">
        <div className="-ms-[11px] flex items-center gap-1">
          <Drawer email={email} />
          <Wordmark descriptor="hidden min-[30rem]:inline" />
        </div>
        <Button
          asChild
          className="min-h-target shrink-0 px-5 py-label text-help max-tablet:relative max-tablet:min-h-9 max-tablet:px-3.5 max-tablet:py-1 max-tablet:after:absolute max-tablet:after:-inset-y-1.5 max-tablet:after:inset-x-0"
        >
          <a href={contactHref}>Konsultasi</a>
        </Button>
      </Container>
    </header>
  );
}

const columnTitle = "text-control text-text-secondary";
const footerLink = `${textTarget} inline-flex items-center underline-offset-4 hover:underline`;

export function Footer({ email }: { email: string | null }) {
  return (
    <footer
      id="navigasi"
      tabIndex={-1}
      className="overflow-hidden bg-canvas focus-visible:-outline-offset-4 max-[16rem]:[&_.page-grid>*]:col-span-full max-[16rem]:[&_a]:flex-wrap"
    >
      <Container className="pt-intro">
        <div className="page-grid gap-y-intro">
          <div className="col-span-full grid content-start gap-glyph tablet:col-span-4">
            <Wordmark />
            <p className="max-w-[36ch] text-text-secondary">
              Kami membuat website dan aplikasi untuk UMKM, startup, dan
              perusahaan, dari konsultasi sampai perawatan.
            </p>
            <ContactIcons email={email} />
          </div>
          <nav
            aria-label="Footer"
            className="col-span-2 tablet:col-span-4 desktop:col-span-2 desktop:col-start-6"
          >
            <h2 className={columnTitle}>Navigasi</h2>
            <ul role="list" className="mt-label">
              {destinations.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={footerLink}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 tablet:col-span-4 desktop:col-span-2">
            <h2 className={columnTitle}>Legal</h2>
            <ul role="list" className="mt-label">
              {legalPages.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className={footerLink}>
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#atas" className={cn(footerLink, "gap-label")}>
                  Kembali ke atas <ArrowUp aria-hidden size={18} />
                </a>
              </li>
            </ul>
          </div>
          <div className="col-span-full grid content-start gap-glyph tablet:col-span-4 desktop:col-span-3">
            <div>
              <h2 className={columnTitle}>Kontak</h2>
              <div className="mt-label grid justify-items-start">
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className={cn(footerLink, "[overflow-wrap:anywhere]")}
                  >
                    {email}
                  </a>
                )}
                <ChatLink
                  chat={buildWhatsAppLink({ type: "general" })}
                  className={cn(footerLink, "text-link")}
                >
                  Konsultasi via WhatsApp
                </ChatLink>
              </div>
            </div>
            <div>
              <h2 className={columnTitle}>Lokasi</h2>
              <p className="mt-label">Indonesia</p>
              <p className="text-text-secondary">Zona waktu WIB (UTC+7)</p>
            </div>
          </div>
        </div>
        <div className="@container mt-intro pb-margin">
          <p
            aria-hidden="true"
            className="-ms-[0.004em] font-heading text-[29.9cqi] leading-[0.8] font-medium tracking-[-0.04em] whitespace-nowrap text-link select-none"
          >
            vourdev
          </p>
        </div>
      </Container>
    </footer>
  );
}
