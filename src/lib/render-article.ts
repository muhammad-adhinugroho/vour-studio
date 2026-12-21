import "server-only";
import { evaluateSync } from "@mdx-js/mdx";
import type { Root } from "mdast";
import { toString } from "mdast-util-to-string";
import * as runtime from "react/jsx-runtime";
import { visit } from "unist-util-visit";

// Only trusted local MDX from the published collection reaches this compiler.
export function renderArticle(body: string) {
  const headings: { title: string; id: string; depth: number }[] = [];
  const remarkPlugins = [
    () => (tree: Root) => {
      visit(tree, "heading", (node) => {
        if (node.depth === 1)
          throw new Error("Gunakan subjudul mulai dari H2 di dalam artikel");
        const id = "bagian-" + (headings.length + 1);
        headings.push({ id, title: toString(node), depth: node.depth });
        node.data = { ...node.data, hProperties: { id } };
      });
    },
  ];
  const { default: Story } = evaluateSync(body, { ...runtime, remarkPlugins });
  return { Story, headings };
}
