import { Button } from "@/components/ui/button";
import { contactHref } from "@/config/navigation";
import styles from "./final-call.module.css";
import { RevealContainer } from "./reveal-container";
import { cn } from "@/lib/utils";

function Stamp() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className="absolute end-edge bottom-group size-40 -rotate-12 select-none tablet:size-52 desktop:size-64"
    >
      <circle cx="100" cy="100" r="100" className="fill-action" />
      <path id="stempel" d="M100 24a76 76 0 1 1-.01 0" fill="none" />
      <text
        className={cn(
          "fill-text-on-action font-heading text-[25px]",
          styles.ring,
        )}
      >
        <textPath href="#stempel" textLength="470">
          vourdev • web &amp; app studio •
        </textPath>
      </text>
      <text
        x="100"
        y="107"
        textAnchor="middle"
        className="fill-text-inverse-secondary font-heading text-[22px]"
      >
        vourdev
      </text>
    </svg>
  );
}

export function FinalCallToAction({
  secondary = { href: "/tentang-kami", label: "Tentang kami" },
}: {
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="inverse relative mt-section overflow-hidden">
      <RevealContainer className="grid justify-items-start gap-group pt-section pb-56 tablet:pb-section">
        <p data-enter className="flex flex-wrap items-center gap-x-label">
          <span aria-hidden className="size-2 rounded-full bg-canvas" />
          Konsultasi terbuka.
          <span className="text-text-inverse-secondary">
            Gratis untuk diskusi awal.
          </span>
        </p>
        <h2 data-enter className="text-hero">
          Dari ide sampai diluncurkan.{" "}
          <span className="accent-cool block w-fit pb-[0.1em]">
            Kita kerjakan bersama.
          </span>
        </h2>
        <p data-enter className="max-w-description text-lead">
          Ceritakan apa yang ingin kamu buat. Kami bantu menentukan langkah
          pertamanya.
        </p>
        <div data-enter className="flex flex-wrap gap-actions">
          <Button asChild variant="white">
            <a href={contactHref}>Ceritakan proyekmu</a>
          </Button>
          <Button asChild>
            <a href={secondary.href}>{secondary.label}</a>
          </Button>
        </div>
      </RevealContainer>
      <Stamp />
    </section>
  );
}
