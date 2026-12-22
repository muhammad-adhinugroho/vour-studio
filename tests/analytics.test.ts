import { POST as collect } from "@/app/api/analytics/route";
import { afterEach, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
const origin = "https://studio.id";
function enable() {
  for (const [key, value] of Object.entries({
    VERCEL_ENV: "production",
    NEXT_PUBLIC_SITE_URL: origin,
    NEXT_PUBLIC_WHATSAPP: "6281358927461",
    NEXT_PUBLIC_CONTACT_EMAIL: "admin@studio.id",
    CONTACT_FROM: "web@studio.id",
    CONTACT_TO: "admin@studio.id",
    RESEND_API_KEY: "fixture",
    CONTACT_DOMAIN_VERIFIED: "true",
    NEXT_PUBLIC_GA_ID: "G-TEST123456",
    GA_API_SECRET: "test",
  }))
    vi.stubEnv(key, value);
}
it("accepts only catalog data and disallows browser leads, private values and disabled analytics", async () => {
  enable();
  const fetcher = vi
    .fn<typeof fetch>()
    .mockResolvedValue(new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", fetcher);
  const post = (params: object, name = "click_whatsapp") => {
    const body = JSON.stringify({ name, params });
    return collect(
      new Request(origin + "/api/analytics", {
        method: "POST",
        headers: {
          origin,
          "Content-Type": "application/json",
          "Content-Length": String(Buffer.byteLength(body)),
        },
        body,
      }),
    );
  };
  for (const params of [
    { source: "https://wa.me/628000" },
    { service_id: "private@example.org" },
    { description: "secret" },
    { category: "private" },
    { duration: 99 },
    { value: 628123456789 },
  ]) {
    expect((await post(params)).status).toBe(400);
  }
  expect((await post({}, "generate_lead")).status).toBe(400);
  expect(fetcher).not.toHaveBeenCalled();
  const params = { source: "student", service_id: "student-basic" };
  expect((await post(params)).status).toBe(204);
  expect(JSON.parse(String(fetcher.mock.calls[0][1]?.body)).events).toEqual([
    { name: "click_whatsapp", params },
  ]);
  vi.stubEnv("NEXT_PUBLIC_GA_ID", "");
  await post(params);
  expect(fetcher).toHaveBeenCalledTimes(1);
});

it("keeps package selection separate from continuing to chat", async () => {
  const { selectPackage, track } = await import("@/lib/analytics");
  const fetcher = vi
    .fn<typeof fetch>()
    .mockResolvedValue(new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", fetcher);
  vi.stubGlobal("document", { body: { hasAttribute: () => true } });
  const card = {} as HTMLElement;
  const params = {
    service_id: "landing-page",
    category: "bundle",
    duration: 6,
  } as const;
  selectPackage(card, params);
  track("calculate_bundle", params);
  selectPackage(card, params);
  track("click_whatsapp", params);
  expect(
    fetcher.mock.calls.map(
      ([, options]) => JSON.parse(String(options?.body)).name,
    ),
  ).toEqual(["select_package", "calculate_bundle", "click_whatsapp"]);
});
