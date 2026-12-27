import { z } from "zod";
import { bundleDiscountPercent, carePlans } from "@/config/maintenance";
import { websitePackages, type WebsitePackage } from "@/config/pricing";
import type { Order } from "./order";

type Option = { id: string; name: string; price?: string };
export type Catalog = {
  services: (Option & { packages: Option[] })[];
  projects: { slug: string; title: string; label: string; service: string }[];
};

const list: string[] = [];
export const emptyBrief = {
  brand: "",
  industry: "",
  area: "",
  links: "",
  description: "",
  products: "",
  audience: "",
  edge: "",
  name: "",
  whatsapp: "",
  email: "",
  goal: "",
  action: "",
  service: "",
  packageId: "",
  projectSlug: "",
  pages: list,
  features: ["Tombol WhatsApp"],
  assets: list,
  copywriting: "",
  folder: "",
  reference: "",
  mood: list,
  avoid: "",
  infrastructure: "",
  domain: "",
  deadline: "",
  extras: list,
  careMonths: "",
  meetingDate: "",
  meetingTime: "",
  notes: "",
  consent: false,
};
export type Brief = typeof emptyBrief;
type Key = keyof Brief;

export const options = {
  goal: [
    "Calon pelanggan langsung chat WhatsApp",
    "Terlihat profesional & dipercaya",
    "Menampilkan katalog produk",
    "Halaman tujuan iklan",
    "Pendaftaran (kelas, acara, reservasi)",
    "Portofolio / personal branding",
    "Mengelola operasional usaha",
    "Belajar atau tugas kuliah",
    "Lainnya",
  ],
  pages: [
    "Beranda",
    "Tentang kami",
    "Layanan / produk",
    "Galeri / portofolio",
    "Harga / paket",
    "Testimoni",
    "FAQ",
    "Artikel / blog",
    "Kontak & lokasi",
  ],
  features: [
    "Tombol WhatsApp",
    "Form kontak / pendaftaran",
    "Peta Google Maps",
    "Katalog produk",
    "Pesan dari katalog via WhatsApp",
    "Dashboard admin",
    "Dua bahasa (ID & EN)",
  ],
  assets: [
    "Logo",
    "Foto usaha / produk",
    "Teks profil",
    "Daftar produk & harga",
    "Testimoni pelanggan asli",
  ],
  copywriting: [
    "Saya siapkan sendiri",
    "Saya kirim poin-poin, vourdev merapikan",
    "vourdev menulis dari wawancara",
  ],
  mood: [
    "Elegan & mewah",
    "Ramah & hangat",
    "Modern & bersih",
    "Ceria & berwarna",
    "Profesional & serius",
    "Natural & tradisional",
  ],
  infrastructure: [
    "Belum tahu",
    "Belum punya keduanya",
    "Sudah punya domain",
    "Sudah punya hosting",
    "Sudah punya keduanya",
  ],
  extras: carePlans.map(({ name }) => "Care " + name),
  careMonths: Object.keys(bundleDiscountPercent).map(
    (months) => months + " bulan",
  ),
  meetingTime: ["09.00", "10.00", "13.00", "15.00", "16.00", "19.00", "20.00"],
};
export const moodLimit = 3;

export const steps: { title: string; fields: Key[] }[] = [
  {
    title: "Bisnis",
    fields: [
      "brand",
      "industry",
      "area",
      "links",
      "description",
      "products",
      "audience",
      "edge",
      "name",
      "whatsapp",
      "email",
    ],
  },
  {
    title: "Tujuan & paket",
    fields: ["goal", "action", "service", "packageId", "pages", "features"],
  },
  {
    title: "Konten & desain",
    fields: ["assets", "copywriting", "folder", "reference", "mood", "avoid"],
  },
  {
    title: "Domain & jadwal",
    fields: [
      "infrastructure",
      "domain",
      "deadline",
      "extras",
      "careMonths",
      "meetingDate",
      "meetingTime",
      "notes",
      "consent",
    ],
  },
  { title: "Cek & kirim", fields: [] },
];
export const lastStep = steps.length - 1;

/** The calendar date in WIB, so a visitor abroad gets the same limits as the server. */
export function wibDate(now = Date.now()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(
    now,
  );
}
function longDate(value?: string) {
  return value && z.iso.date().safeParse(value).success
    ? new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(value))
    : "";
}

const short = z.string().trim().max(150, "Gunakan maksimal 150 karakter.");
const long = z.string().trim().max(2000, "Gunakan maksimal 2.000 karakter.");
const link = long.refine(
  (value) => !value || (/^https?:\/\//i.test(value) && URL.canParse(value)),
  "Gunakan tautan lengkap dengan http:// atau https://.",
);
const day = short.refine(
  (value) =>
    !value || (z.iso.date().safeParse(value).success && value > wibDate()),
  "Pilih tanggal mulai besok.",
);
function one(from: string[], message: string, optional = false) {
  return short.refine(
    (value) => (optional && !value) || from.includes(value),
    message,
  );
}
function many(from: string[], max = from.length) {
  return z
    .array(z.string())
    .max(max, `Pilih maksimal ${max}.`)
    .refine(
      (values) => values.every((value) => from.includes(value)),
      "Pilih dari daftar yang tersedia.",
    );
}
export const briefSchema = z.object({
  brand: short.min(1, "Isi nama usaha atau brand."),
  industry: short.min(1, "Isi bidang usaha."),
  area: short,
  links: long,
  description: long,
  products: long,
  audience: long,
  edge: long,
  name: short.min(1, "Isi nama penanggung jawab."),
  whatsapp: short
    .transform((value) =>
      value
        .replace(/[ ()-]/g, "")
        .replace(/^08/, "628")
        .replace(/^\+/, ""),
    )
    .pipe(
      z
        .string()
        .regex(
          /^[1-9]\d{7,14}$/,
          "Periksa nomor WhatsApp. Gunakan awalan 08 untuk Indonesia atau kode negara untuk nomor lain.",
        ),
    ),
  email: short.refine(
    (value) => !value || z.email().safeParse(value).success,
    "Periksa alamat emailmu.",
  ),
  goal: one(options.goal, "Pilih satu tujuan utama."),
  action: short,
  service: short.min(1, "Pilih layanan atau pilih “Belum yakin”."),
  packageId: short,
  projectSlug: short,
  pages: many(options.pages),
  features: many(options.features),
  assets: many(options.assets),
  copywriting: one(options.copywriting, "Pilih ulang teks website.", true),
  folder: link,
  reference: long,
  mood: many(options.mood, moodLimit),
  avoid: short,
  infrastructure: one(
    options.infrastructure,
    "Pilih status domain dan hosting.",
    true,
  ),
  domain: short,
  deadline: day,
  extras: many(options.extras),
  careMonths: one(options.careMonths, "Pilih ulang durasi Care.", true),
  meetingDate: day.min(1, "Pilih tanggal konsultasi."),
  meetingTime: one(options.meetingTime, "Pilih jam konsultasi."),
  notes: long,
  consent: z
    .boolean()
    .refine(Boolean, "Centang persetujuan untuk melanjutkan."),
});

type Row = { key: Key; label: string; value: string };
// Contact details and links stay out of the chat message.
const personal: Key[] = ["whatsapp", "email", "links", "folder", "reference"];

/** The filled answers per step, for the review, the email and the chat message. */
export function briefSections(
  b: Brief,
  chosen: { service?: string; price?: string; project?: string },
) {
  const rows: [Key, string, string | string[] | undefined][][] = [
    [
      ["brand", "Nama usaha", b.brand],
      ["industry", "Bidang", b.industry],
      ["area", "Kota & area layanan", b.area],
      ["links", "Instagram, Maps, atau marketplace", b.links],
      ["description", "Tentang usaha", b.description],
      ["products", "Produk / layanan utama", b.products],
      ["audience", "Pelanggan utama", b.audience],
      ["edge", "Pembeda", b.edge],
      ["name", "Penanggung jawab", b.name],
      ["whatsapp", "WhatsApp", b.whatsapp],
      ["email", "Email", b.email],
    ],
    [
      ["goal", "Tujuan utama", b.goal],
      ["action", "Tindakan pengunjung", b.action],
      ["service", "Layanan", chosen.service],
      [
        "packageId",
        "Estimasi",
        (() => {
          if (!chosen.price) return chosen.price;
          const pkg: WebsitePackage | undefined = websitePackages.find(
            (item) => item.id === b.packageId,
          );
          if (pkg?.includesInitialInfrastructure) {
            return `${chosen.price} (termasuk domain dan hosting 1 tahun)`;
          }
          if (b.service === "website" || b.service === "custom") {
            return `${chosen.price} (domain dan hosting disediakan klien)`;
          }
          return chosen.price;
        })(),
      ],
      ["projectSlug", "Referensi proyek", chosen.project],
      ["pages", "Halaman", b.pages],
      ["features", "Fitur", b.features],
    ],
    [
      ["assets", "Aset tersedia", b.assets],
      ["copywriting", "Teks website", b.copywriting],
      ["folder", "Folder aset", b.folder],
      ["reference", "Website referensi", b.reference],
      ["mood", "Kesan", b.mood],
      ["avoid", "Yang dihindari", b.avoid],
    ],
    [
      ["infrastructure", "Domain dan hosting", b.infrastructure],
      ["domain", "Nama domain", b.domain],
      ["deadline", "Target online", longDate(b.deadline)],
      ["extras", "Layanan lanjutan", b.extras],
      ["careMonths", "Durasi Care", b.extras.length ? b.careMonths : ""],
      [
        "meetingDate",
        "Usulan Zoom",
        b.meetingDate && `${longDate(b.meetingDate)}, ${b.meetingTime} WIB`,
      ],
      ["notes", "Catatan", b.notes],
    ],
  ];
  return rows.map((group, step) => ({
    step,
    title: steps[step].title,
    rows: group.flatMap(([key, label, value]): Row[] => {
      const text = (Array.isArray(value) ? value.join(", ") : value)?.trim();
      return text ? [{ key, label, value: text }] : [];
    }),
  }));
}
type Sections = ReturnType<typeof briefSections>;

export function briefText(sections: Sections) {
  return sections
    .filter(({ rows }) => rows.length)
    .map(({ title, rows }) =>
      [
        title,
        ...rows.map(
          ({ label, value }) =>
            `${label}: ${value.replace(/\r\n?|\n/g, "\n  ")}`,
        ),
      ].join("\n"),
    )
    .join("\n\n");
}

/** Long answers are cut because the message travels inside a link. */
export function chatSummary(sections: Sections) {
  return sections
    .flatMap(({ rows }) => rows)
    .filter(({ key }) => !personal.includes(key) && key !== "service")
    .map(
      ({ label, value }) =>
        `${label}: ${value.length > 300 ? value.slice(0, 299).trimEnd() + "…" : value}`,
    )
    .join("\n");
}

function sameShape(values: Record<string, unknown>) {
  return Object.entries(emptyBrief).every(([key, value]) =>
    Array.isArray(value)
      ? Array.isArray(values[key])
      : typeof values[key] === typeof value,
  );
}

export function initialBrief(
  catalog: Catalog,
  query: URLSearchParams,
  stored: string | null,
  order: Order | null = null,
) {
  const project = catalog.projects.find((p) => p.slug === query.get("project"));
  const id = query.get("service") || project?.service;
  const service = catalog.services.find(
    (s) => s.id === id || s.packages.some((p) => p.id === id),
  );
  const context = [
    service?.id,
    id && service ? id : "",
    project?.slug,
    ...(order?.care ? [order.careId, order.months] : []),
  ].join("/");
  const source = project ? "project" : service ? "catalog" : "contact";
  let values = { ...emptyBrief };
  let step = 0;
  if (stored) {
    try {
      const draft = JSON.parse(stored);
      if (sameShape(draft.values)) {
        values = draft.values;
        if ((!service && !project) || draft.context === context) {
          step = steps[draft.step] ? draft.step : 0;
          // A proposed date can pass while the draft waits in the tab.
          if (step === lastStep && !briefSchema.safeParse(values).success)
            step = lastStep - 1;
          return {
            values,
            step,
            context: draft.context ?? context,
            source:
              draft.source === "project" || draft.source === "catalog"
                ? (draft.source as "project" | "catalog")
                : source,
            submissionId:
              typeof draft.submissionId === "string"
                ? draft.submissionId
                : undefined,
            version: draft.version as number | undefined,
          };
        }
      }
    } catch {
      /* Ignore damaged session data. */
    }
  }
  values.consent = false;
  values.service = service?.id ?? "";
  values.packageId = service?.packages.find((p) => p.id === id)?.id ?? "";
  values.projectSlug = project?.slug ?? "";
  if (order) {
    const plan = order.care && carePlans.find(({ id }) => id === order.careId);
    values.extras = plan ? ["Care " + plan.name] : [];
    values.careMonths = plan ? order.months + " bulan" : "";
  }
  return {
    values,
    step,
    context,
    source,
    submissionId: undefined,
    version: undefined,
  };
}
