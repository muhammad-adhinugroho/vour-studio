import { businessWhatsApp, publicOrigin } from "@/config/site";
import { estimate, formatRupiah, type EstimateInput } from "./pricing";

type CareId = NonNullable<EstimateInput["careId"]>;
type Publication = { title: string; publishedSlug?: string };
type ProjectReference = Publication & { label: string };

type ChatContext =
  | { type: "general" }
  | { type: "widget"; goal?: string; input?: EstimateInput }
  | { type: "website"; serviceId: string }
  | { type: "custom"; serviceId: string; goal?: string }
  | {
      type: "bundle";
      input: {
        serviceId: string;
        careId: CareId;
        months?: EstimateInput["months"];
      };
    }
  | { type: "maintenance"; serviceId: string; careId: CareId; system?: string }
  | { type: "student"; serviceId: string; template?: string }
  | ({ type: "project" } & ProjectReference)
  | ({ type: "article"; topic?: string } & Publication)
  | {
      type: "brief";
      service?: string;
      project?: ProjectReference;
      summary?: string;
      budget?: string;
      target?: string;
      approved?: boolean;
    };

export type WhatsAppContext =
  | ChatContext
  | { type: "brief-reply"; number: string; service: string }
  | ({ type: "share-article" } & Publication);

const general = "Saya ingin konsultasi tentang proyek saya. Bisa dibantu?";

// Rupiah without the Rp prefix, alone or as a range. A leading zero, a plus sign
// or neighbouring digits mean the number may be a phone number instead.
const amount = String.raw`[1-9]\d{0,2}(?:(?:\.\d{3})*\.000|0{5,9})`;
const gap = String.raw`[\s()./\p{Pd}]*`;
const plainPrices = new RegExp(
  String.raw`(?<![+\d]${gap})${amount}(?:\s*\p{Pd}\s*${amount})?(?!${gap}\d)`,
  "gu",
);

// Drop whole lines containing contact details or private links, including in
// pasted briefs. A bare domain stays because names such as Next.js look the same.
function clean(value = "") {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => {
      const normalized = line.normalize("NFKC");
      if (
        !line ||
        /[{}@]|\b(?:undefined|null)\b|:\/\/|\bwww\.|\b[a-z0-9-]+\.(?!js\b)[a-z]{2,}(?:[/?#]\S|:\d)|(?:^|[^\p{L}\p{N}])\/\S/iu.test(
          normalized,
        )
      )
        return false;
      const withoutPricesOrDates = normalized
        .replace(/\bRp\s*\d+(?:\.\d{3})*\b/gi, "")
        .replace(
          /\b(?:0?[1-9]|[12]\d|3[01])\/(?:0?[1-9]|1[0-2])\/20\d{2}\b/g,
          "",
        )
        .replace(plainPrices, "");
      return !/(?:\d[\s()./\p{Pd}]*){8}/u.test(withoutPricesOrDates);
    })
    .join("\n");
}

function sentence(value?: string, prefix = "") {
  const text = clean(value);
  return text ? prefix + text + (/[.!?]$/.test(text) ? "" : ".") : "";
}

// A list of answers starts on its own line, a single answer stays in the sentence.
function answers(value?: string) {
  const text = clean(value);
  return text.includes("\n") ? `\n${text}\n` : sentence(value);
}

function price(amount: number, minimum: boolean) {
  return (minimum ? "mulai " : "") + formatRupiah(amount);
}

const clientHosting = "Saya menyiapkan domain dan hosting sendiri.";

function hasIncludedInfrastructure(service: object) {
  return (
    "includesInitialInfrastructure" in service &&
    Boolean(service.includesInitialInfrastructure)
  );
}

function bundleMessage(context: Extract<WhatsAppContext, { type: "bundle" }>) {
  const result = estimate({ ...context.input, mode: "bundle" });
  const { care } = result;
  if (!care) throw new RangeError("Pilihan Care tidak valid.");
  const lines = [
    `Saya memilih ${result.service.name}.`,
    ...(hasIncludedInfrastructure(result.service) ? [] : [clientHosting]),
    `Harga jasa awal ${formatRupiah(result.service.price)}${result.discount ? " dengan diskon " + formatRupiah(result.discount) : ""}.`,
    `Saya memilih Care ${care.name} selama ${care.months} bulan seharga ${price(result.prepaidCare, care.kind === "from")}.`,
  ];
  if (result.total === null)
    return [...lines, "Boleh saya minta penawaran paket?"];
  const minimum = result.kind === "from";
  lines.push(`Estimasi total ${price(result.total, minimum)}.`);
  if (result.dueAtStart !== null)
    lines.push(`Tagihan awal ${price(result.dueAtStart, minimum)}.`);
  return [...lines, "Bisa dibantu?"];
}

function publicationUrl(section: "projects" | "artikel", slug?: string) {
  const origin = publicOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  return origin && slug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
    ? `${origin}/${section}/${slug}`
    : null;
}

function projectReference(project: ProjectReference) {
  const title = clean(project.title);
  if (!title) return "";
  const url = publicationUrl("projects", project.publishedSlug);
  return `Saya melihat ${title} (${project.label})${url ? " di " + url : ""}.`;
}

function messageParts(context: ChatContext): string[] {
  switch (context.type) {
    case "general":
      return [general];
    case "website": {
      const result = estimate({
        mode: "service",
        serviceId: context.serviceId,
      });
      if (!("requiredHosting" in result))
        throw new RangeError("Paket website tidak valid.");
      return [
        `Saya tertarik paket ${result.service.name} seharga ${formatRupiah(result.service.price)}.`,
        ...(hasIncludedInfrastructure(result.service) ? [] : [clientHosting]),
        "Bagaimana proses pemesanannya?",
      ];
    }
    case "custom": {
      const result = estimate({
        mode: "service",
        serviceId: context.serviceId,
      });
      if (!("quotation" in result.terms))
        throw new RangeError("Layanan custom tidak valid.");
      return [
        `Saya ingin membahas ${result.service.name}${result.total === null ? "" : ", " + price(result.total, true)}.`,
        clientHosting,
        sentence(context.goal, "Kebutuhan utama saya "),
      ];
    }
    case "bundle":
      return bundleMessage(context);
    case "maintenance": {
      const result = estimate({
        mode: "care",
        serviceId: context.serviceId,
        careId: context.careId,
      });
      if (!result.care) throw new RangeError("Pilihan Care tidak valid.");
      const system = clean(context.system) || result.service.name;
      const plan = result.care;
      return [
        `Saya ingin konsultasi Care ${plan.name} dengan tarif ${price(plan.monthly, plan.kind === "from")} per bulan untuk ${system}.`,
      ];
    }
    case "student": {
      const result = estimate({
        mode: "student",
        serviceId: context.serviceId,
      });
      const template = clean(context.template);
      return [
        `Saya tertarik ${result.service.name} seharga ${formatRupiah(result.total)}.`,
        template
          ? `Saya ingin membahas template ${template} dan pendampingannya.`
          : "Apa saja pilihan template yang tersedia?",
      ];
    }
    case "widget": {
      const { input } = context;
      const lines = [sentence(context.goal, "Saya membutuhkan ")];
      if (input) {
        const result = estimate(input);
        const care = input.mode === "care" && "care" in result && result.care;
        const name = care ? "Care " + care.name : result.service.name;
        const amount = care ? result.monthlyCare : result.total;
        lines.push(
          `Rekomendasinya ${name}${amount === null ? "" : " dengan estimasi " + price(amount, result.kind === "from") + (care ? " per bulan" : "")}.`,
          ...(input.mode === "service" || input.mode === "bundle"
            ? "service" in result && hasIncludedInfrastructure(result.service)
              ? []
              : [clientHosting]
            : result.notes.map((note) => sentence(note))),
        );
        if (input.mode === "service" && result.dueAtStart !== null)
          lines.push(`Tagihan awal ${formatRupiah(result.dueAtStart)}.`);
      }
      return [...lines, "Boleh diskusi?"];
    }
    case "project": {
      const reference = projectReference(context);
      return reference
        ? [reference, "Saya ingin membahas kebutuhan serupa."]
        : [general];
    }
    case "article": {
      const title = clean(context.title);
      if (!title) return [general];
      const link = publicationUrl("artikel", context.publishedSlug);
      return [
        `Saya membaca ${title}${link ? " di " + link : ""}.`,
        sentence(context.topic, "Saya ingin konsultasi tentang ") ||
          "Saya ingin berkonsultasi.",
      ];
    }
    case "brief":
      return [
        sentence(context.service, "Saya ingin membahas "),
        context.project ? projectReference(context.project) : "",
        answers(context.summary),
        sentence(context.budget, "Anggaran saya "),
        sentence(context.target, "Target saya "),
        "Bisa dibantu?",
      ];
  }
}

export function buildWhatsAppLink(context: WhatsAppContext) {
  if (context.type === "brief-reply") {
    const message = `Halo, kami dari vourdev. Kami ingin menindaklanjuti brief kamu tentang ${context.service}.`;
    const url = new URL("https://wa.me/" + context.number);
    url.searchParams.set("text", message);
    return { message, href: url.href };
  }
  if (context.type === "share-article") {
    const link = publicationUrl("artikel", context.publishedSlug);
    if (!link) return { href: null, message: "" };
    const message = [clean(context.title), link].filter(Boolean).join(" ");
    const url = new URL("https://wa.me/");
    url.searchParams.set("text", message);
    return { href: url.href, message };
  }
  const message = ["Halo vourdev!", ...messageParts(context)]
    .filter(Boolean)
    .join(" ")
    .replace(/ *(\n+) */g, "$1");
  const number = businessWhatsApp(process.env.NEXT_PUBLIC_WHATSAPP);
  if (!number || (context.type === "brief" && context.approved !== true))
    return { message, href: null };
  const url = new URL("https://wa.me/" + number);
  url.searchParams.set("text", message);
  return { message, href: url.href };
}
