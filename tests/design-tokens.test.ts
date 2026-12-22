import { readdirSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { cn } from "../src/lib/utils";

const tokens = readFileSync("src/app/globals.css", "utf8");
const sources = readdirSync("src", { recursive: true, encoding: "utf8" })
  .filter((path) => /\.(css|tsx?)$/.test(path) && path !== "app/globals.css")
  .map((path) => ({ path, text: readFileSync(`src/${path}`, "utf8") }));

it("keeps every text size when it is merged with a text color", () => {
  const sizes = [...tokens.matchAll(/^\s*--text-([a-z]+):/gm)].map(
    ([, name]) => name,
  );
  expect(sizes.length).toBeGreaterThan(10);
  for (const size of sizes)
    expect(cn(`text-${size}`, "text-link")).toBe(`text-${size} text-link`);
});

it("writes raw colors and easing curves only in the token file", () => {
  const stray = sources.flatMap(({ path, text }) =>
    (
      text.match(
        /#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})\b|\b(?:rgba?|hsla?|oklch)\(|cubic-bezier\(|\b(?:gray|slate|zinc|neutral|stone|cyan)-\d{2,3}\b/gi,
      ) ?? []
    ).map((value) => `${path}: ${value}`),
  );
  expect(stray).toEqual([]);
});
