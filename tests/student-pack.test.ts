import { StudentTemplates } from "../src/app/student-pack/templates";
import { selectStudentTemplates } from "../src/lib/student-templates";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import StudentPack from "../src/app/student-pack/page";

vi.mock("server-only", () => ({}));
afterEach(() => {
  vi.unstubAllEnvs();
});

it("offers both levels and a template inquiry without JavaScript", () => {
  const html = renderToStaticMarkup(createElement(StudentPack)).replaceAll(
    /\s/g,
    " ",
  );
  const messages = Array.from(
    html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g),
    ([, href]) => new URL(href).searchParams.get("text"),
  )
    .join("\n")
    .replaceAll(/\u00a0/g, " ");
  expect(html).toContain("Student Basic");
  expect(html).toContain("Rp 300.000");
  expect(html).toContain("100% di muka");
  expect(messages).toContain("Student Plus seharga Rp 500.000");
  expect(messages).toContain("Apa saja pilihan template yang tersedia?");
  expect(html).not.toContain("Kembali ke katalog");
  expect(html).toContain("Semua cakupan Student Basic");
  expect(html).toContain("Ilustrasi formulir tambah buku");
  expect(html).not.toContain("Tampilan template bisa berbeda");
});

it("only previews published templates for compatible packages", () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP", "081358927461");
  const source = (slug: string, published: boolean, year: number) => ({
    path: slug + ".mdx",
    source: `---
title: "${slug} & + 📚"
summary: Latihan
cover: /images/projects/estate.webp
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
  const html = renderToStaticMarkup(
    createElement(StudentTemplates, { templates: result }),
  );
  const messages = Array.from(
    html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g),
    ([, href]) =>
      new URL(href).searchParams.get("text")?.replaceAll(/\s/g, " "),
  );
  expect(messages).toEqual([
    "Halo vourdev! Saya tertarik Student Plus seharga Rp 500.000. Saya ingin membahas template available & + 📚 dan pendampingannya.",
  ]);
});
