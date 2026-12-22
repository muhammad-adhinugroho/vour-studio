import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Services } from "../src/components/home/services";

it("describes six services that cannot be clicked but open by keyboard focus", () => {
  const html = renderToStaticMarkup(createElement(Services));
  expect(html.match(/<li/g)).toHaveLength(6);
  expect(html.match(/<h3[^>]*>[^<]+<\/h3><p[^>]*>[^<]+<\/p>/g)).toHaveLength(6);
  const list = html.slice(html.indexOf("<ul"), html.indexOf("</ul>"));
  expect(list).not.toMatch(/<a |<button/i);
  // Hover hides nothing that the keyboard cannot reveal.
  expect(list.match(/tabindex="0"/g)).toHaveLength(6);
});
