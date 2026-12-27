import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Faq } from "../src/components/home/faq";
import { RouteMap } from "../src/components/home/route-map";
import { Benefits } from "../src/components/home/studio";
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
  const workflow = renderToStaticMarkup(createElement(RouteMap));
  expect(workflow).toContain(
    "DP adalah tanda jadi dan konfirmasi pemesanan slot. Kami mulai mengerjakan proyek setelah DP terverifikasi, ruang lingkup disepakati, dan materi serta akses yang diperlukan lengkap. Konsultasi awal gratis.",
  );
});

it("condenses the service route into six ordered steps with every commercial duty", () => {
  const html = renderToStaticMarkup(createElement(RouteMap));
  expect(html).toMatch(/<h2[^>]*>Alur pengerjaan proyek<\/h2>/);
  expect(html.match(/<ol\b/g)).toHaveLength(1);
  const steps = html.split(/<li\b/).slice(1);
  expect(steps).toHaveLength(6);
  const duties = [
    /Konsultasi/,
    /tanda jadi.*slot/,
    /DP terverifikasi/,
    /termin kedua/i,
    /revisi minor/i,
    /pelunasan.*akses.*garansi.*perawatan/i,
  ];
  duties.forEach((duty, index) => expect(steps[index]).toMatch(duty));
  expect(steps[5]).toContain("lucide-rocket");
  expect(html).toContain("DP tidak otomatis hangus");
});

it("explains client-supplied hosting and service-only payments in the FAQ", () => {
  const faq = renderToStaticMarkup(createElement(Faq)).replace(/<[^>]*>/g, "");
  expect(faq).toContain("Domain dan hosting kamu siapkan sendiri.");
  expect(faq).toMatch(
    /Company Profile seharga Rp\s?2\.500\.000, kamu membayar DP jasa Rp\s?1\.250\.000 dan pelunasan Rp\s?1\.250\.000/,
  );
});
