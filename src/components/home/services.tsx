import type { CSSProperties } from "react";
import styles from "./services.module.css";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Website bisnis",
    description:
      "Landing page, company profile, katalog, booking, dan toko online dengan harga paket yang jelas.",
  },
  {
    title: "Website custom",
    description:
      "Desain dari nol untuk bisnis yang membutuhkan tampilan khas di luar pilihan paket.",
  },
  {
    title: "Aplikasi web & PWA",
    description:
      "Kelola data, alur kerja, dan hak akses tim dari browser. PWA bisa dipasang di perangkat.",
  },
  {
    title: "Aplikasi Android",
    description:
      "Aplikasi Android untuk layananmu, lengkap dengan dashboard web untuk mengelolanya.",
  },
  {
    title: "Bundling & maintenance",
    description:
      "Gabungkan pembuatan website dengan perawatan bulanan sesuai kebutuhanmu.",
  },
  {
    title: "Student Pack",
    description: "Belajar membuat aplikasi dengan template dan pendampingan.",
  },
];

export function Services() {
  return (
    <section id="layanan" tabIndex={-1} className="mt-section outline-none">
      <h2 data-enter className="max-w-[16ch]">
        Layanan untuk setiap tahap bisnismu
      </h2>
      <ul
        role="list"
        className={cn("mt-intro border-separator tablet:border-b", styles.deck)}
        style={{ "--cards": services.length } as CSSProperties}
      >
        {services.map(({ title, description }, index) => (
          <li
            key={title}
            data-enter
            className="border-separator tablet:border-t"
            style={{ "--card": index } as CSSProperties}
          >
            {/* Focusable so the keyboard can reveal what hover reveals. */}
            <div
              tabIndex={0}
              className={cn(
                "flex flex-col gap-x-gutter gap-y-label tablet:justify-center tablet:py-field desktop:min-h-20 desktop:flex-row desktop:items-center desktop:justify-between desktop:py-actions",
                styles.row,
              )}
            >
              <h3 className="text-package">{title}</h3>
              <p className="max-w-[35rem] text-help desktop:w-2/5">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
