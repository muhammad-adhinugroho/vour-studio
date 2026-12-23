import Image from "next/image";
import {
  BatteryFull,
  Check,
  ChevronLeft,
  ChevronRight,
  Signal,
  MessageCircle,
  Scissors,
  Search,
  ShoppingBag,
  Wifi,
} from "lucide-react";
import collection from "../../../public/images/nusa-goods-collection.webp";
import { MockBrowser } from "@/components/shared/mock-browser";
import { MockCursor } from "@/components/shared/mock-cursor";
import { MockupDemo } from "@/components/shared/mockup-demo";
import { cn } from "@/lib/utils";
import styles from "./booking-demo.module.css";

const days = [
  ["Sel", 13],
  ["Rab", 14],
  ["Kam", 15],
] as const;

function Storefront() {
  return (
    <MockBrowser
      title="Concept Project"
      icon={<ShoppingBag size={12} />}
      address="nusagoods.test"
    >
      <div className="flex items-center gap-actions px-field py-actions">
        <span className="me-auto font-heading text-package">Nusa Goods</span>
        <span className="hidden @min-[23rem]:block">Katalog</span>
        <Search size={16} />
        <ShoppingBag size={16} />
      </div>
      <div className={styles.product}>
        <div className="overflow-hidden">
          <Image
            src={collection}
            alt=""
            sizes="(min-width: 1120px) 410px, (min-width: 640px) 512px, 85vw"
            className={cn("h-auto w-full", styles.photo)}
          />
        </div>
        <span className={styles.selected}>
          <Check size={14} strokeWidth={2.5} />
        </span>
        <div data-demo-target className="p-(--product-inset)">
          <span className="block font-heading text-question">Tas kanvas</span>
          <span className="mt-1 block text-text-secondary">Hijau hutan</span>
          <span
            className={cn(
              "mt-actions inline-flex items-center gap-1.5 rounded-button bg-surface-inverse px-actions py-2.5 text-text-inverse",
              styles.order,
            )}
          >
            <MessageCircle size={14} />
            Pesan via WhatsApp
          </span>
        </div>
        <MockCursor className={styles.cursor} clicks={[600, 1650]} />
      </div>
    </MockBrowser>
  );
}

function BookingPhone() {
  return (
    <div
      aria-hidden
      className={cn(
        "inverse relative ms-auto -mt-2 w-47 max-w-full rotate-4 numeric @min-[23rem]:-me-5 @min-[23rem]:-mt-60",
        styles.phone,
      )}
    >
      <div className="overflow-hidden rounded-[1.35rem] bg-surface-inverse px-actions py-1.5 ring-1 ring-inset ring-separator-inverse">
        <div className="grid grid-cols-[1fr_3.25rem_1fr] items-center gap-1 text-[0.625rem] font-semibold">
          <span className="text-center">9:41</span>
          <span className={styles.camera} />
          <span className="flex items-center justify-end gap-0.5">
            <Signal size={12} strokeWidth={3} />
            <Wifi size={11} strokeWidth={2.5} />
            <BatteryFull size={14} />
          </span>
        </div>
        <div className="mt-actions flex items-center gap-1.5 border-b border-separator-inverse pb-actions">
          <ChevronLeft size={15} />
          <Scissors size={16} className="ms-auto text-label" />
          <span className="me-auto pe-5">Ruang Barber</span>
        </div>
        <span className="mt-actions block font-heading text-question">
          Pilih jadwal
        </span>
        <span className="mt-1 block text-text-inverse-secondary">
          Potong rambut, 45 menit
        </span>
        <div className="mt-field flex items-center justify-between">
          <ChevronLeft size={14} className="text-text-inverse-secondary" />
          Juli 2027
          <ChevronRight size={14} className="text-text-inverse-secondary" />
        </div>
        <div
          data-demo-target
          className="mt-actions grid grid-cols-3 gap-1 text-center"
        >
          {days.map(([day, date]) => (
            <span
              key={day}
              className={cn(
                "rounded-button py-1.5",
                date === 14
                  ? cn("bg-label text-text", styles.day)
                  : "bg-surface-inverse-raised",
              )}
            >
              {day}
              <span className="block font-heading text-control">{date}</span>
            </span>
          ))}
          {["10.00", "13.00", "15.30"].map((time) => (
            <span
              key={time}
              className={cn(
                "rounded-button border py-1.5",
                time === "13.00"
                  ? cn("border-label text-label", styles.time)
                  : "border-separator-inverse",
              )}
            >
              {time}
            </span>
          ))}
        </div>
        <span
          className={cn(
            "mt-field flex items-center justify-center gap-1.5 rounded-button bg-label py-label text-text",
            styles.next,
          )}
        >
          <Check size={14} />
          Lanjutkan
        </span>
        <span className="mx-auto mt-5 block h-1 w-16 rounded-full bg-canvas" />
      </div>
    </div>
  );
}

export function StudioIllustration({ className }: { className: string }) {
  return (
    <MockupDemo
      label="Ilustrasi konsep katalog Nusa Goods dengan pesanan tas kanvas lewat WhatsApp dan pilihan jadwal Ruang Barber di layar HP."
      className={cn(
        "@container text-[0.75rem] leading-[1.4] tracking-normal text-text",
        className,
      )}
    >
      <Storefront />
      <BookingPhone />
    </MockupDemo>
  );
}
