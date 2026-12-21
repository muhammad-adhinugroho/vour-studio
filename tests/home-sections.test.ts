import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Benefits, Workflow } from "../src/components/home/studio";
import { Technologies } from "../src/components/home/technologies";

it("omits empty and unverified technology lists", () => {
  const draft = { name: "Draft", logo: "/draft.svg", verified: false };
  for (const items of [[], [draft]]) {
    expect(renderToStaticMarkup(createElement(Technologies, { items }))).toBe(
      "",
    );
  }
  const html = renderToStaticMarkup(
    createElement(Technologies, {
      items: [
        draft,
        { name: "Approved", logo: "/approved.svg", verified: true },
      ],
    }),
  );
  expect(html).toContain("Teknologi yang kami gunakan");
  expect(html).not.toContain("Draft");
  expect(html.match(/alt="Approved"/g)).toHaveLength(1);
  expect(html).not.toContain("<button");
});

it("renders six benefits and the commercial terms without JavaScript", () => {
  const benefits = renderToStaticMarkup(createElement(Benefits));
  expect(benefits.match(/<li\b/g)).toHaveLength(6);
  expect(benefits).toContain("SEO dasar");
  const workflow = renderToStaticMarkup(createElement(Workflow));
  expect(workflow.match(/<li\b/g)).toHaveLength(7);
  expect(workflow).toContain(
    "DP adalah tanda jadi dan konfirmasi pemesanan slot. Kami mulai mengerjakan proyek setelah DP terverifikasi, ruang lingkup disepakati, dan materi serta akses yang diperlukan lengkap. Konsultasi awal gratis.",
  );
});
