import { expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { Navigation } from "../src/components/layout/navigation";

it("renders all five destinations but links only to available content", () => {
  const html = renderToStaticMarkup(createElement(Navigation));
  for (const label of ["Beranda", "Artikel", "Kontak", "Mulai proyek"]) {
    expect(html).toContain(label);
  }
  expect(html).toMatch(/<a [^>]*href="\/tentang-kami"[^>]*>Tentang Kami<\/a>/);
  expect(html).toMatch(/<a [^>]*href="\/projects"[^>]*>Projects<\/a>/);
  expect(
    [...html.matchAll(/href="([^"]*)"/g)].map((match) => match[1]),
  ).toEqual([
    "/",
    "/tentang-kami",
    "/projects",
    "/artikel",
    "/#kontak",
    "/#kontak",
  ]);
});

it("keeps the footer usable without a duplicate project action", () => {
  const html = renderToStaticMarkup(
    createElement(Navigation, { placement: "footer" }),
  );
  expect(html).toContain('href="/"');
  expect(html).toContain('href="/#kontak"');
  expect(html).not.toContain("Mulai proyek");
});
