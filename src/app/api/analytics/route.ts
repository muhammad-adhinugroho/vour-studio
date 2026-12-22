import { z } from "zod";
import {
  customServices,
  studentPackages,
  websitePackages,
} from "@/config/pricing";
import { publish } from "@/lib/ga";

const services = [
  ...websitePackages,
  ...customServices,
  ...studentPackages,
].map((item) => item.id);
const event = z.strictObject({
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
    duration: z.literal([3, 6, 12]).optional(),
  }),
});
export type BrowserEvent = z.infer<typeof event>;

export async function POST(request: Request) {
  if (
    request.headers.get("origin") !== new URL(request.url).origin ||
    request.headers.get("content-type") !== "application/json" ||
    !/^[0-9]{1,3}$/.test(request.headers.get("content-length") ?? "") ||
    Number(request.headers.get("content-length")) > 512
  )
    return new Response(null, { status: 400 });
  const parsed = event.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return new Response(null, { status: 400 });
  await publish(request, parsed.data);
  return new Response(null, { status: 204 });
}
