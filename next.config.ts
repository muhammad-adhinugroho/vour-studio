import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { readSite } from "./src/config/site";

readSite(process.env);
const config: NextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx", "mdx"],
};
export default createMDX()(config);
