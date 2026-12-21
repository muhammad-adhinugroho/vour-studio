import { expect, it, vi } from "vitest";
import { changeGoal, recommend } from "../src/lib/consultation";
vi.mock("server-only", () => ({}));

it("keeps relevant infrastructure but changes the recommendation and chat when checkout is needed", () => {
  const first = { goal: "katalog-produk", answer: "none" };
  const catalog = recommend(first);
  expect(catalog.name).toBe("Katalog Produk");
  expect(catalog.chat.message).toContain("Katalog Produk");
  expect(catalog.costs).toContainEqual(["Total tahun pertama", "Rp 2.350.000"]);
  expect(catalog.costs).toContainEqual([
    "Domain dan hosting static",
    "Rp 350.000",
  ]);
  const store = recommend(changeGoal(first, "toko-online"));
  expect(store.name).toBe("Toko Online");
  expect(store.costs).toContainEqual([
    "Total tahun pertama",
    "Mulai Rp 6.350.000",
  ]);
  expect(store.costs).toContainEqual([
    "Domain dan hosting dynamic",
    "Mulai Rp 850.000",
  ]);
  expect(store.chat.message).toContain("Toko Online");
  expect(store.chat.message).not.toContain("Katalog Produk");
});

it.each([
  ["landing-page", "Landing Page", 850000],
  ["personal-portfolio", "Personal Portfolio", 1100000],
  ["company-profile", "Company Profile", 1850000],
  ["booking-reservasi", "Booking & Reservasi", 3850000],
] as const)("prices %s with first-year infrastructure", (goal, name, total) => {
  const result = recommend({ goal, answer: "none" });
  expect(result.name).toBe(name);
  expect(
    result.costs.find(([label]) => label === "Total tahun pertama")?.[1],
  ).toContain(total.toLocaleString("id-ID"));
});

it.each([
  ["unknown", "1.500.000", "1.850.000"],
  ["hosting", "1.700.000", "1.850.000"],
  ["both", "1.500.000", "1.650.000"],
] as const)(
  "keeps both %s scenarios in the result and chat",
  (answer, base, alternative) => {
    const result = recommend({ goal: "company-profile", answer });
    for (const amount of [base, alternative]) {
      expect(result.costs.flat().join(" ")).toContain(amount);
      expect(result.chat.message).toContain(amount);
    }
    expect(result.notes.join(" ")).toMatch(/belum mencakup|diperiksa/);
  },
);

it("excludes an existing domain from renewal", () => {
  const result = recommend({ goal: "company-profile", answer: "domain" });
  expect(result.costs).toContainEqual(["Perpanjangan per tahun", "Rp 150.000"]);
  expect(result.chat.message).toContain("sudah punya domain");
});

it.each([
  ["custom", "custom-website", "Custom Website", "3.500.000"],
  ["custom", "web-app", "Web Application", "7.500.000"],
  ["custom", "pwa", "PWA", "9.500.000"],
  ["custom", "mobile", "Android", "12.000.000"],
  ["student", "student-basic", "Student Basic", "300.000"],
  ["student", "student-plus", "Student Plus", "500.000"],
  ["maintenance", "landing-page", "Care Basic", "150.000"],
  ["maintenance", "company-profile", "Care Business", "300.000"],
  ["maintenance", "toko-online", "Care Pro", "500.000"],
  ["maintenance", "app", "Care Custom", "1.000.000"],
])("replaces infrastructure with %s / %s", (goal, answer, name, amount) => {
  const selection = changeGoal(
    { goal: "company-profile", answer: "domain" },
    goal,
  );
  expect(selection.answer).toBe("");
  const result = recommend({ ...selection, answer });
  expect(result.name).toContain(name);
  expect(result.costs.flat().join(" ")).toContain(amount);
  expect(result.chat.message).toContain(name);
  expect(result.chat.message).toContain(amount);
  expect(result.chat.message).not.toMatch(
    /sudah punya domain|Company Profile dengan estimasi/,
  );
  if (goal === "custom") {
    expect(result.costs[0][1]).toContain("Mulai");
    expect(result.notes.join(" ")).toContain("DP akhir menunggu penawaran");
  }
});

it.each(["general", "sales", "operations"])(
  "avoids invented prices for %s",
  (answer) => {
    const result = recommend({ goal: "unsure", answer });
    expect(result.costs).toEqual([]);
    expect(result.chat.message).not.toMatch(/Rp|hosting/);
  },
);

it("serves the two-step entry and a contact fallback without asking for personal data", async () => {
  const { createElement } = await import("react");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const { default: Home } = await import("../src/app/page");
  const html = renderToStaticMarkup(createElement(Home));
  expect(html).toContain('href="#konsultasi"');
  const section = html.split('id="konsultasi"')[1].split("</section>")[0];
  expect(section).toContain('id="kontak"');
  expect(section).toContain(
    "Website atau aplikasi seperti apa yang kamu butuhkan?",
  );
  expect(section).toContain("<legend");
  expect(section.match(/type="radio"/g)).toHaveLength(10);
  expect(section).not.toMatch(/type="(tel|email|text)"/);
});

it("separates excluded features and third-party fees from the recommendation", () => {
  expect(recommend({ goal: "custom", answer: "pwa" }).excluded).toContain(
    "Penulisan data saat offline, sinkronisasi dan penanganan konflik",
  );
  expect(recommend({ goal: "toko-online", answer: "none" }).excluded).toContain(
    "Persetujuan akun merchant, biaya transaksi dan layanan pihak ketiga",
  );
});
it("shows the later instalments once when the visitor's hosting needs verification", () => {
  const { costs } = recommend({ goal: "toko-online", answer: "hosting" });
  expect(
    costs.filter(
      ([label]) => label === "Termin kedua" || label === "Pelunasan",
    ),
  ).toEqual([
    ["Termin kedua", "Rp 1.650.000"],
    ["Pelunasan", "Rp 1.650.000"],
  ]);
});
