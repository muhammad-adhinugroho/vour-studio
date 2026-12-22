import { beforeEach, afterEach, vi, it, expect } from "vitest";
import { checkRateLimit } from "@vercel/firewall";
import { POST } from "@/app/api/contact/route";
import { pricingVersion } from "@/config/pricing";
import { wibDate } from "@/lib/brief";
import { formatRupiah, estimate } from "@/lib/pricing";

vi.mock("server-only", () => ({}));
vi.mock("@vercel/firewall", () => ({ checkRateLimit: vi.fn() }));
const origin = "https://studio.id";
const input = {
  submissionId: crypto.randomUUID(),
  pricingVersion,
  serviceId: "website",
  packageId: "landing-page",
  source: "project",
  projectSlug: "rona-coffee",
  description: "Buat reservasi",
  brand: "Rina\r\nBcc: other",
  industry: "Kedai kopi",
  goal: "Terlihat profesional & dipercaya",
  reference: "https://example.org/doc",
  name: "Rina",
  whatsapp: "081234567890",
  consent: true,
  meetingDate: wibDate(Date.now() + 2 * 86_400_000),
  meetingTime: "10.00",
  email: "rina@example.org",
};
function post(patch: Record<string, unknown> = {}, source = origin) {
  return POST(
    new Request(origin + "/api/contact", {
      method: "POST",
      headers: { origin: source, "Content-Type": "application/json" },
      body: JSON.stringify({ ...input, ...patch }),
    }),
  );
}
const provider = vi.fn<typeof fetch>();
beforeEach(() => {
  for (const [key, value] of Object.entries({
    VERCEL_ENV: "production",
    NEXT_PUBLIC_SITE_URL: origin,
    NEXT_PUBLIC_CONTACT_EMAIL: "halo@studio.id",
    NEXT_PUBLIC_WHATSAPP: "6281358927461",
    CONTACT_FROM: "web@studio.id",
    CONTACT_TO: "admin@studio.id",
    RESEND_API_KEY: "fixture",
    CONTACT_DOMAIN_VERIFIED: "true",
  }))
    vi.stubEnv(key, value);
  vi.mocked(checkRateLimit).mockResolvedValue({ rateLimited: false });
  vi.stubGlobal(
    "fetch",
    provider
      .mockReset()
      .mockImplementation(async () => Response.json({ id: "accepted" })),
  );
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
it.each([
  { consent: false },
  { contactMethod: "Email" },
  { meetingDate: "2020-01-01" },
  { companyFax: "bot" },
  { brand: " " },
  { goal: "Lain" },
  { folder: "file:///etc" },
  { notes: "a".repeat(50000) },
  { serviceId: "custom" },
  { projectSlug: "draft" },
  { submissionId: "abc" },
  { whatsapp: "abc" },
  { to: "evil@example.org" },
  { total: 1 },
  { estimateInput: { mode: "service", serviceId: "booking-reservasi" } },
  {
    estimateInput: {
      mode: "online",
      serviceId: "landing-page",
      ownsDomain: false,
      hosting: "none",
    },
  },
  {
    estimateInput: {
      mode: "service",
      serviceId: "landing-page",
      hosting: "none",
    },
  },
  { estimateInput: { mode: "bundle", serviceId: "landing-page" } },
])("rejects invalid submission %#", async (patch) => {
  expect((await post(patch)).status).toBe(400);
  expect(provider).not.toHaveBeenCalled();
});
it("requires same origin and review of changed prices", async () => {
  expect((await post({}, "https://other.id")).status).toBe(400);
  const response = await post({ pricingVersion: pricingVersion - 1 });
  expect(response.status).toBe(400);
  expect(await response.json()).toMatchObject({
    field: "pricingVersion",
    pricingVersion,
    services: expect.any(Array),
  });
  expect(provider).not.toHaveBeenCalled();
});
it("keeps preview offline even with credentials", async () => {
  vi.stubEnv("VERCEL_ENV", "preview");
  expect(await (await post()).json()).toMatchObject({
    accepted: true,
    simulated: true,
  });
  expect(provider).not.toHaveBeenCalled();
});
it("blocks limited requests and unavailable firewall", async () => {
  vi.mocked(checkRateLimit)
    .mockResolvedValueOnce({ rateLimited: true })
    .mockResolvedValueOnce({ rateLimited: false, error: "not-found" });
  expect((await post()).status).toBe(429);
  expect((await post()).status).toBe(503);
  expect(provider).not.toHaveBeenCalled();
});
it("sends only plain text to configured inbox first and tolerates confirmation failure", async () => {
  provider
    .mockResolvedValueOnce(Response.json({ id: "lead" }))
    .mockRejectedValueOnce(new Error());
  const response = await post();
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({
    accepted: true,
    simulated: false,
    confirmed: false,
  });
  expect(provider).toHaveBeenCalledTimes(2);
  const [first, second] = provider.mock.calls;
  expect(first[0]).toBe("https://api.resend.com/emails");
  const mail = JSON.parse(String(first[1]?.body));
  expect(mail).toMatchObject({
    from: "web@studio.id",
    to: ["admin@studio.id"],
  });
  expect(mail.html).toBeUndefined();
  expect(mail.subject).not.toMatch(/[\r\n]/);
  for (const part of [
    "Landing Page",
    "Rina",
    "project",
    "Rona Coffee · Concept Project",
    "https://wa.me/6281234567890?text=",
    formatRupiah(
      estimate({ serviceId: input.packageId, mode: "service" }).total!,
    ),
  ])
    expect(mail.text).toContain(part);
  expect(JSON.parse(String(second[1]?.body)).to).toEqual([input.email]);
  expect(second[1]?.headers).toMatchObject({
    "Idempotency-Key": "confirmation/" + input.submissionId,
  });
});
it("reuses one provider key even after lost responses and skips absent email", async () => {
  const accepted = new Set();
  provider.mockImplementation(async (_, options) => {
    const key = new Headers(options?.headers).get("Idempotency-Key");
    if (!accepted.has(key)) {
      accepted.add(key);
      throw Error();
    }
    return Response.json({ id: "lead" });
  });
  const patch = { email: "" };
  expect((await post(patch)).status).toBe(503);
  expect((await post(patch)).status).toBe(200);
  expect(accepted).toEqual(new Set(["brief/" + input.submissionId]));
});
it.each([
  [500, 502],
  [429, 429],
  [503, 503],
  [200, 502],
])("stops after unaccepted main email %i", async (status, expected) => {
  provider.mockResolvedValueOnce(Response.json({}, { status }));
  expect((await post()).status).toBe(expected);
  expect(provider).toHaveBeenCalledTimes(1);
});

it("reports only the first primary acceptance, even if confirmation fails and the request is replayed", async () => {
  vi.stubEnv("NEXT_PUBLIC_GA_ID", "G-TEST123456");
  vi.stubEnv("GA_API_SECRET", "test");
  const events: unknown[] = [];
  let attempts = 0;
  vi.stubGlobal("fetch", async (url: URL | string, options: RequestInit) => {
    if (
      String(url).startsWith("https://www.google-analytics.com/mp/collect?")
    ) {
      events.push(...JSON.parse(String(options.body)).events);
      throw Error("analytics offline");
    }
    if (
      new Headers(options.headers)
        .get("idempotency-key")
        ?.startsWith("confirmation/")
    )
      return new Response(null, { status: 500 });
    attempts++;
    if (attempts === 1) return new Response(null, { status: 503 });
    return Response.json(
      { id: "accepted" },
      { headers: attempts === 3 ? { "idempotent-replayed": "true" } : {} },
    );
  });
  expect((await post()).status).toBe(503);
  expect(events).toEqual([]);
  expect(await (await post()).json()).toMatchObject({
    accepted: true,
    confirmed: false,
  });
  expect((await post()).status).toBe(200);
  expect(events).toEqual([
    {
      name: "generate_lead",
      params: { source: "project", service_id: "landing-page" },
    },
  ]);
});
