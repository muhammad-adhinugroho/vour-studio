"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { choiceRing } from "@/components/ui/control";
import tabs from "@/components/ui/tabs.module.css";
import { cn } from "@/lib/utils";

type Item = { slug: string; category: string; card: ReactNode };
const pageSize = 6;

/** The grid repeats the featured article only when its category is chosen, so no category comes up empty. */
export function ArticleList({
  items,
  featured,
  intro,
}: {
  items: Item[];
  featured?: { slug: string; card: ReactNode };
  intro: string;
}) {
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const categories = Array.from(new Set(items.map((item) => item.category)));
  const matches = items.filter((item) =>
    category ? item.category === category : item.slug !== featured?.slug,
  );

  return (
    <section aria-label="Daftar artikel">
      <p className="mt-group max-w-description">{intro}</p>
      {featured && (
        <div className="mt-group desktop:mt-12">{featured.card}</div>
      )}
      <fieldset className="mt-intro min-w-0 [@media(scripting:none)]:hidden">
        <legend className="sr-only">Filter artikel berdasarkan kategori</legend>
        <div className={cn("flex flex-wrap gap-label", tabs.pill)}>
          {["", ...categories].map((name) => (
            <label
              key={name}
              className={cn(
                "action-transition relative inline-flex min-h-target cursor-pointer items-center rounded-button border border-separator px-field text-body text-text-secondary hover:border-action hover:text-link has-checked:border-action has-checked:text-text-on-action",
                choiceRing,
                tabs.tab,
              )}
            >
              <input
                type="radio"
                name="kategori"
                className="sr-only"
                checked={category === name}
                onChange={() => {
                  setCategory(name);
                  setLimit(pageSize);
                }}
              />
              {name || "Semua"}
            </label>
          ))}
        </div>
      </fieldset>
      <p
        role="status"
        className={
          category
            ? "mt-field text-help text-text-secondary numeric"
            : "sr-only"
        }
      >
        Menampilkan {Math.min(limit, matches.length)} dari {matches.length}{" "}
        artikel
      </p>
      <ul className="mt-group grid gap-x-gutter gap-y-intro tablet:grid-cols-2 desktop:grid-cols-3">
        {matches.map(({ slug, card }, index) => (
          <li
            key={slug}
            className={
              index >= limit ? "hidden [@media(scripting:none)]:block" : ""
            }
          >
            {card}
          </li>
        ))}
      </ul>
      {matches.length > limit && (
        <div className="mt-intro flex justify-center [@media(scripting:none)]:hidden">
          <Button
            variant="light-gray"
            onClick={() => setLimit(limit + pageSize)}
          >
            Muat lebih banyak
          </Button>
        </div>
      )}
    </section>
  );
}
