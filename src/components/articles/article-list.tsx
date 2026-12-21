"use client";

import { useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Item = {
  featured: boolean;
  slug: string;
  title: string;
  summary: string;
  category: string;
  card: ReactNode;
};
const pageSize = 6;

export function ArticleList({ items }: { items: Item[] }) {
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const categories = Array.from(new Set(items.map((item) => item.category)));
  const term = query.trim().toLocaleLowerCase("id");
  const matches = items.filter(
    (item) =>
      (!category || category === item.category) &&
      [item.title, item.summary].some((value) =>
        value.toLocaleLowerCase("id").includes(term),
      ),
  );

  return (
    <>
      <div className="mt-group grid gap-field tablet:grid-cols-2 [@media(scripting:none)]:hidden">
        <label className="grid gap-label text-control">
          Cari artikel
          <Input
            ref={input}
            type="search"
            placeholder="Judul atau ringkasan"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setLimit(pageSize);
            }}
          />
        </label>
        <label className="grid gap-label text-control">
          Kategori
          <select
            className="min-h-action min-w-0 rounded-input border border-control-border bg-canvas px-field"
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setLimit(pageSize);
            }}
          >
            <option value="">Semua kategori</option>
            {categories.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      <p
        role="status"
        className="mt-field text-help text-text-muted numeric [@media(scripting:none)]:hidden"
      >
        {matches.length
          ? `Menampilkan ${Math.min(limit, matches.length)} dari ${matches.length} artikel`
          : "Tidak ada artikel yang cocok."}
      </p>
      {!matches.length && (
        <Button
          className="mt-field"
          variant="secondary"
          onClick={() => {
            setCategory("");
            setQuery("");
            setLimit(pageSize);
            input.current?.focus();
          }}
        >
          Tampilkan semua artikel
        </Button>
      )}
      <ul className="mt-group grid gap-x-glyph gap-y-intro tablet:grid-cols-2 desktop:grid-cols-3">
        {matches.map(({ slug, card, featured }, index) => (
          <li
            key={slug}
            className={
              featured
                ? "col-span-full"
                : index >= limit
                  ? "hidden [@media(scripting:none)]:block"
                  : ""
            }
          >
            {card}
          </li>
        ))}
      </ul>
      {matches.length > limit && (
        <Button
          className="mt-group [@media(scripting:none)]:hidden"
          variant="secondary"
          onClick={() => setLimit(limit + pageSize)}
        >
          Muat lebih banyak
        </Button>
      )}
    </>
  );
}
