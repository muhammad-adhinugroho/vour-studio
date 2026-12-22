import { z } from "zod";
import {
  customServices,
  studentPackages,
  websitePackages,
} from "@/config/pricing";
import { bundleDiscountPercent } from "@/config/maintenance";

const services = [
  ...websitePackages,
  ...customServices,
  ...studentPackages,
].map((item) => item.id);
export const event = z.strictObject({
  name: z.enum([
    "click_whatsapp",
    "start_consultation",
    "complete_consultation",
    "view_pricing",
    "select_package",
    "change_pricing_tab",
    "calculate_bundle",
    "view_project",
    "view_student_pack",
    "start_brief",
    "click_project_cta",
  ]),
  params: z.strictObject({
    service_id: z.enum(services).optional(),
    category: z
      .enum([
        "website",
        "custom",
        "bundling",
        "online",
        "bundle",
        "care",
        "web-app",
        "pwa",
        "mobile",
      ])
      .optional(),
    source: z
      .enum([
        "home",
        "consultation",
        "catalog",
        "project",
        "student",
        "contact",
        "brief",
        "other",
      ])
      .optional(),
    value: z.int().min(0).max(100_000_000).multipleOf(500).optional(),
    duration: z
      .int()
      .refine((months) => Object.hasOwn(bundleDiscountPercent, months))
      .optional(),
  }),
});
export type BrowserEvent = z.infer<typeof event>;
