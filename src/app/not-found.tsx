import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";

export const metadata = { title: "Halaman tidak ditemukan | vourdev" };

export default function NotFound() {
  return (
    <Container className="py-section">
      <h1>
        Halaman ini{" "}
        <span className="accent-warm block w-fit pb-[0.1em]">
          tidak ditemukan.
        </span>
      </h1>
      <div className="mt-intro flex flex-col items-start gap-group">
        <p className="max-w-description text-text-secondary">
          Tautannya mungkin salah ketik atau halamannya sudah dipindahkan.
        </p>
        <div className="flex flex-wrap items-center gap-x-glyph gap-y-actions">
          <Button variant="blue" asChild>
            <Link href="/">Kembali ke Beranda</Link>
          </Button>
          <TextLink asChild>
            <Link href="/#harga">Lihat layanan dan harga</Link>
          </TextLink>
        </div>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 1400 610"
        className="mt-section h-auto w-full select-none font-heading font-medium"
      >
        <defs>
          <linearGradient id="kode" x1="0" x2="1">
            <stop
              offset="0"
              style={{ stopColor: "var(--color-accent-start)" }}
            />
            <stop offset="0.55" style={{ stopColor: "var(--color-action)" }} />
            <stop
              offset="1"
              style={{ stopColor: "var(--color-action-bright)" }}
            />
          </linearGradient>
        </defs>
        <text
          x="-21"
          y="592"
          fontSize="830"
          textLength="1443"
          lengthAdjust="spacingAndGlyphs"
          fill="url(#kode)"
        >
          404
        </text>
      </svg>
    </Container>
  );
}
