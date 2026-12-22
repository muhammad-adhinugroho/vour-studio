import { readdirSync, readFileSync } from "node:fs";
import postcss, { type Declaration } from "postcss";
import { expect, it } from "vitest";

const files = readdirSync("src", { recursive: true, encoding: "utf8" })
  .filter((path) => path.endsWith(".css"))
  .map((path) => `src/${path}`);

function gated(node: Declaration) {
  for (let parent = node.parent; parent; parent = parent.parent as never) {
    if (
      parent.type === "atrule" &&
      "params" in parent &&
      String(parent.params).includes("prefers-reduced-motion: no-preference")
    )
      return true;
  }
  return false;
}

it("starts every stylesheet animation and transition only when motion is allowed", () => {
  const loose: string[] = [];
  let checked = 0;
  for (const file of files) {
    postcss.parse(readFileSync(file, "utf8")).walkDecls((node) => {
      if (!/^(animation|transition)(-|$)/.test(node.prop)) return;
      checked++;
      if (!gated(node)) loose.push(`${file}: ${node.toString()}`);
    });
  }
  expect(loose).toEqual([]);
  expect(checked).toBeGreaterThan(30);
});

it("names the properties it animates", () => {
  const css = files.map((file) => readFileSync(file, "utf8")).join("");
  expect(css).not.toMatch(/transition(-property)?:\s*all/);
});
