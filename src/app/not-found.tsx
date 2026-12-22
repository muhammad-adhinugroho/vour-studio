import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata = { title: "Halaman tidak ditemukan | vourdev" };

export default function NotFound() {
  return (
    <Container className="grid justify-items-start gap-group py-section">
      <p className="metadata text-text-muted">404</p>
      <h1>Halaman tidak ditemukan</h1>
      <Button asChild>
        <Link href="/">
          <ArrowLeft aria-hidden />
          Kembali ke Beranda
        </Link>
      </Button>
      <Link
        href="/#harga"
        className="inline-flex min-h-target items-center text-link underline"
      >
        Lihat katalog layanan
      </Link>
    </Container>
  );
}
