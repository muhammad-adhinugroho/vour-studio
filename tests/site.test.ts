import { describe, expect, it } from "vitest";
import { businessWhatsApp, readSite } from "../src/config/site";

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
    { NEXT_PUBLIC_SITE_URL: "https://-studio.id" },
    { NEXT_PUBLIC_SITE_URL: "https://studio-.id" },
    { NEXT_PUBLIC_SITE_URL: "https://" + "a".repeat(64) + ".id" },
    { NEXT_PUBLIC_SITE_URL: "https://studio.localhost" },
    { NEXT_PUBLIC_WHATSAPP: "" },
    { CONTACT_FROM: "" },
    { CONTACT_FROM: ".web@studio.id" },
    { CONTACT_FROM: "web..contact@studio.id" },
    { CONTACT_TO: "admin.@studio.id" },
    { CONTACT_TO: "admin@-studio.id" },
    { CONTACT_TO: "a".repeat(65) + "@studio.id" },
    { NEXT_PUBLIC_CONTACT_EMAIL: "halo..studio@studio.id" },
    { CONTACT_TO: "" },
    { NEXT_PUBLIC_CONTACT_EMAIL: "" },
  ])("blocks %o in production", (patch) => {
    expect(() => readSite({ ...live, ...patch })).toThrow(/kontak/);
  });
  it("uses the PRD business number only when the override is absent", () => {
    expect(businessWhatsApp()).toBe("6287787388296");
    expect(businessWhatsApp("")).toBeNull();
    expect(
      readSite({ ...live, NEXT_PUBLIC_WHATSAPP: undefined }).indexable,
    ).toBe(true);
  });
  it("omits an invalid public mailbox in preview", () => {
    expect(
      readSite({
        APP_ENV: "preview",
        NEXT_PUBLIC_CONTACT_EMAIL: ".web@studio.id",
      }).email,
    ).toBeNull();
  });
  it("reports every invalid setting without printing values", () => {
    const check = () =>
      readSite({
        ...live,
        CONTACT_FROM: "private@example.com",
        CONTACT_TO: "",
        RESEND_API_KEY: "",
        CONTACT_DOMAIN_VERIFIED: "false",
      });
    expect(check).toThrow(
      /CONTACT_FROM.*CONTACT_TO.*RESEND_API_KEY.*CONTACT_DOMAIN_VERIFIED/,
    );
    expect(check).not.toThrow(/private|studio.id/);
  });
  it("returns only public configuration", () => {
    expect(readSite(live)).toEqual({
      indexable: true,
      email: live.NEXT_PUBLIC_CONTACT_EMAIL,
    });
  });
});
