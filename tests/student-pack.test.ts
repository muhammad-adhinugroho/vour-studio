import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import StudentPack from "../src/app/student-pack/page";

vi.mock("server-only", () => ({}));
afterEach(() => {
  vi.unstubAllEnvs();
});

it("offers both levels and a template inquiry without JavaScript", () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP", "");
  const html = renderToStaticMarkup(createElement(StudentPack)).replaceAll(
    /\s/g,
    " ",
  );
  expect(html).toContain("Student Basic");
  expect(html).toContain("Rp 300.000");
  expect(html).toContain("100% di muka");
  expect(html).toContain("Student Plus seharga Rp 500.000");
  expect(html).toContain("Apa saja pilihan template yang tersedia?");
  expect(html).toContain('href="/#harga"');
});

it("only previews published templates for compatible packages", async () => {
  const { selectStudentTemplates } =
    await import("../src/lib/student-templates");
  const source = (slug: string, published: boolean, year: number) => ({
    path: slug + ".mdx",
    source: `---
title: ${slug}
summary: Latihan
cover: /images/arunika-living.webp
coverAlt: Contoh
published: ${published}
publishedAt: ${year}-01-01T00:00:00Z
featured: false
preview: https://example.org/demo
packageIds: [student-plus]
learningGoals: [Mengelola data]
stack: [Laravel]
---
`,
  });
  const result = selectStudentTemplates(
    [
      source("draft", false, 2025),
      source("future", true, 2030),
      source("available", true, 2025),
    ],
    Date.parse("2026-01-01"),
  );
  expect(result.map((item) => item.slug)).toEqual(["available"]);
  expect(result[0].packageIds).toEqual(["student-plus"]);
});
