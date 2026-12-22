import { publish } from "@/lib/ga";
import { checkRateLimit } from "@vercel/firewall";
import { z } from "zod";
import { readSite } from "@/config/site";
import { pricingVersion } from "@/config/pricing";
import { briefSchema, emptyBrief } from "@/lib/brief";
import { briefCatalog, priceLabel } from "@/lib/brief-catalog";
import { estimate } from "@/lib/pricing";
import { deliverBrief } from "@/lib/mail";

const submission = z.looseObject({
  submissionId: z.uuidv4(),
  source: z.enum(["contact", "catalog", "project"]),
  pricingVersion: z.int(),
  companyFax: z.string().default(""),
  serviceId: z.string().trim().max(150),
  estimateInput: z
    .strictObject({
      serviceId: z.string(),
      mode: z.enum(["service", "bundle", "care", "student"]),
      careId: z.enum(["basic", "business", "pro", "custom"]).optional(),
      months: z.union([z.literal(3), z.literal(6), z.literal(12)]).optional(),
    })
    .optional(),
});
const limit = 48 * 1024;
async function readBody(request: Request) {
  if (!request.body || Number(request.headers.get("content-length")) > limit)
    return;
  const reader = request.body.getReader();
  const buffer = new Uint8Array(limit);
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    if (size + value.length > limit) {
      void reader.cancel();
      return;
    }
    buffer.set(value, size);
    size += value.length;
  }
  return JSON.parse(
    new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, size)),
  );
}
function fail(status: number, field?: string, message?: string) {
  return Response.json({ field, message }, { status });
}
export async function POST(request: Request) {
  try {
    const live = readSite(process.env).indexable;
    const origin = live
      ? new URL(process.env.NEXT_PUBLIC_SITE_URL!).origin
      : new URL(request.url).origin;
    if (
      request.headers.get("origin") !== origin ||
      !/^application\/json(?:;|$)/i.test(
        request.headers.get("content-type") ?? "",
      )
    )
      return fail(400);
    if (live) {
      const headers = new Headers(request.headers);
      headers.set("host", new URL(origin).host);
      const result = await checkRateLimit("contact", {
        headers,
        timeout: 2000,
      });
      if (result.rateLimited) return fail(429);
      if (result.error) return fail(503);
    }
    const input = submission.safeParse(
      await readBody(request).catch(() => undefined),
    );
    if (!input.success) return fail(400);
    const {
      submissionId,
      serviceId,
      source,
      pricingVersion: version,
      estimateInput,
      companyFax,
      ...fields
    } = input.data;
    if (
      companyFax ||
      Object.keys(fields).some(
        (k) => k === "service" || !Object.hasOwn(emptyBrief, k),
      )
    )
      return fail(400);
    const parsed = briefSchema.safeParse({
      ...emptyBrief,
      ...fields,
      service: serviceId,
    });
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      return fail(
        400,
        String(issue.path[0]),
        issue.code === "custom" ? issue.message : "Periksa kembali isian ini.",
      );
    }
    const b = parsed.data;
    const { services, projects } = briefCatalog();
    const service = services.find((s) => s.id === b.service);
    const pkg = service?.packages.find((p) => p.id === b.packageId);
    const project = projects.find((p) => p.slug === b.projectSlug);
    if (!service) return fail(400, "service", "Pilih layanan yang tersedia.");
    if (b.packageId && !pkg)
      return fail(400, "packageId", "Pilih ulang paket.");
    if (b.projectSlug && !project)
      return fail(400, "projectSlug", "Pilih ulang referensi proyek.");
    if (version !== pricingVersion)
      return Response.json(
        {
          field: "pricingVersion",
          pricingVersion,
          services,
        },
        { status: 400 },
      );
    let price = pkg?.price ?? "Menunggu penawaran";
    if (estimateInput) {
      const care = estimateInput.mode === "care";
      if (
        !pkg ||
        (care
          ? service.id !== "maintenance" || estimateInput.careId !== pkg.id
          : service.id === "maintenance" || estimateInput.serviceId !== pkg.id)
      )
        return fail(400);
      try {
        const result = estimate(estimateInput);
        price = estimateInput.mode + " · " + priceLabel(result);
      } catch {
        return fail(400);
      }
    }
    const { status, confirmed } = await deliverBrief(
      {
        ...b,
        source,
        submissionId,
        label: pkg ? service.name + " · " + pkg.name : service.name,
        price,
        project: project && `${project.title} · ${project.label}`,
      },
      !live,
      () =>
        publish(request, {
          name: "generate_lead",
          params: { source, service_id: pkg?.id ?? service.id },
        }),
    );
    return status === 200
      ? Response.json({ accepted: true, simulated: !live, confirmed })
      : fail(status);
  } catch {
    return fail(503);
  }
}
