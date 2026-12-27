import {
  customPackages,
  websitePackages,
  websiteTerms,
} from "@/config/pricing";
import { estimate, formatRupiah } from "./pricing";
import { buildWhatsAppLink } from "./whatsapp";

type WebsiteId = (typeof websitePackages)[number]["id"];
type CustomId = Exclude<(typeof customPackages)[number]["id"], "pwa">;

// The purpose completes "Saya membutuhkan …" in the prepared message.
const purposes: Record<WebsiteId, string> = {
  "landing-page": "halaman promosi produk atau acara",
  "personal-portfolio": "website untuk menampilkan portofolio",
  "company-profile": "website untuk memperkenalkan usaha dan layanan",
  "katalog-produk": "katalog dengan pemesanan lewat WhatsApp",
  "booking-reservasi": "website untuk menerima reservasi dan mengatur jadwal",
  "toko-online": "toko dengan pembayaran online dan pengelolaan stok",
};
const customNeeds: Record<CustomId, [label: string, purpose: string]> = {
  "custom-website": ["Website custom", "website dengan desain dari nol"],
  "web-app": ["Aplikasi web", "dashboard untuk mengelola data dan akses tim"],
  mobile: ["Aplikasi Android", "aplikasi Android untuk Play Store"],
};

export const defaultNeed = "company-profile";
export const needs = [
  ...websitePackages.map(({ id, name }) => ({ id: id as string, name })),
  ...Object.entries(customNeeds).map(([id, [name]]) => ({ id, name })),
  { id: "student-basic", name: "Student Pack" },
  { id: "unsure", name: "Belum yakin" },
];

export type Recommendation = {
  name: string;
  price: string | null;
  detail: string;
  chat: ReturnType<typeof buildWhatsAppLink>;
};

function price(value: number, minimum = false) {
  return (minimum ? "mulai " : "") + formatRupiah(value);
}

export function recommend(need: string): Recommendation {
  const website = websitePackages.find((item) => item.id === need);
  if (website) {
    const input = { mode: "service", serviceId: website.id } as const;
    const result = estimate(input);
    return {
      name: website.name,
      price: price(result.total),
      detail: `DP jasa ${price(result.developmentDP)}. ${"hostingNote" in website && website.hostingNote ? website.hostingNote : websiteTerms.clientHosting}`,
      chat: buildWhatsAppLink({
        type: "widget",
        goal: purposes[website.id],
        input,
      }),
    };
  }
  if (Object.hasOwn(customNeeds, need)) {
    const service = customPackages.find((item) => item.id === need)!;
    const input = { mode: "service", serviceId: service.id } as const;
    return {
      name: service.name,
      price: price(service.price, true),
      detail: `Harga akhir mengikuti penawaran. ${websiteTerms.clientHosting}`,
      chat: buildWhatsAppLink({
        type: "widget",
        goal: customNeeds[need as CustomId][1],
        input,
      }),
    };
  }
  if (need === "student-basic") {
    const { service, total } = estimate({ mode: "student", serviceId: need });
    return {
      name: service.name,
      price: price(total),
      detail: `Template siap pakai, bantuan instalasi, dan dukungan teknis selama ${service.supportDays} hari.`,
      chat: buildWhatsAppLink({ type: "student", serviceId: need }),
    };
  }
  if (need !== "unsure") throw new RangeError("Kebutuhan tidak dikenal.");
  return {
    name: "Konsultasi umum",
    price: null,
    detail:
      "Ceritakan kebutuhanmu. Kami sarankan layanan yang cocok beserta biayanya.",
    chat: buildWhatsAppLink({
      type: "widget",
      goal: "bantuan memilih layanan",
    }),
  };
}
