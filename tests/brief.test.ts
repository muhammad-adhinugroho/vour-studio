import { expect, it } from "vitest";
import {
  briefSchema,
  briefSections,
  briefText,
  chatSummary,
  emptyBrief,
  initialBrief,
  lastStep,
  options,
  steps,
  wibDate,
} from "../src/lib/brief";

const day = 86_400_000;

const valid = {
  ...emptyBrief,
  service: "website",
  description: "  Jadwal reservasi  ",
  brand: "Rina Barber",
  industry: "Barbershop",
  goal: options.goal[0],
  name: "Rina",
  whatsapp: "0812 3456 7890",
  meetingDate: wibDate(Date.now() + 2 * day),
  meetingTime: "10.00",
  consent: true,
};
it("trims the brief and normalizes Indonesian and international numbers", () => {
  expect(briefSchema.parse(valid)).toMatchObject({
    description: "Jadwal reservasi",
    whatsapp: "6281234567890",
  });
  expect(
    briefSchema.parse({
      ...valid,
      whatsapp: "+44 7700 900123",
      email: "rina@example.org",
    }).whatsapp,
  ).toBe("447700900123");
});
it.each([
  { service: "" },
  { brand: "  " },
  { industry: "" },
  { goal: "" },
  { goal: "Tujuan lain" },
  { whatsapp: "0123" },
  { name: "" },
  { consent: false },
  { email: "invalid" },
  { folder: "file:///private" },
  { pages: ["Halaman lain"] },
  { mood: options.mood.slice(0, 4) },
  { extras: ["Care Gratis"] },
  { careMonths: "5 bulan" },
  { deadline: "2020-01-01" },
  { meetingDate: "" },
  { meetingDate: wibDate() },
  { meetingDate: "2099-02-31" },
  { meetingTime: "03.00" },
  { notes: "a".repeat(2001) },
])("rejects invalid or missing brief fields %#", (patch) => {
  expect(briefSchema.safeParse({ ...valid, ...patch }).success).toBe(false);
});
it("keeps edits after refresh and updates context from a new catalog entry", () => {
  const catalog = {
    services: [
      { id: "website", name: "Website", packages: [] },
      {
        id: "custom",
        name: "Custom",
        packages: [{ id: "web-app", name: "Web Application" }],
      },
    ],
    projects: [
      {
        slug: "stockly",
        title: "Stockly",
        label: "Concept Project",
        service: "web-app",
      },
    ],
  };
  const query = new URLSearchParams("project=stockly");
  const draft = initialBrief(catalog, query, null);
  expect(draft.values).toMatchObject({
    service: "custom",
    packageId: "web-app",
    projectSlug: "stockly",
  });
  const stored = JSON.stringify({ ...draft, step: 2, values: valid });
  expect(initialBrief(catalog, query, stored)).toMatchObject({
    step: 2,
    values: valid,
  });
  expect(
    initialBrief(catalog, new URLSearchParams("service=web-app"), stored),
  ).toMatchObject({
    step: 0,
    values: {
      service: "custom",
      packageId: "web-app",
      description: valid.description,
    },
  });
});

it("covers every answer with one step", () => {
  const fields = steps.flatMap((step) => step.fields);
  expect(new Set(fields).size).toBe(fields.length);
  expect([...fields, "projectSlug"].sort()).toEqual(
    Object.keys(emptyBrief).sort(),
  );
});

it("returns to the schedule when a stored review is no longer valid", () => {
  const catalog = { services: [], projects: [] };
  const restore = (values: object) =>
    initialBrief(
      catalog,
      new URLSearchParams(),
      JSON.stringify({ values, step: lastStep }),
    ).step;
  expect(restore(valid)).toBe(lastStep);
  expect(restore({ ...valid, meetingDate: "2020-01-01" })).toBe(lastStep - 1);
  expect(restore({ ...valid, pages: "" })).toBe(0);
});

it("lists only filled answers and keeps contact details out of the chat", () => {
  const sections = briefSections(
    {
      ...valid,
      meetingDate: "2027-01-05",
      email: "rina@example.org",
      folder: "https://drive.example.org/private",
      pages: ["Beranda", "FAQ"],
      notes: "Baris satu\nWhatsApp: palsu",
    },
    { service: "Website · Landing Page", price: "Rp 500.000" },
  );
  const text = briefText(sections);
  expect(text).toContain("Usulan Zoom: Selasa, 5 Januari 2027, 10.00 WIB");
  expect(text).toContain("Halaman: Beranda, FAQ");
  expect(text).toContain("https://drive.example.org/private");
  expect(text).toContain("Baris satu\n  WhatsApp: palsu");
  expect(text).not.toContain("Nama domain");
  expect(text).toContain("Rp 500.000 (domain dan hosting disediakan klien)");
  const chat = chatSummary(sections);
  expect(chat).toContain("Nama usaha: Rina Barber");
  expect(chat).not.toMatch(/0812|rina@|private/);
});

it("lists the Care duration only next to a chosen Care tier", () => {
  const brief = { ...valid, careMonths: "6 bulan" };
  const chosen = { ...brief, extras: ["Care Business"] };
  expect(briefSchema.safeParse(chosen).success).toBe(true);
  expect(chatSummary(briefSections(chosen, {}))).toContain(
    "Layanan lanjutan: Care Business\nDurasi Care: 6 bulan",
  );
  expect(briefText(briefSections(brief, {}))).not.toContain("Durasi Care");
});
