type Environment = Record<string, string | undefined>;

function publicHost(host: string) {
  return (
    host.length <= 253 &&
    /\.[a-z]{2,}$/i.test(host) &&
    host
      .split(".")
      .every((label) =>
        /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label),
      ) &&
    URL.canParse("https://" + host) &&
    !/(^|\.)example\.(com|net|org)$|\.(test|invalid|example|local|localhost)$/i.test(
      host,
    )
  );
}

/** Public business number. NEXT_PUBLIC_WHATSAPP replaces it per environment. */
const defaultWhatsApp = "087787388296";

export function businessWhatsApp(value = defaultWhatsApp) {
  const digits = value.trim().replace(/^08/, "628");
  return /^[1-9]\d{7,14}$/.test(digits) &&
    !/(\d)\1{6}|12345678|87654321/.test(digits)
    ? digits
    : null;
}

export function publicOrigin(value = "") {
  const host = value.match(/^https:\/\/([^/]+)\/?$/)?.[1];
  return host && publicHost(host) ? "https://" + host : null;
}

function mailbox(value = "") {
  const address = value.trim();
  const [user, host, extra] = address.split("@");
  return address.length <= 254 &&
    user.length <= 64 &&
    /^[\w+-]+(?:\.[\w+-]+)*$/.test(user) &&
    host &&
    publicHost(host) &&
    extra === undefined
    ? address
    : null;
}

export function readSite(env: Environment) {
  const stage = env.VERCEL_ENV ?? env.APP_ENV ?? "local";
  if (!["development", "local", "preview", "production"].includes(stage))
    throw new Error("Lingkungan tidak dikenal");
  const indexable = stage === "production";
  const email = mailbox(env.NEXT_PUBLIC_CONTACT_EMAIL);
  if (indexable) {
    const required = {
      NEXT_PUBLIC_SITE_URL: publicOrigin(env.NEXT_PUBLIC_SITE_URL),
      NEXT_PUBLIC_CONTACT_EMAIL: email,
      NEXT_PUBLIC_WHATSAPP: businessWhatsApp(env.NEXT_PUBLIC_WHATSAPP),
      CONTACT_FROM: mailbox(env.CONTACT_FROM),
      CONTACT_TO: mailbox(env.CONTACT_TO),
      RESEND_API_KEY: env.RESEND_API_KEY?.trim(),
      CONTACT_DOMAIN_VERIFIED: env.CONTACT_DOMAIN_VERIFIED === "true",
    };
    const invalid = Object.entries(required)
      .filter(([, valid]) => !valid)
      .map(([name]) => name);
    if (invalid.length) {
      throw new Error(
        `Periksa konfigurasi kontak produksi (${invalid.join(", ")}).`,
      );
    }
  }
  return { indexable, email };
}
