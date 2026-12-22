import { createElement, type ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { DetailsDialog } from "../src/components/ui/dialog";
import { CustomCatalog } from "../src/components/home/custom-catalog";
import { WebsiteCatalog } from "../src/components/home/website-catalog";

it("opens and closes its dialog without waiting for hydration", () => {
  const html = renderToStaticMarkup(
    createElement(
      DetailsDialog,
      { name: "Landing Page" } as ComponentProps<typeof DetailsDialog>,
      "Isi",
    ),
  );
  const id = html.match(/<dialog id="([^"]+)"/)![1];
  expect(html).toContain(`command="show-modal" commandfor="${id}"`);
  expect(html).toContain(`command="close" commandfor="${id}"`);
  const heading = html.match(/<h2 id="([^"]+)"/)![1];
  expect(html).toContain(`<dialog id="${id}" aria-labelledby="${heading}"`);
});

it("never expands package details inside a price card", () => {
  for (const catalog of [CustomCatalog, WebsiteCatalog]) {
    const html = renderToStaticMarkup(createElement(catalog));
    for (const card of html.split("<article").slice(1))
      expect(card.split("</article>")[0]).not.toContain("<details");
  }
});
