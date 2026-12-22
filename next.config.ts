import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { legacyRedirects } from "./src/config/redirects";
import { readSite } from "./src/config/site";

readSite(process.env);
const config: NextConfig = {
  // Use the same publication cutoff in all static rendering workers.
  env: { PROJECT_BUILD_TIME: new Date().toISOString() },
  pageExtensions: ["js", "jsx", "ts", "tsx", "mdx"],
  redirects: () =>
    legacyRedirects.map((rule) => ({ ...rule, permanent: true })),
};
export default createMDX({
  options: { remarkPlugins: ["remark-frontmatter"] },
})(config);
