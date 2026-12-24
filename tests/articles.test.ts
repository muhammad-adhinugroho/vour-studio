import { expect, it, vi } from "vitest";
import { selectPublishedArticles } from "../src/lib/articles";

vi.mock("server-only", () => ({}));

function article(slug: string, published: boolean, date: string) {
  return {
    path: slug + ".mdx",
    source: `---
title: Mengenal studio
summary: Cara kerja
author: vourdev
category: Tentang vourdev
cover: /images/projects/bakal-kopi.webp
coverAlt: Contoh menu kedai
published: ${published}
publishedAt: "${date}"
featured: true
relatedProjects: []
---
## Pertama

${"kata ".repeat(201)}
`,
  };
}

it("lists published articles newest first at the build instant and estimates reading time", () => {
  const articles = selectPublishedArticles(
    [
      article("lama", true, "2025-01-01T00:00:00Z"),
      article("draft", false, "2025-12-31T00:00:00Z"),
      article("besok", true, "2026-01-01T00:00:01Z"),
      article("baru", true, "2026-01-01T07:00:00+07:00"),
    ],
    Date.parse("2026-01-01T00:00:00Z"),
  );
  expect(articles.map((a) => a.slug)).toEqual(["baru", "lama"]);
  expect(articles[0].minutes).toBe(2);
});

it("reports the source and unknown project before publishing", () => {
  const item = article("panduan", true, "2025-01-01T00:00:00Z");
  item.source = item.source.replace("[]", "[hilang]");
  expect(() => selectPublishedArticles([item])).toThrow(/panduan.mdx.*hilang/s);
});

it("links each section to its rendered heading, including repeated titles", async () => {
  const { renderArticle } = await import("../src/lib/render-article");
  const { createElement } = await import("react");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const { Story, headings } = renderArticle(
    "## Pilih **menu**\n\n### Pilih menu\n\n```\n## Contoh\n```",
  );
  expect(headings.map((h) => h.title)).toEqual(["Pilih menu", "Pilih menu"]);
  expect(headings[0].id).not.toEqual(headings[1].id);
  const html = renderToStaticMarkup(createElement(Story));
  for (const { id } of headings) expect(html).toContain(`id="${id}"`);
});

it.each([
  "[Baca](/artikel/privat?asal=artikel)",
  "[Lihat](../projects/privat)",
  '<a href="/artikel/privat">Baca</a>',
])("rejects private body links in public MDX: %s", (link) => {
  const item = article("panduan", true, "2025-01-01T00:00:00Z");
  item.source += "\n" + link;
  expect(() =>
    selectPublishedArticles([
      item,
      article("privat", false, "2024-01-01T00:00:00Z"),
    ]),
  ).toThrow(/panduan.*privat/);
});
