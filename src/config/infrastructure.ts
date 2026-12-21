import type { WebsitePackage } from "./pricing";

export const annualRates = {
  domain: 200_000,
  hosting: {
    static: { price: 150_000, kind: "fixed" },
    dynamic: { price: 650_000, kind: "from" },
  },
} as const satisfies {
  domain: number;
  hosting: Record<
    WebsitePackage["hosting"],
    { price: number; kind: "fixed" | "from" }
  >;
};
