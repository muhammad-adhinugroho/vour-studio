import { compile } from "@mdx-js/mdx";
import remarkFrontmatter from "remark-frontmatter";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    {
      // Next compiles MDX in the app. Tests import the same project files.
      name: "mdx",
      enforce: "pre",
      async transform(source, id) {
        if (!id.endsWith(".mdx")) return;
        const file = await compile(source, {
          remarkPlugins: [remarkFrontmatter],
        });
        return { code: String(file), map: null };
      },
    },
  ],
});
