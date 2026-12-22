import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import concept from "../../../public/images/nusa-goods.webp";
import { cn } from "@/lib/utils";

/** Products of the Nusa Goods concept, by the left edge of their tile in its cover. */
const products = [
  ["Tas kanvas", 487],
  ["Botol minum", 973],
  ["Topi katun", 1459],
] as const;
const tile = { width: 454, height: 517, top: 463 };
const percent = (part: number, whole: number) => `${(part / whole) * 100}%`;

const days = [
  ["Sel", 13],
  ["Rab", 14],
  ["Kam", 15],
] as const;

/** The catalog, order and schedule of the hero sentence, taken from two concept projects. */
export function StudioIllustration({ className }: { className: string }) {
  return (
    <div
      role="img"
      aria-label="Ilustrasi katalog Nusa Goods dengan tombol pesan lewat WhatsApp, dan pilihan jadwal Ruang Barber di layar HP."
      className={cn("relative text-text", className)}
    >
      <div
        aria-hidden
        className="overflow-hidden rounded-card bg-canvas text-[0.75rem] leading-[1.4]"
      >
        <div className="flex gap-1 border-b border-separator px-field py-actions">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="size-2 rounded-full bg-separator-hover"
            />
          ))}
        </div>
        <div className="p-field tablet:p-5">
          <div className="flex items-baseline justify-between gap-field">
            <span className="font-heading text-package">Nusa Goods</span>
            <span className="text-text-secondary">Katalog</span>
          </div>
          <div className="mt-field grid grid-cols-3 gap-label tablet:gap-actions">
            {products.map(([name, left]) => (
              <div key={name} className="min-w-0">
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: `${tile.width} / ${tile.height}` }}
                >
                  <Image
                    src={concept}
                    alt=""
                    sizes="(min-width:1120px) 800px, 1400px"
                    className="absolute h-auto max-w-none"
                    style={{
                      width: percent(concept.width, tile.width),
                      left: percent(-left, tile.width),
                      top: percent(-tile.top, tile.height),
                    }}
                  />
                </div>
                <span className="mt-label block tracking-normal">{name}</span>
              </div>
            ))}
          </div>
          <div className="mt-field border-t border-separator pt-field pb-glyph tablet:pb-label">
            <span className="block text-text-secondary">Pilihanmu</span>
            <span className="block text-control">Tas kanvas, hijau</span>
            <span className="mt-actions inline-block rounded-button bg-action px-field py-label text-text-on-action">
              Pesan lewat WhatsApp
            </span>
          </div>
        </div>
      </div>
      <div
        aria-hidden
        className="relative ms-auto -mt-glyph w-48 rounded-[1.25rem] bg-surface-inverse p-1.5 text-[0.75rem] leading-[1.4] tablet:absolute tablet:-right-2 tablet:-bottom-16"
      >
        <div className="overflow-hidden rounded-[0.9rem] bg-canvas">
          <div className="flex items-center gap-1 border-b border-separator p-actions">
            <ChevronLeft size={14} />
            Ruang Barber
          </div>
          <div className="p-actions numeric">
            <span className="block font-heading text-control">
              Pilih jadwal
            </span>
            <span className="block text-text-secondary">
              Potong rambut, 45 menit
            </span>
            <div className="mt-actions grid grid-cols-3 gap-1 text-center">
              {days.map(([day, date]) => (
                <span
                  key={day}
                  className={cn(
                    "rounded-button py-1.5",
                    date === 14
                      ? "bg-surface-inverse text-text-inverse"
                      : "bg-surface",
                  )}
                >
                  <span className="block">{day}</span>
                  <span className="block text-control">{date}</span>
                </span>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-3 gap-1 text-center">
              {["10.00", "13.00", "15.30"].map((time) => (
                <span
                  key={time}
                  className={cn(
                    "rounded-button py-1.5",
                    time === "13.00" ? "bg-label" : "bg-surface",
                  )}
                >
                  {time}
                </span>
              ))}
            </div>
            <span className="mt-actions block rounded-button bg-action py-label text-center text-text-on-action">
              Lanjutkan
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
