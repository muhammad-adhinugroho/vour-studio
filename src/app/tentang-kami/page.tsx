import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Workflow } from "@/components/home/studio";
import { Technologies } from "@/components/home/technologies";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { technologies } from "@/config/technologies";
import styles from "@/components/home/hero.module.css";

export const metadata: Metadata = {
  title: "Tentang kami | vourdev",
  description:
    "Kenali cara vourdev merancang website dan aplikasi untuk UMKM, startup, dan perusahaan, dari konsultasi hingga serah terima.",
};

export default function About() {
  return (
    <Container>
      <header className="pt-group tablet:pt-intro">
        <p className="metadata text-text-muted">Tentang vourdev</p>
        <h1 className={`mt-(--hero-gap) max-w-[20ch] ${styles.title}`}>
          Kami membuat website dan aplikasi untuk UMKM.
        </h1>
        <div className="page-grid mt-group items-center gap-y-group">
          <p className="col-span-full max-w-description text-lead text-text-muted desktop:col-span-7">
            Di vourdev, kami membantu pelangganmu melihat katalog, memesan
            produk, atau memilih jadwal layanan. Untuk startup dan perusahaan,
            kami juga menawarkan pengembangan khusus sesuai alur kerja bisnismu.
          </p>
          <Button
            asChild
            className="col-span-full justify-self-start desktop:col-span-5 desktop:justify-self-end"
          >
            <Link href="/#konsultasi">
              Mulai konsultasi <ArrowUpRight aria-hidden />
            </Link>
          </Button>
        </div>
      </header>
      <section className="mt-section">
        <h2>Prinsip kerja kami</h2>
        <div className="mt-intro grid gap-x-gutter gap-y-group desktop:grid-cols-3">
          <div className="border-t border-separator pt-field">
            <h3>Mulai dari cara kamu bekerja</h3>
            <p className="mt-label text-text-muted">
              Kalau kamu menerima pesanan lewat WhatsApp, kami bisa
              menghubungkan katalog langsung ke chat. Kamu bisa tetap melayani
              pesanan di sana.
            </p>
          </div>
          <div className="border-t border-separator pt-field">
            <h3>Rinci biaya sejak awal</h3>
            <p className="mt-label text-text-muted">
              Kami memisahkan biaya pembuatan dari biaya domain, hosting, dan
              perawatan agar kamu bisa menghitung anggaran setelah peluncuran.
            </p>
          </div>
          <div className="border-t border-separator pt-field">
            <h3>Uji bersama sebelum rilis</h3>
            <p className="mt-label text-text-muted">
              Kamu bisa mencoba sendiri alur pelanggan, misalnya dari memilih
              produk sampai mengirim pesanan. Kami membahas bagian yang perlu
              diperbaiki denganmu.
            </p>
          </div>
        </div>
      </section>
      <Technologies items={technologies} />
      <Workflow />
    </Container>
  );
}
