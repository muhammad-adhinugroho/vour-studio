import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { needs, recommend } from "../src/lib/consultation";
vi.mock("server-only", () => ({}));

it.each([
  [
    "landing-page",
    "Landing Page",
    "500.000",
    "250.000",
    "Termasuk domain .my.id / .biz.id dan hosting selama 1 tahun pertama",
  ],
  [
    "personal-portfolio",
    "Website Portfolio",
    "1.200.000",
    "600.000",
    "Termasuk domain .com dan hosting selama 1 tahun pertama",
  ],
  [
    "company-profile",
    "Company Profile",
    "2.500.000",
    "1.250.000",
    "Termasuk domain .com dan hosting selama 1 tahun pertama",
  ],
  [
    "toko-online",
    "Toko Online",
    "5.500.000",
    "2.200.000",
    "Domain dan hosting kamu siapkan sendiri",
  ],
])(
  "recommends %s at its service price with the correct deposit",
  (need, name, service, dp, hostingDetail) => {
    const result = recommend(need);
    expect(result.name).toBe(name);
    expect(result.price).toContain(service);
    expect(result.detail).toContain(dp);
    expect(result.detail).toContain(hostingDetail);
    expect(result.chat.message).toContain(service);
    expect(result.chat.message).toContain(dp);
  },
);

it.each([
  ["custom-website", "Custom Website", "mulai Rp", "3.500.000"],
  ["web-app", "Web Application", "mulai Rp", "7.500.000"],
  ["mobile", "Android", "mulai Rp", "12.000.000"],
  ["student-basic", "Student Basic", "Rp", "300.000"],
])("recommends %s without infrastructure", (need, name, prefix, amount) => {
  const result = recommend(need);
  expect(result.name).toContain(name);
  expect(result.price!.startsWith(prefix)).toBe(true);
  expect(result.price).toContain(amount);
  expect(result.chat.message).toContain(amount);
  expect(result.chat.message).not.toMatch(/sudah punya domain/);
});

it("avoids invented prices when the visitor is unsure", () => {
  const result = recommend("unsure");
  expect(result.price).toBeNull();
  expect(result.detail + result.chat.message).not.toMatch(/Rp|hosting/);
});

it("offers every choice in one step and never asks for personal data", async () => {
  const { default: Home } = await import("../src/app/page");
  const html = renderToStaticMarkup(createElement(Home));
  expect(html).toContain('href="#konsultasi"');
  const section = html.split('id="konsultasi"')[1].split("</section>")[0];
  expect(section).toContain('id="kontak"');
  expect(section).toContain(
    "Website atau aplikasi seperti apa yang kamu butuhkan?",
  );
  for (const { id, name } of needs) {
    expect(section).toContain(name.replace("&", "&amp;"));
    expect(() => recommend(id)).not.toThrow();
  }
  expect(section.match(/type="radio"/g)).toHaveLength(needs.length);
  expect(section).toMatch(/Rekomendasi:.*Company Profile.*2\.500\.000/s);
  expect(section).not.toMatch(/type="(tel|email|text)"/);
});
