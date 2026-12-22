import { Plus, Search } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const books = [
  ["BK-014", "Algoritma Dasar", "12"],
  ["BK-021", "Basis Data", "8"],
  ["BK-027", "Jaringan Komputer", "5"],
  ["BK-033", "Statistika Terapan", "9"],
];

/** Lines with a step carry the number of the control they belong to. */
const code: { text: string; call?: string; rest?: string; step?: number }[] = [
  { text: "public function ", call: "store", rest: "(Request $request)" },
  { text: "{" },
  { text: "  $data = $request->", call: "validate", rest: "([" },
  { text: "    'judul' => 'required|string',", step: 1 },
  { text: "    'stok' => 'required|integer',", step: 2 },
  { text: "  ]);" },
  { text: "  Buku::", call: "create", rest: "($data);", step: 3 },
  { text: "  return ", call: "to_route", rest: "('buku.index');" },
  { text: "}" },
];

const fields = [
  ["Judul", "Struktur Data", 1],
  ["Stok", "6", 2],
] as const;

function Bar({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center gap-label border-b px-actions py-label",
        dark
          ? "border-separator-inverse text-text-inverse-secondary"
          : "border-separator text-text-secondary",
      )}
    >
      <span className="flex gap-1">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="size-2 rounded-full bg-current opacity-40"
          />
        ))}
      </span>
      <span className="truncate">{children}</span>
    </div>
  );
}

function Step({ children }: { children: number }) {
  return (
    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-label font-sans text-[0.75rem] text-text numeric">
      {children}
    </span>
  );
}

/** A form and the code behind it. Matching numbers tie each control to its line. */
export function LibraryMockup() {
  return (
    <div
      role="img"
      aria-label="Ilustrasi formulir tambah buku di aplikasi perpustakaan. Angka 1 sampai 3 menghubungkan kolom judul, kolom stok, dan tombol simpan dengan baris kode Laravel yang memprosesnya."
      className="rounded-card bg-action p-field text-[0.75rem] leading-[1.4] text-text tablet:p-card"
    >
      <div aria-hidden className="overflow-hidden rounded-card bg-canvas">
        <Bar>localhost:8000/buku</Bar>
        <div className="flex">
          <div className="hidden min-w-0 flex-1 p-field pb-20 tablet:block">
            <div className="flex items-center justify-between gap-label">
              <span className="font-heading text-control">Data buku</span>
              <span className="flex items-center gap-1 rounded-button bg-surface px-label py-1.5">
                <Plus size={14} />
                Tambah buku
              </span>
            </div>
            <span className="mt-actions flex items-center gap-label rounded-button border border-separator px-label py-1.5 text-text-secondary">
              <Search size={14} />
              Cari judul atau kode
            </span>
            <div className="mt-label numeric">
              {books.map(([id, title, stock]) => (
                <div
                  key={id}
                  className="flex items-center gap-actions border-b border-separator py-label"
                >
                  <span className="w-12 shrink-0 whitespace-nowrap text-text-secondary">
                    {id}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{title}</span>
                  <span className="w-6 text-end">{stock}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 border-separator p-field pb-20 tablet:max-w-60 tablet:border-s">
            <span className="font-heading text-control">Tambah buku</span>
            {fields.map(([label, value, step]) => (
              <div key={label} className="mt-actions">
                <span className="flex items-center gap-label">
                  <Step>{step}</Step>
                  {label}
                </span>
                <span className="mt-1.5 block rounded-button border border-control-border px-actions py-label numeric">
                  {value}
                </span>
              </div>
            ))}
            <span className="mt-field flex items-center gap-label">
              <Step>{3}</Step>
              <span className="flex-1 rounded-button bg-action py-label text-center text-text-on-action">
                Simpan
              </span>
            </span>
          </div>
        </div>
      </div>
      <div
        aria-hidden
        className="relative -mt-14 overflow-hidden rounded-card bg-surface-inverse leading-[1.6] text-text-inverse tablet:me-20 tablet:-ms-3"
      >
        <Bar dark>BukuController.php</Bar>
        <div className="py-actions font-mono text-[0.625rem] whitespace-pre tablet:text-[0.75rem]">
          {code.map(({ text, call, rest, step }) => (
            <div
              key={text}
              className={cn(
                "flex min-h-6 items-center gap-label px-label tablet:gap-actions tablet:px-actions",
                step && "bg-surface-inverse-raised",
              )}
            >
              <span className="w-5 shrink-0">
                {step && <Step>{step}</Step>}
              </span>
              <span>
                {text}
                <span className="text-label">{call}</span>
                {rest}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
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
          <Bar dark>Terminal</Bar>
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
