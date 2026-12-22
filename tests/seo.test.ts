import sharp from "sharp";
import { afterEach, expect, it, vi } from "vitest";
import { publishedArticles } from "../src/lib/articles";
import { publishedProjects } from "../src/lib/projects";
import { heroImage, pageMetadata, publicationMetadata } from "../src/lib/seo";
import { renderShareImage, renderSharePhoto } from "../src/lib/share-image";

vi.mock("server-only", () => ({}));
afterEach(() => vi.unstubAllEnvs());

const card = { width: 1200, height: 630, type: "image/jpeg" };

it("shares every page with a sized card on the public origin", () => {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://vour.dev");
  const [project] = publishedProjects();
  const [article] = publishedArticles();
  const images = [
    pageMetadata("/", "Ringkasan"),
    publicationMetadata(project),
    publicationMetadata(article),
  ].map((metadata) => metadata.openGraph?.images);
  expect(images).toEqual([
    [
      expect.objectContaining({
        ...card,
        url: "https://vour.dev/og/vourdev.jpg",
      }),
    ],
    [
      expect.objectContaining({
        ...card,
        url: `https://vour.dev/og/projects/${project.slug}.jpg`,
      }),
    ],
    [
      expect.objectContaining({
        ...card,
        url: `https://vour.dev/og/artikel/${article.slug}.jpg`,
      }),
    ],
  ]);
});

it("omits absolute URLs until the public origin is known", () => {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
  const metadata = pageMetadata("/", "Ringkasan");
  expect(metadata.alternates).toBeUndefined();
  expect(metadata.openGraph?.images).toBeUndefined();
});

it.each([
  ["hero photo", () => renderSharePhoto(heroImage.src)],
  [
    "publication card",
    () => {
      const [{ title, cover }] = publishedProjects();
      return renderShareImage({ title, label: "Portofolio", cover });
    },
  ],
])(
  "renders the %s as a JPEG small enough for chat previews",
  async (_, render) => {
    const image = await render();
    expect(await sharp(image).metadata()).toMatchObject({
      format: "jpeg",
      width: card.width,
      height: card.height,
    });
    expect(image.byteLength).toBeLessThan(300_000);
  },
);
