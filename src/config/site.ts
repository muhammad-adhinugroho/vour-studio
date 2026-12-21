type Environment = Record<string, string | undefined>;

function publicHost(host: string) {
  return (
    /^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(host) &&
    !/(^|\.)example\.(com|net|org)$|\.(test|invalid|example|local)$/i.test(host)
  );
}

export function businessWhatsApp(value = "") {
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
  const [user, host, extra] = value.trim().split("@");
  return user &&
    /^[\w.+-]+$/.test(user) &&
    host &&
    publicHost(host) &&
    extra === undefined
    ? value.trim()
    : null;
}

export function readSite(env: Environment) {
  const stage = env.VERCEL_ENV ?? env.APP_ENV ?? "local";
  if (!["development", "local", "preview", "production"].includes(stage))
    throw new Error("Lingkungan tidak dikenal");
  const indexable = stage === "production";
  const email = mailbox(env.NEXT_PUBLIC_CONTACT_EMAIL);
  if (indexable) {
    if (
      !publicOrigin(env.NEXT_PUBLIC_SITE_URL) ||
      !email ||
      !businessWhatsApp(env.NEXT_PUBLIC_WHATSAPP) ||
      !mailbox(env.CONTACT_FROM) ||
      !mailbox(env.CONTACT_TO) ||
      !env.RESEND_API_KEY?.trim() ||
      env.CONTACT_DOMAIN_VERIFIED !== "true"
    ) {
      throw new Error(
        "Lengkapi domain, kontak produksi dan verifikasi pengirim sebelum rilis.",
      );
    }
  }
  return { indexable, email };
}
