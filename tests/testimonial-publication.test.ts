import { expect, it } from "vitest";
import { productionTestimonials } from "../src/data/testimonial-publication";

const example = { dummy: true };
const approved = { dummy: false };

it("keeps publication off pending owner approval", () => {
  expect(productionTestimonials([example, approved])).toEqual([]);
});

it("always excludes examples even after publication is enabled", () => {
  expect(productionTestimonials([example, approved], true)).toEqual([approved]);
});
