import { annualRates } from "@/config/infrastructure";
import { businessWhatsApp, publicOrigin } from "@/config/site";
import {
  estimate,
  formatRupiah,
  minimumCareQuote,
  type EstimateInput,
} from "./pricing";

type OnlineInput = Pick<
  EstimateInput,
  "serviceId" | "ownsDomain" | "hosting" | "cms" | "backend"
>;
type CareId = NonNullable<EstimateInput["careId"]>;
type Publication = { title: string; publishedSlug?: string };

type ChatContext =
  | { type: "general" }
  | { type: "widget"; careSystem: string }
  | { type: "widget"; goal?: string; input?: EstimateInput }
  | { type: "website"; serviceId: string }
  | { type: "custom"; serviceId: string; goal?: string }
  | { type: "online"; input: OnlineInput }
  | {
      type: "bundle";
      input: OnlineInput & { careId: CareId; months?: EstimateInput["months"] };
    }
  | { type: "maintenance"; serviceId: string; careId: CareId; system?: string }
  | { type: "student"; serviceId: string; template?: string }
  | ({ type: "project" } & Publication)
  | ({ type: "article"; topic?: string } & Publication)
  | {
      type: "brief";
      service?: string;
      project?: Publication;
      summary?: string;
      budget?: string;
      target?: string;
      approved?: boolean;
    };

export type WhatsAppContext =
  ChatContext | ({ type: "share-article" } & Publication);

const general = "Saya ingin konsultasi tentang proyek saya. Bisa dibantu?";

// Drop whole lines containing contact details or links, including in pasted briefs.
function clean(value = "") {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => {
      const normalized = line.normalize("NFKC");
      if (
        !line ||
        /[{}@]|\b(?:undefined|null)\b|:\/\/|\bwww\.|\b[a-z0-9-]+\.[a-z]{2,}\b|(?:^|[^\p{L}\p{N}])\/\S/iu.test(
          normalized,
        )
      )
        return false;
      const withoutPricesOrDates = normalized
        .replace(/\bRp\s*\d+(?:\.\d{3})*\b/gi, "")
        .replace(
          /\b(?:0?[1-9]|[12]\d|3[01])\/(?:0?[1-9]|1[0-2])\/20\d{2}\b/g,
          "",
        );
      return !/(?:\d[\s()./\p{Pd}]*){8}/u.test(withoutPricesOrDates);
    })
    .join("\n");
}

function sentence(value?: string, prefix = "") {
  const text = clean(value);
  return text ? prefix + text + (/[.!?]$/.test(text) ? "" : ".") : "";
}

function price(amount: number, minimum: boolean) {
  return (minimum ? "mulai " : "") + formatRupiah(amount);
}

function assets(input: OnlineInput) {
  if (input.hosting === "unknown" && input.ownsDomain === undefined)
    return "Saya belum tahu status infrastruktur saya.";
  const domain = input.ownsDomain
    ? "Saya sudah punya domain."
    : "Saya membutuhkan domain.";
  const hosting =
    input.hosting === "none"
      ? "Saya membutuhkan hosting."
      : input.hosting === "unknown"
        ? "Saya belum tahu status hosting saya."
        : input.hosting === "unverified"
          ? "Hosting saya perlu diperiksa."
          : "Hosting saya sudah kompatibel.";
  return domain + " " + hosting;
}

export type PackageContext = Extract<
  WhatsAppContext,
  { type: "online" | "bundle" | "maintenance" }
>;

export function estimatePackage(context: PackageContext) {
  if (context.type === "maintenance") {
    const { serviceId, careId } = context;
    return estimate({ mode: "care", serviceId, careId });
  }
  return context.type === "online"
    ? estimate({ ...context.input, mode: "online" })
    : estimate({ ...context.input, mode: "bundle" });
}

function payments(
  result: ReturnType<typeof estimatePackage>,
  addsHosting: boolean,
) {
  const lines: string[] = [];
  if (result.dueAtStart !== null)
    lines.push(
      `Tagihan awal ${price(result.dueAtStart, result.kind === "from")}.`,
    );
  if (result.annualRenewal)
    lines.push(
      `Perpanjangan infrastruktur ${price(result.annualRenewal, addsHosting && annualRates.hosting[result.requiredHosting].kind === "from")} per tahun.`,
    );
  const alt = result.alternative;
  if (alt?.total)
    lines.push(
      `Jika perlu menambah infrastruktur, estimasi total ${price(alt.total, alt.kind === "from")}.`,
      ...payments(alt, true),
    );
  return lines;
}

function estimateScope(hosting: OnlineInput["hosting"], fallback: string) {
  if (hosting === "unknown") return "tanpa domain dan hosting";
  if (hosting === "unverified") return "jika hosting sesuai";
  return fallback;
}

function onlineMessage(
  context: Extract<WhatsAppContext, { type: "online" | "bundle" }>,
) {
  const input = context.input;
  const result = estimatePackage(context);
  const minimum = result.kind === "from";
  const lines = [`Saya memilih ${result.service.name}.`, assets(input)];
  const needsHosting = input.hosting === "none";
  const minimumHosting =
    needsHosting && annualRates.hosting[result.requiredHosting].kind === "from";
  if (result.infrastructure) {
    const items = [
      !input.ownsDomain && "domain",
      needsHosting && "hosting " + result.requiredHosting,
    ]
      .filter(Boolean)
      .join(" dan ");
    lines.push(
      `Biaya ${items} ${price(result.infrastructure, minimumHosting)}.`,
    );
  }
  if (result.care) {
    const care = result.care;
    lines.push(
      `Harga jasa awal ${formatRupiah(result.service.price)}${result.discount ? " dengan diskon " + formatRupiah(result.discount) : ""}.`,
      `Saya memilih Care ${care.name} selama ${care.months} bulan seharga ${price(result.prepaidCare, care.kind === "from")}.`,
    );
  }
  if (result.total === null)
    return [...lines, "Boleh saya minta penawaran paket?"];
  const scope = estimateScope(
    input.hosting,
    result.care ? "untuk paket ini" : "untuk tahun pertama",
  );
  lines.push(`Estimasi total ${price(result.total, minimum)} ${scope}.`);
  return [...lines, ...payments(result, needsHosting), "Bisa dibantu?"];
}

function careMessage(
  plan: ReturnType<typeof minimumCareQuote>["plan"],
  system: string,
) {
  return [
    `Saya ingin konsultasi Care ${plan.name} dengan tarif ${price(plan.monthly, plan.kind === "from")} per bulan untuk ${system}.`,
  ];
}
function publicationUrl(section: "projects" | "artikel", slug?: string) {
  const origin = publicOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  return origin && slug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
    ? `${origin}/${section}/${slug}`
    : null;
}

function projectReference(project: Publication) {
  const title = clean(project.title);
  if (!title) return "";
  const url = publicationUrl("projects", project.publishedSlug);
  return `Saya melihat ${title} (Concept Project)${url ? " di " + url : ""}.`;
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
        "Domain dan hosting terpisah.",
        "Bagaimana proses pemesanannya?",
      ];
    }
    case "custom": {
      const result = estimate({
        mode: "service",
        serviceId: context.serviceId,
      });
      if (!("infrastructurePending" in result))
        throw new RangeError("Layanan custom tidak valid.");
      return [
        `Saya ingin membahas ${result.service.name}${result.total === null ? "" : ", " + price(result.total, true)}.`,
        sentence(context.goal, "Kebutuhan utama saya "),
      ];
    }
    case "online":
    case "bundle":
      return onlineMessage(context);
    case "maintenance": {
      const result = estimatePackage(context);
      if (!result.care) throw new RangeError("Pilihan Care tidak valid.");
      const system = clean(context.system) || result.service.name;
      return careMessage(result.care, system);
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
      if ("careSystem" in context) {
        const { system, plan } = minimumCareQuote(context.careSystem);
        return careMessage(plan, system);
      }
      const { input } = context;
      const lines = [sentence(context.goal, "Saya membutuhkan ")];
      if (input) {
        const result = estimate(input);
        if (input.hosting) lines.push(assets(input));
        if (input.mode === "online" && "requiredHosting" in result) {
          const scope = estimateScope(
            input.hosting,
            `untuk tahun pertama dengan hosting ${result.requiredHosting}`,
          );
          if (result.total !== null)
            lines.push(
              `Rekomendasinya ${result.service.name} dengan estimasi total ${price(result.total, result.kind === "from")} ${scope}.`,
            );
          return [
            ...lines,
            ...payments(result, input.hosting === "none"),
            "Boleh diskusi?",
          ];
        }
        const care = input.mode === "care" && "care" in result && result.care;
        const name = care ? "Care " + care.name : result.service.name;
        const amount = care ? result.monthlyCare : result.total;
        lines.push(
          `Rekomendasinya ${name}${amount === null ? "" : " dengan estimasi " + price(amount, result.kind === "from") + (care ? " per bulan" : "")}.`,
          ...result.notes.map((note) => sentence(note)),
        );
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
        sentence(context.summary),
        sentence(context.budget, "Anggaran saya "),
        sentence(context.target, "Target saya "),
        "Bisa dibantu?",
      ];
  }
}

export function buildWhatsAppLink(context: WhatsAppContext) {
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
    .join(" ");
  const number = businessWhatsApp(process.env.NEXT_PUBLIC_WHATSAPP);
  if (!number || (context.type === "brief" && context.approved !== true))
    return { message, href: null };
  const url = new URL("https://wa.me/" + number);
  url.searchParams.set("text", message);
  return { message, href: url.href };
}
