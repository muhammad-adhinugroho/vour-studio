import { describe, expect, it } from "vitest";
import { readSite } from "../src/config/site";

describe("deployment", () => {
  it.each([
    {},
    { APP_ENV: "preview" },
    { VERCEL_ENV: "preview", APP_ENV: "production" },
  ])("keeps %o private and contact-free", (env) => {
    expect(readSite(env)).toMatchObject({ indexable: false, email: null });
  });
  it("rejects missing live contacts even with a local override", () => {
    expect(() =>
      readSite({ VERCEL_ENV: "production", APP_ENV: "local" }),
    ).toThrow(/kontak/);
  });
  const live = {
    APP_ENV: "production",
    NEXT_PUBLIC_SITE_URL: "https://studio.id",
    NEXT_PUBLIC_CONTACT_EMAIL: "halo@studio.id",
    NEXT_PUBLIC_WHATSAPP: "6281358927461",
    CONTACT_FROM: "web@studio.id",
    CONTACT_TO: "admin@studio.id",
    RESEND_API_KEY: "fixture",
    CONTACT_DOMAIN_VERIFIED: "true",
  };
  it.each([
    { CONTACT_DOMAIN_VERIFIED: "false" },
    { NEXT_PUBLIC_WHATSAPP: "6281234567890" },
    { CONTACT_TO: "demo@example.com" },
    { RESEND_API_KEY: "" },
    { NEXT_PUBLIC_SITE_URL: "http://localhost" },
  ])("blocks %o in production", (patch) => {
    expect(() => readSite({ ...live, ...patch })).toThrow(/kontak/);
  });
  it("returns only public configuration", () => {
    expect(readSite(live)).toEqual({
      indexable: true,
      email: live.NEXT_PUBLIC_CONTACT_EMAIL,
    });
  });
});
