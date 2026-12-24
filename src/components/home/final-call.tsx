import { Button } from "@/components/ui/button";
import { contactHref } from "@/config/navigation";
import { RevealContainer } from "./reveal-container";
import { Stamp } from "./stamp";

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
          Punya rencana website?{" "}
          <span className="accent-cool block w-fit pb-[0.1em]">
            Bahas dulu dengan kami.
          </span>
        </h2>
        <p data-enter className="max-w-description text-lead">
          Ceritakan apa yang ingin kamu buat. Kami sarankan paket yang cocok
          beserta perkiraan biaya dan waktunya.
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
