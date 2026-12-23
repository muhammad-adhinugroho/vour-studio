import Image from "next/image";
import { LibraryBig, Search, Terminal, X } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { MockBrowser } from "@/components/shared/mock-browser";
import { MockCursor } from "@/components/shared/mock-cursor";
import { MockupDemo } from "@/components/shared/mockup-demo";
import { cn } from "@/lib/utils";
import styles from "./book-demo.module.css";
import { CodeEditor, Step } from "./code-editor";

// Horizontal positions of the three covers in the same photograph.
const books = [
  { stock: 12, position: "2%" },
  { stock: 8, position: "49.6%" },
  { stock: 5, position: "98%" },
];

function Bookshelf() {
  return (
    <div className="mx-auto w-full max-w-88 p-field">
      <div className="flex items-center gap-label">
        <LibraryBig size={20} className="text-link" />
        <span className="font-heading text-control">Koleksi buku</span>
        <Search size={16} className="ms-auto text-text-secondary" />
      </div>
      <div className="mt-actions grid grid-cols-3 gap-actions">
        {books.map(({ stock, position }) => (
          <div key={position}>
            <div className="relative aspect-[3/5] overflow-hidden rounded-button">
              <Image
                src="/images/student-pack-books.webp"
                width={1080}
                height={720}
                alt=""
                sizes="350px"
                className="absolute -top-[15%] h-[128%] w-full object-cover"
                style={{ objectPosition: position }}
              />
            </div>
            <span className="mt-label block text-text-secondary numeric">
              {stock} buku
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const fields = [
  ["Judul", "Struktur Data", 1],
  ["Stok", "6", 2],
] as const;

function BookForm() {
  return (
    <div
      data-demo-target
      className="border-separator bg-surface-tint p-field @min-[31rem]:border-s"
    >
      <div className="flex items-center justify-between">
        <span className="font-heading text-control">Tambah buku</span>
        <X size={16} className="text-text-secondary" />
      </div>
      <div className="relative mt-actions">
        {fields.map(([label, value, step]) => (
          <div key={label} className="not-first:mt-actions">
            <span className="flex items-center gap-label">
              <Step>{step}</Step>
              {label}
            </span>
            <span
              data-step={step}
              className={cn(
                "mt-1.5 block overflow-hidden rounded-button border border-control-border bg-canvas px-actions py-label numeric",
                styles.field,
              )}
            >
              <span
                className="relative inline-block font-mono whitespace-pre"
                style={{ "--letters": value.length } as CSSProperties}
              >
                {value}
              </span>
            </span>
          </div>
        ))}
        <span className="mt-field flex items-center gap-label">
          <Step>{3}</Step>
          <span
            data-step={3}
            className={cn(
              "flex-1 rounded-button bg-action py-label text-center text-text-on-action",
              styles.save,
            )}
          >
            Simpan
          </span>
        </span>
        <MockCursor className={styles.cursor} clicks={[350, 2150, 3300]} />
      </div>
    </div>
  );
}

export function LibraryMockup() {
  return (
    <MockupDemo
      label="Ilustrasi formulir tambah buku di aplikasi perpustakaan. Angka 1 sampai 3 menghubungkan kolom judul, kolom stok, dan tombol simpan dengan baris kode Laravel yang memprosesnya."
      className="@container mx-auto max-w-[44rem] rounded-card bg-action p-actions text-[0.75rem] leading-[1.4] tracking-normal text-text tablet:p-card"
    >
      <MockBrowser
        title="Perpustakaan"
        icon={<LibraryBig size={12} className="text-link" />}
        address="localhost:8000/buku"
        className="@min-[31rem]:me-10"
      >
        <div className="grid pb-glyph @min-[31rem]:grid-cols-[1.45fr_1fr]">
          <Bookshelf />
          <BookForm />
        </div>
      </MockBrowser>
      <CodeEditor />
    </MockupDemo>
  );
}

function Tile({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <li className="flex min-w-0 flex-col overflow-hidden rounded-card border border-separator">
      <div
        aria-hidden
        className="grid h-52 place-items-center overflow-hidden bg-surface-tint p-glyph text-[0.75rem] leading-[1.4]"
      >
        {children}
      </div>
      <div className="p-glyph">
        <h3 className="text-question">{title}</h3>
        <p className="mt-label text-help text-text-secondary">{description}</p>
      </div>
    </li>
  );
}

const panel =
  "w-full max-w-64 rounded-card border border-separator bg-canvas p-actions";
const box = "rounded-button border border-separator px-label py-1.5";

/** What every level includes, each next to a small picture of it. */
export function LearningTiles() {
  return (
    <ul
      role="list"
      className="mt-intro grid gap-gutter tablet:grid-cols-2 desktop:grid-cols-3"
    >
      <Tile
        title="Login dan dashboard"
        description="Pelajari cara pengguna masuk dan apa yang ia lihat sesudahnya."
      >
        <div className={cn(panel, "grid gap-label")}>
          <span className="font-heading text-control">Masuk</span>
          <span className={cn(box, "text-text-secondary")}>
            admin@kampus.test
          </span>
          <span className={cn(box, "text-text-secondary")}>••••••••</span>
          <span className="rounded-button bg-action py-1.5 text-center text-text-on-action">
            Masuk
          </span>
        </div>
      </Tile>
      <Tile
        title="Pencarian dan paginasi"
        description="Lihat bagaimana data dicari, disaring, lalu dibagi per halaman."
      >
        <div className={cn(panel, "grid gap-label")}>
          <span className={cn(box, "flex items-center gap-label")}>
            <Search size={14} className="text-link" />
            basis data
          </span>
          {["Basis Data", "Basis Data Lanjut"].map((title) => (
            <span
              key={title}
              className="border-b border-separator px-label pb-1.5"
            >
              {title}
            </span>
          ))}
          <span className="flex justify-center gap-1 numeric">
            {[1, 2, 3].map((page) => (
              <span
                key={page}
                className={cn(
                  "grid size-6 place-items-center rounded-button",
                  page === 1
                    ? "bg-action text-text-on-action"
                    : "text-text-secondary",
                )}
              >
                {page}
              </span>
            ))}
          </span>
        </div>
      </Tile>
      <Tile
        title="Instalasi dan data contoh"
        description="Ikuti README untuk menjalankan aplikasi, tabel, dan data awal di komputermu."
      >
        <div className="w-full max-w-64 overflow-hidden rounded-card bg-surface-inverse text-text-inverse">
          <div className="flex items-center gap-label border-b border-separator-inverse px-actions py-label text-text-inverse-secondary">
            <Terminal size={14} />
            Terminal
          </div>
          <div className="grid gap-label p-actions font-mono">
            {[
              "composer install",
              "php artisan migrate --seed",
              "php artisan serve",
            ].map((command) => (
              <span key={command} className="truncate">
                <span className="text-label">$</span> {command}
              </span>
            ))}
          </div>
        </div>
      </Tile>
    </ul>
  );
}
