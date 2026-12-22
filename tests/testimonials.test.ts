import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Testimonials } from "../src/components/home/testimonials";
import {
  publishedTestimonials,
  testimonials,
  type Testimonial,
} from "../src/data/testimonials";

const real: Testimonial = {
  id: "asli",
  quote: "Kutipan berizin.",
  name: "Nama Klien",
  role: "Pemilik usaha",
  dummy: false,
};
const render = (items: Testimonial[]) =>
  renderToStaticMarkup(createElement(Testimonials, { items }));

it("never publishes placeholder quotes in production", () => {
  expect(testimonials.some((item) => item.dummy)).toBe(true);
  expect(publishedTestimonials(true).some((item) => item.dummy)).toBe(false);
  expect(publishedTestimonials(true, [...testimonials, real])).toEqual([]);
});

it("shows three or four placeholders in preview and labels them as examples", () => {
  const items = publishedTestimonials(false);
  expect(items.length).toBeGreaterThanOrEqual(3);
  expect(items.length).toBeLessThanOrEqual(4);
  for (const item of items) expect(item.name + item.role).toMatch(/contoh/i);
  const html = render(items);
  expect(html.match(/<blockquote/g)).toHaveLength(items.length);
  expect(html).toContain("Testimoni sebelumnya");
  expect(html).toContain("Testimoni berikutnya");
});

it("omits the section without quotes and the controls for a single quote", () => {
  expect(render([])).toBe("");
  expect(render([real])).not.toContain("<button");
});
