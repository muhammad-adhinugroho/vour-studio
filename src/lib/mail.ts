import "server-only";
import { briefSections, briefText, type Brief } from "./brief";
import { buildWhatsAppLink } from "./whatsapp";

type Delivery = Brief & {
  submissionId: string;
  source: string;
  label: string;
  price: string;
  project?: string;
};

async function send(
  key: string,
  to: string,
  subject: string,
  text: string,
  simulate: boolean,
  onAccepted?: () => Promise<void>,
) {
  if (simulate) return 200;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Idempotency-Key": key,
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM,
        to: [to],
        subject,
        text,
      }),
    });
    if (response.status === 429 || response.status === 503)
      return response.status;
    if (!response.ok) return 502;
    const data = await response.json();
    if (typeof data?.id !== "string" || !data.id) return 502;
    if (response.headers.get("idempotent-replayed") !== "true")
      await onAccepted?.();
    return 200;
  } catch {
    return 503;
  }
}

export async function deliverBrief(
  b: Delivery,
  simulate: boolean,
  onAccepted?: () => Promise<void>,
) {
  const reply = buildWhatsAppLink({
    type: "brief-reply",
    number: b.whatsapp,
    service: b.label,
  });
  const brand = b.brand.replace(/[\p{C}\p{Z}]+/gu, " ").trim();
  // Plain text only. User input never enters HTML or mail headers as markup.
  const text = [
    "Sumber: " + b.source,
    "Balas via WhatsApp: " + reply.href,
    "",
    briefText(
      briefSections(b, {
        service: b.label,
        price: b.price,
        project: b.project,
      }),
    ),
  ].join("\n");
  const status = await send(
    "brief/" + b.submissionId,
    process.env.CONTACT_TO!,
    `Brief ${b.label} · ${brand}`,
    text,
    simulate,
    onAccepted,
  );
  if (status !== 200) return { status };
  const confirmed = b.email
    ? (await send(
        "confirmation/" + b.submissionId,
        b.email,
        "Brief kamu sudah kami terima",
        `Terima kasih sudah menghubungi vourdev tentang ${b.label}. Kami akan menghubungimu paling lambat satu hari kerja. Brief ini belum memesan slot proyek.`,
        simulate,
      )) === 200
    : undefined;
  return { status, confirmed };
}
