import { afterEach, beforeEach, expect, it, vi } from "vitest";
import * as maintenance from "../src/config/maintenance";
import { buildWhatsAppLink, type WhatsAppContext } from "../src/lib/whatsapp";

const company = {
  serviceId: "company-profile",
} as const;
const special = "Kopi & Teh + 20% ☕\nPaket A+B";
beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP", "081358927461");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://studio.id");
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

function decoded(context: WhatsAppContext) {
  const { href, message } = buildWhatsAppLink(context);
  if (!href) throw new Error("Missing WhatsApp link");
  const url = new URL(href);
  expect(url.origin + url.pathname).toBe("https://wa.me/6281358927461");
  expect([...url.searchParams]).toEqual([["text", message]]);
  expect(message).not.toMatch(/undefined|null|[{}]|\n\s*\n|Rp\s*0\b/);
  return message.replaceAll("\u00a0", " ");
}

it.each([
  [{ type: "general" }, ["konsultasi tentang proyek saya"]],
  [
    { type: "widget", goal: special, input: { ...company, mode: "service" } },
    [special, "Company Profile", "Rp 2.500.000"],
  ],
  [
    { type: "website", serviceId: "company-profile" },
    ["Company Profile", "Rp 2.500.000"],
  ],
  [
    { type: "website", serviceId: "toko-online" },
    ["Toko Online", "Rp 5.500.000", "domain dan hosting sendiri"],
  ],
  [
    { type: "website", serviceId: "landing-page" },
    ["Landing Page", "Rp 500.000"],
  ],
  [
    { type: "custom", serviceId: "pwa-upgrade", goal: special },
    ["Upgrade PWA", "mulai Rp 2.000.000", special],
  ],
  [
    { type: "bundle", input: { ...company, careId: "business" } },
    ["Company Profile", "Business", "6 bulan", "Rp 1.800.000", "penawaran"],
  ],
  [
    {
      type: "maintenance",
      serviceId: "landing-page",
      careId: "custom",
      system: "Aplikasi",
    },
    ["Custom", "mulai Rp 1.000.000 per bulan", "Aplikasi"],
  ],
  [
    { type: "student", serviceId: "student-plus" },
    ["Student Plus", "Rp 500.000", "template yang tersedia"],
  ],
  [
    {
      type: "project",
      title: special,
      label: "Concept Project",
      publishedSlug: "kopi",
    },
    [special, "Concept Project", "https://studio.id/projects/kopi"],
  ],
  [
    { type: "article", title: special, publishedSlug: "teh", topic: "SEO" },
    [special, "https://studio.id/artikel/teh", "SEO"],
  ],
  [
    {
      type: "brief",
      service: "Web Application",
      summary: special,
      budget: "Rp5.000.000",
      target: "Juni",
      approved: true,
    },
    ["Web Application", special, "Rp5.000.000", "Juni"],
  ],
] satisfies [WhatsAppContext, string[]][])("U05 — $type", (context, parts) => {
  const text = decoded(context);
  for (const part of parts) expect(text).toContain(part);
});

it("omits unapproved savings and uses the pricing engine for an approved offer", () => {
  const context = {
    type: "bundle",
    input: { ...company, careId: "business" },
  } as const;
  expect(decoded(context)).not.toMatch(/diskon|hemat|%|4\.050\.000/i);
  vi.spyOn(maintenance, "promoRatesApproved", "get").mockReturnValue(true);
  const message = decoded(context);
  expect(message).toContain("diskon Rp 250.000");
  expect(message).toContain("Rp 4.050.000");
  expect(message).toContain("Rp 2.925.000");
});

it("previews the brief before approval and excludes personal data and private links", () => {
  const brief = {
    type: "brief",
    service: "Web Application",
    summary:
      "Dashboard\n\n0813-5892-7461\n+62 813 5892 7461\nme@studio.id\nhttps://private.id/a?token=abc",
    budget: "   ",
    target: "{target}",
    email: "other@studio.id",
    whatsapp: "081234567891",
  } as const;
  const preview = buildWhatsAppLink(brief);
  expect(preview.href).toBeNull();
  expect(preview.message).toContain("Dashboard");
  expect(decoded({ ...brief, approved: true })).not.toMatch(
    /@|7461|7891|private|token|anggaran|target/i,
  );
});

it.each(["", "  ", "+6281358927461", "abc", "6281234567890", "0000"])(
  "previews without a usable destination %s",
  (number) => {
    vi.stubEnv("NEXT_PUBLIC_WHATSAPP", number);
    expect(buildWhatsAppLink({ type: "general" })).toMatchObject({
      href: null,
      message: expect.stringContaining("Halo"),
    });
  },
);

it("preserves international digits", () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP", "447958263941");
  expect(buildWhatsAppLink({ type: "general" }).href).toMatch(
    /^https:\/\/wa.me\/447958263941\?text=/,
  );
});

it("omits private paths and empty fields", () => {
  expect(
    decoded({
      type: "article",
      title: "SEO",
      publishedSlug: "../draft?token=test",
      topic: " ",
    }),
  ).not.toMatch(/draft|token|https/);
  expect(decoded({ type: "custom", serviceId: "custom" })).not.toMatch(
    /Rp|mulai/,
  );
  expect(
    decoded({ type: "student", serviceId: "student-basic", template: special }),
  ).toContain(special);
});

it("omits client-supplied hosting wording for packages with included infrastructure", () => {
  for (const serviceId of [
    "landing-page",
    "personal-portfolio",
    "company-profile",
  ] as const) {
    expect(decoded({ type: "website", serviceId })).not.toContain(
      "domain dan hosting sendiri",
    );
    expect(
      decoded({
        type: "widget",
        goal: "promosi produk",
        input: { mode: "service", serviceId },
      }),
    ).not.toContain("domain dan hosting sendiri");
  }
});

it("keeps the monthly minimum for Care in a widget", () => {
  const message = decoded({
    type: "widget",
    input: {
      serviceId: "toko-online",
      mode: "care",
      careId: "custom",
      months: 6,
    },
  });
  expect(message).toContain("Care Custom");
  expect(message).toContain("mulai Rp 1.000.000 per bulan");
  expect(message).not.toContain("6.000.000");
});

it("shares only the public article URL without a predefined recipient", () => {
  const context = {
    type: "share-article",
    title: "Kopi & teh",
    publishedSlug: "kopi",
  } as const;
  const url = new URL(buildWhatsAppLink(context).href!);
  expect(url.origin + url.pathname).toBe("https://wa.me/");
  expect(url.searchParams.get("text")).toBe(
    "Kopi & teh https://studio.id/artikel/kopi",
  );
  expect(
    buildWhatsAppLink({ ...context, publishedSlug: "../draft" }).href,
  ).toBeNull();
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "http://localhost:3000");
  expect(buildWhatsAppLink(context).href).toBeNull();
});

it("carries only the public project reference through an edited brief", () => {
  const message = decoded({
    type: "brief",
    service: "Web Application",
    project: {
      title: "Stockly",
      label: "Concept Project",
      publishedSlug: "stockly",
    },
    summary: special + "\nhttps://private.id/notes",
    approved: true,
  });
  expect(message).toContain(
    "Stockly (Concept Project) di https://studio.id/projects/stockly",
  );
  expect(message).toContain(special);
  expect(message).not.toContain("private");
});

it("quotes only development and the initial payment in the widget", () => {
  const message = decoded({
    type: "widget",
    input: { mode: "service", serviceId: "toko-online" },
  });
  expect(message).toContain("estimasi Rp 5.500.000");
  expect(message).toContain("Tagihan awal Rp 2.200.000");
  expect(message).toContain("Saya menyiapkan domain dan hosting sendiri.");
  expect(message).not.toMatch(/perpanjangan|infrastruktur|6\.350\.000/i);
});

it("excludes pasted private paths and phone numbers with separators", () => {
  const message = decoded({
    type: "brief",
    summary:
      "Inventaris\nCatatan: /privat?token=abc\nDokumen: ../privat?token=abc\nDokumen: //server/privat\nKontak 0813/5892/7461\nBerkas (/privat?token=abc)\n[/privat?token=abc]\n0812‑3456‑7890",
    approved: true,
  });
  expect(message).toContain("Inventaris");
  expect(message).not.toMatch(/privat|token|7461|7890/);
});

it("preserves a target date alongside a filtered phone number", () => {
  const message = decoded({
    type: "brief",
    summary: "Inventaris 22/12/2026\n0813/5892/7461",
    target: "25/12/2027",
    approved: true,
  });
  expect(message).toContain("Inventaris 22/12/2026");
  expect(message).toContain("Target saya 25/12/2027.");
  expect(message).not.toContain("7461");
});

function brief(summary: string) {
  return decoded({ type: "brief", summary, approved: true });
}

it.each([
  "Company profile pakai Next.js dan CMS",
  "Pakai Next.js/Laravel",
  "Jual baju.saya butuh cepat",
  "Lihat contoh di tokopedia.com lalu buat serupa",
  "Bisa buat seperti tokopedia.com?",
])("keeps public names that resemble a domain in %s", (text) => {
  expect(brief(text)).toContain(text);
});

it.each([
  "5.000.000 - 10.000.000",
  "Rp 5.000.000 - 10.000.000",
  "5.000.000 sampai 10.000.000",
  "7500000-10000000",
  "12.500.000",
])("keeps the budget %s", (budget) => {
  expect(decoded({ type: "brief", budget, approved: true })).toContain(
    `Anggaran saya ${budget}.`,
  );
});

it.each([
  "Dokumen private.id/a",
  "Dokumen docs.private.id?token=a",
  "Dokumen private.id:8080/a",
  "Dokumen private.js.org/a",
  "Hubungi 0812.345.000",
  "Hubungi +62.812.345.000",
  "Hubungi +62 812.345.000",
  "Hubungi 0812 345.000.000",
  "Hubungi 812.345.678",
  "Hubungi 081234000000",
  "Anggaran 5.000.000 hubungi 081358927461",
])("still drops the contact or private link in %s", (text) => {
  expect(brief("Inventaris\n" + text)).toBe(
    "Halo vourdev! Inventaris. Bisa dibantu?",
  );
});

it("gives a list of brief answers its own lines", () => {
  expect(
    decoded({
      type: "brief",
      service: "Website",
      summary:
        "Nama usaha: Rina\nUsulan Zoom: Selasa, 5 Januari 2027, 10.00 WIB",
      approved: true,
    }),
  ).toContain(
    "Saya ingin membahas Website.\nNama usaha: Rina\nUsulan Zoom: Selasa, 5 Januari 2027, 10.00 WIB\nBisa dibantu?",
  );
});
