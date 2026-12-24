import "server-only";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";

export const text = z.string().trim().min(1);
export const image = z
  .string()
  .regex(/^\/images\/(?:[\w-]+\/)*[\w-]+\.(?:webp|png|jpe?g|avif)$/)
  .refine(
    (path) =>
      statSync(join("public", path), { throwIfNoEntry: false })?.isFile(),
    "Berkas gambar tidak ditemukan",
  );
export const publication = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: text,
  summary: text,
  cover: image,
  coverAlt: text,
  published: z.boolean(),
  publishedAt: z.iso.datetime({ offset: true }),
  featured: z.boolean(),
});

export type Source = { path: string; source: string };

export function sourcesIn(directory: string) {
  return readdirSync(directory)
    .filter((name) => name.endsWith(".mdx"))
    .sort()
    .map((name) => {
      const path = join(directory, name);
      return { path, source: readFileSync(path, "utf8") };
    });
}

export function selectPublished<T extends z.infer<typeof publication>>(
  sources: Source[],
  schema: z.ZodType<T>,
  cutoff = process.env.PROJECT_BUILD_TIME
    ? Date.parse(process.env.PROJECT_BUILD_TIME)
    : Date.now(),
) {
  const seen = new Map<string, string>();
  const items: { metadata: T; body: string }[] = [];
  for (const { path, source } of sources) {
    const header = /^---\r?\n([\s\S]*?)^---[ \t]*\r?$/m.exec(source);
    if (!header || header.index !== 0)
      throw new Error(`${path}: frontmatter YAML wajib di awal berkas`);
    let metadata: T;
    try {
      metadata = schema.parse({
        slug: basename(path, ".mdx"),
        ...parse(header[1]),
      });
    } catch (error) {
      throw new Error(`${path}: ${error}`);
    }
    const previous = seen.get(metadata.slug);
    if (previous)
      throw new Error(
        `Slug duplikat "${metadata.slug}" di ${previous} dan ${path}`,
      );
    seen.set(metadata.slug, path);
    if (metadata.published && Date.parse(metadata.publishedAt) <= cutoff)
      items.push({ metadata, body: source.slice(header[0].length) });
  }
  for (const [slug, path] of seen) {
    if (basename(path, ".mdx") !== slug)
      throw new Error(`${path}: slug "${slug}" harus sama dengan nama berkas`);
  }
  return items;
}
