import { carePlans, careTerms } from "@/config/maintenance";
import {
  customPackages,
  customTerms,
  studentPackages,
  studentTerms,
  websitePackages,
} from "@/config/pricing";
import { estimate, formatRupiah } from "./pricing";
import { buildWhatsAppLink } from "./whatsapp";

type Choice = { id: string; label: string };
type Goal = Choice & { question: string; choices: readonly Choice[] };
export type Answers = { goal: string; answer: string };
type Cost = [label: string, value: string];
type Recommendation = {
  name: string;
  reason: string;
  costs: Cost[];
  notes: string[];
  chat: ReturnType<typeof buildWhatsAppLink>;
};

const purposes: Record<
  (typeof websitePackages)[number]["id"],
  [message: string, label: string, reason: string]
> = {
  "landing-page": [
    "halaman promosi produk atau acara",
    "Promosikan produk atau acara",
    "Satu halaman menyoroti penawaran dan mengarahkan pengunjung ke WhatsApp.",
  ],
  "personal-portfolio": [
    "website untuk menampilkan portofolio",
    "Tampilkan portofolio pribadi",
    "Galeri dengan filter memudahkan calon klien menelusuri karyamu.",
  ],
  "company-profile": [
    "website untuk memperkenalkan usaha dan layanan",
    "Kenalkan usaha dan layanan",
    "Kamu bisa memperkenalkan tim, layanan dan proyek di halaman terpisah.",
  ],
  "katalog-produk": [
    "katalog dengan pemesanan lewat WhatsApp",
    "Tampilkan produk dan terima pesanan lewat WhatsApp",
    "Pelanggan bisa memilih produk dan mengirim detail pesanan lewat WhatsApp tanpa checkout.",
  ],
  "booking-reservasi": [
    "website untuk menerima reservasi dan mengatur jadwal",
    "Terima reservasi dan atur jadwal",
    "Pelanggan bisa memilih waktu yang tersedia tanpa membuat jadwal bentrok.",
  ],
  "toko-online": [
    "toko dengan pembayaran online dan pengelolaan stok",
    "Terima pembayaran online dan kelola stok",
    "Keranjang, pembayaran online dan stok per varian terhubung dalam satu toko.",
  ],
};
const assets = [
  {
    id: "none",
    label: "Belum punya keduanya",
    ownsDomain: false,
    hosting: "none",
  },
  {
    id: "domain",
    label: "Sudah punya domain saja",
    ownsDomain: true,
    hosting: "none",
  },
  {
    id: "hosting",
    label: "Sudah punya hosting saja",
    ownsDomain: false,
    hosting: "unverified",
  },
  {
    id: "both",
    label: "Sudah punya keduanya",
    ownsDomain: true,
    hosting: "unverified",
  },
  { id: "unknown", label: "Belum tahu", hosting: "unknown" },
] as const;

const customNeeds: Record<(typeof customPackages)[number]["id"], string> = {
  "custom-website": "Desain website dari nol",
  "web-app": "Dashboard untuk mengelola data dan akses tim",
  pwa: "Aplikasi web yang bisa dipasang dan dibuka saat offline",
  mobile: "Aplikasi Android untuk Play Store",
};
const discussions = [
  {
    id: "sales",
    label: "Tingkatkan penjualan",
    goal: "saran untuk meningkatkan penjualan",
    reason:
      "Mari bandingkan pemesanan lewat WhatsApp dengan pembayaran otomatis berdasarkan cara kamu berjualan.",
  },
  {
    id: "operations",
    label: "Permudah pekerjaan tim",
    goal: "saran untuk mempermudah pekerjaan tim",
    reason:
      "Ceritakan pekerjaan yang sering kamu ulang agar kami bisa menyarankan fitur yang tepat.",
  },
  {
    id: "general",
    label: "Konsultasi umum",
    goal: "bantuan memilih layanan",
    reason:
      "Ceritakan tujuanmu. Kami bisa membahas pilihan dan biaya setelah kebutuhannya lebih jelas.",
  },
];

export const goals: Goal[] = [
  ...websitePackages.map(({ id }) => ({
    id,
    label: purposes[id][1],
    question: "Domain dan hosting apa yang sudah kamu punya?",
    choices: assets,
  })),
  {
    id: "custom",
    label: "Buat website khusus atau aplikasi",
    question: "Apa kebutuhan utamamu?",
    choices: customPackages.map(({ id }) => ({ id, label: customNeeds[id] })),
  },
  {
    id: "maintenance",
    label: "Rawat website atau aplikasi",
    question: "Sistem apa yang ingin kamu rawat?",
    choices: [
      ...websitePackages.map(({ id, name }) => ({ id, label: name })),
      { id: "app", label: "Aplikasi web, PWA atau aplikasi mobile" },
    ],
  },
  {
    id: "student",
    label: "Belajar membuat aplikasi sebagai mahasiswa",
    question: "Pendampingan seperti apa yang kamu perlukan?",
    choices: studentPackages.map(({ id, supportDays }) => ({
      id,
      label:
        (id === "student-basic"
          ? "Bantuan instalasi"
          : "Instalasi dan sesi penjelasan") +
        ` dengan dukungan ${supportDays} hari`,
    })),
  },
  {
    id: "unsure",
    label: "Belum yakin",
    question: "Apa yang ingin kamu bahas?",
    choices: discussions,
  },
];

export function changeGoal(previous: Answers, goal: string): Answers {
  const isWebsite = (id: string) =>
    websitePackages.some((item) => item.id === id);
  return {
    goal,
    answer:
      previous.goal === goal || (isWebsite(previous.goal) && isWebsite(goal))
        ? previous.answer
        : "",
  };
}

function days([min, max]: readonly number[]) {
  return (min === max ? min : min + "–" + max) + " hari kerja";
}

function price(value: number, minimum = false) {
  return (minimum ? "Mulai " : "") + formatRupiah(value);
}

export function recommend({ goal, answer }: Answers): Recommendation {
  if (goal === "custom") {
    const item = customPackages.find((item) => item.id === answer);
    if (!item) throw new RangeError("Kebutuhan custom tidak dikenal.");
    const input = { mode: "service", serviceId: item.id } as const;
    const result = estimate(input);
    const need = customNeeds[item.id];
    return {
      name: item.name,
      reason: need + " termasuk dalam cakupan layanan ini.",
      costs: [
        ["Jasa pembuatan", price(item.price, true)],
        ["Pengerjaan", days(item.workingDays)],
      ],
      notes: [
        result.terms.quotation,
        ...customTerms.excluded.map((text) => text + " terpisah."),
        ...item.excluded,
      ],
      chat: buildWhatsAppLink({
        type: "widget",
        goal: need[0].toLowerCase() + need.slice(1),
        input,
      }),
    };
  }
  if (goal === "student") {
    const input = { mode: "student", serviceId: answer } as const;
    const result = estimate(input);
    const { service } = result;
    return {
      name: service.name,
      reason:
        `Template siap pakai dan bantuan instalasi dengan dukungan ${service.supportDays} hari.` +
        (answer === "student-plus" ? " Termasuk sesi penjelasan." : ""),
      costs: [
        ["Bayar penuh di awal", price(result.total)],
        ["Penyediaan", days(service.workingDays)],
      ],
      notes: [
        studentTerms.learning,
        "Tidak termasuk pengerjaan tugas, hosting atau desain dari nol.",
      ],
      chat: buildWhatsAppLink({ type: "student", serviceId: answer }),
    };
  }
  if (goal === "maintenance") {
    const system = websitePackages.find((item) => item.id === answer);
    const plan = carePlans.find(
      (item) => item.id === (answer === "app" ? "custom" : system?.minimumCare),
    );
    if (!plan) throw new RangeError("Jenis sistem tidak dikenal.");
    const name = "Care " + plan.name;
    const amount = price(plan.monthly, plan.kind === "from");
    return {
      name,
      reason: `Perawatan minimum untuk ${system?.name ?? "aplikasi"}. ${plan.included.at(-1)}.`,
      costs: [["Bayar di awal per bulan", amount]],
      notes: [
        careTerms[1],
        "Website dari penyedia lain perlu diaudit terlebih dahulu.",
      ],
      chat: buildWhatsAppLink(
        system
          ? { type: "maintenance", serviceId: system.id, careId: plan.id }
          : {
              type: "widget",
              goal: `perawatan aplikasi dengan ${name}, ${amount.replace("Mulai", "mulai")} per bulan`,
            },
      ),
    };
  }
  if (goal === "unsure") {
    const discussion = discussions.find((item) => item.id === answer);
    if (!discussion) throw new RangeError("Tujuan tidak dikenal.");
    return {
      name: "Konsultasi umum",
      reason: discussion.reason,
      costs: [],
      notes: [],
      chat: buildWhatsAppLink({ type: "widget", goal: discussion.goal }),
    };
  }
  return recommendWebsite(goal, answer);
}

function recommendWebsite(goal: string, answer: string): Recommendation {
  const website = websitePackages.find((item) => item.id === goal);
  const asset = assets.find((item) => item.id === answer);
  if (!website || !asset)
    throw new RangeError("Pilihan konsultasi tidak sesuai.");
  const input = {
    mode: "online" as const,
    serviceId: website.id,
    hosting: asset.hosting,
    ownsDomain: "ownsDomain" in asset ? asset.ownsDomain : undefined,
  };
  const result = estimate(input);
  const [purpose, , reason] = purposes[website.id];
  const costs: Cost[] = [["Jasa pembuatan", price(website.price)]];
  const notes =
    asset.id === "unknown"
      ? ["Harga jasa saja belum mencakup domain dan hosting."]
      : [...result.notes];
  if (result.infrastructure) {
    const items = [
      !input.ownsDomain && "Domain",
      input.hosting === "none" &&
        (input.ownsDomain ? "Hosting " : "hosting ") + website.hosting,
    ]
      .filter(Boolean)
      .join(" dan ");
    costs.push([items, price(result.infrastructure, result.kind === "from")]);
  }
  costs.push(["DP jasa", price(result.developmentDP)]);
  if (asset.id !== "unknown") {
    costs.push(
      [
        asset.hosting === "unverified"
          ? "Total jika hosting sesuai"
          : "Total tahun pertama",
        price(result.total, result.kind === "from"),
      ],
      ["Tagihan awal", price(result.dueAtStart, result.kind === "from")],
    );
    if (result.annualRenewal)
      costs.push([
        "Perpanjangan per tahun",
        price(result.annualRenewal, result.kind === "from"),
      ]);
  }
  if (result.alternative) {
    const alt = result.alternative;
    const from = alt.kind === "from";
    costs.push(
      [
        asset.id === "unknown"
          ? "Simulasi tahun pertama"
          : "Total jika hosting diganti",
        price(alt.total, from),
      ],
      ["Tagihan awal dengan hosting baru", price(alt.dueAtStart, from)],
      [
        "Perpanjangan per tahun dengan hosting baru",
        price(alt.annualRenewal, from),
      ],
    );
    notes.push(
      "Simulasi memakai hosting " +
        website.hosting +
        (input.ownsDomain ? "." : " dan domain baru."),
    );
  }
  costs.push(["Pengerjaan", days(website.workingDays)]);
  if (result.infrastructure || result.alternative)
    notes.push(
      "Tagihan awal mencakup DP jasa dan biaya infrastruktur baru untuk satu tahun.",
    );
  notes.push("Perawatan rutin dan fitur tambahan belum termasuk.");
  return {
    name: website.name,
    reason,
    costs,
    notes,
    chat: buildWhatsAppLink({
      type: "widget",
      goal: purpose,
      input,
    }),
  };
}
