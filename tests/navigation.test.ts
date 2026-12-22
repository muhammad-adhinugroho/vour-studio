import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Footer, Header } from "../src/components/layout/shell";

const destinations = [
  ["Beranda", "/"],
  ["Layanan", "/#layanan"],
  ["Proyek", "/projects"],
  ["Student Pack", "/student-pack"],
  ["Artikel", "/artikel"],
  ["Tentang", "/tentang-kami"],
  ["Kontak", "/kontak"],
];

beforeEach(() => vi.stubEnv("NEXT_PUBLIC_WHATSAPP", ""));
afterEach(() => vi.unstubAllEnvs());

const header = () =>
  renderToStaticMarkup(createElement(Header, { email: null }));
const footer = (email: string | null = null) =>
  renderToStaticMarkup(createElement(Footer, { email }));

function links(html: string) {
  return [...html.matchAll(/<a [^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/g)].map(
    ([, href, label]) => [label.replace(/<[^>]*>/g, "").trim(), href],
  );
}

it("uses a text wordmark instead of the logo image", () => {
  for (const html of [header(), footer()]) {
    expect(html).toContain("vourdev");
    expect(html).toContain("digital studio");
    expect(html).not.toContain("<img");
  }
});

it("keeps one consultation action beside the menu", () => {
  const bar = header().replace(/<dialog.*<\/dialog>/s, "");
  expect(links(bar)).toContainEqual(["Konsultasi", "/kontak"]);
  expect(bar).toContain('aria-label="Buka menu"');
  // Before hydration the menu control leads to the footer navigation.
  expect(bar).toContain('href="#navigasi"');
});

it("lists the main destinations and legal pages in the drawer", () => {
  const drawer = header().match(/<dialog.*<\/dialog>/s)![0];
  expect(drawer).toContain('aria-label="Tutup menu"');
  for (const [label, href] of destinations)
    expect(links(drawer)).toContainEqual([label + ".", href]);
  expect(links(drawer)).toContainEqual([
    "Kebijakan Privasi",
    "/kebijakan-privasi",
  ]);
  expect(links(drawer)).toContainEqual([
    "Syarat &amp; Ketentuan",
    "/syarat-ketentuan",
  ]);
});

it("keeps every destination reachable from the footer", () => {
  const html = footer();
  for (const item of destinations) expect(links(html)).toContainEqual(item);
  expect(html).toContain('id="navigasi"');
  expect(html).toMatch(/aria-hidden="true"[^>]*>vourdev</);
});

it("shows an email address only when one is configured", () => {
  expect(footer()).not.toContain("mailto:");
  expect(footer("halo@studio.id")).toContain("mailto:halo@studio.id");
});
