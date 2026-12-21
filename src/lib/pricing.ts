import { annualRates } from "@/config/infrastructure";
import {
  paymentTiers,
  pricingVersion,
  websitePackages,
  websiteTerms,
  type WebsitePackage,
} from "@/config/pricing";

export type EstimateInput = {
  serviceId: string;
  mode: "service" | "online" | "bundle" | "care" | "student";
  ownsDomain?: boolean;
  cms?: boolean;
  backend?: boolean;
  hosting?: "none" | "compatible" | "unverified" | "unknown";
  careId?: "basic" | "business" | "pro" | "custom";
  months?: 3 | 6 | 12;
};

type PaymentSchedule = {
  developmentDP: number;
  laterPayments: number[];
};

export type Estimate = {
  pricingVersion: number;
  discount: number;
  infrastructure: number;
  prepaidCare: number;
  annualRenewal: number;
  monthlyCare: number;
  notes: string[];
} & (
  | ({
      kind: "fixed";
      serviceNet: number;
      total: number;
      dueAtStart: number;
    } & PaymentSchedule)
  | {
      kind: "from";
      serviceNet: number;
      total: number;
      developmentDP: number | null;
      dueAtStart: number | null;
      laterPayments: number[];
    }
  | {
      kind: "quote";
      serviceNet: number | null;
      total: null;
      developmentDP: null;
      dueAtStart: null;
      laterPayments: [];
    }
);

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(amount: number) {
  return rupiah.format(amount);
}

export function developmentPayments(serviceNet: number): PaymentSchedule {
  const tier = paymentTiers.find(({ maxNet }) => serviceNet <= maxNet);
  if (!tier || !Number.isSafeInteger(serviceNet) || serviceNet < 0) {
    throw new RangeError("Jasa neto harus berupa rupiah bulat nonnegatif.");
  }

  const developmentDP = Math.round((serviceNet * tier.dpPercent) / 100);
  const milestone = Math.round((serviceNet * tier.milestonePercent) / 100);
  const balance = serviceNet - developmentDP - milestone;
  return {
    developmentDP,
    laterPayments: tier.milestonePercent ? [milestone, balance] : [balance],
  };
}

function validateWebsiteInput(input: EstimateInput) {
  const { mode, ownsDomain, hosting, cms, backend, careId, months } = input;
  if (careId !== undefined || months !== undefined) {
    throw new RangeError("Pilihan Care tidak berlaku untuk paket ini.");
  }
  if (mode === "service") {
    if (
      [ownsDomain, hosting, cms, backend].some((value) => value !== undefined)
    ) {
      throw new RangeError("Pilihan tidak sesuai dengan mode Website Only.");
    }
    return;
  }
  if (
    mode !== "online" ||
    !hosting ||
    !["none", "compatible", "unverified", "unknown"].includes(hosting) ||
    (hosting !== "unknown" && ownsDomain === undefined) ||
    [ownsDomain, cms, backend].some(
      (value) => value !== undefined && typeof value !== "boolean",
    )
  ) {
    throw new RangeError("Pilihan Siap Online tidak valid.");
  }
}

type WebsiteScenario = Extract<Estimate, { kind: "fixed" | "from" }> &
  PaymentSchedule & {
    service: WebsitePackage;
    terms: typeof websiteTerms;
    requiredHosting: WebsitePackage["hosting"];
    dueAtStart: number;
  };

export function estimate(input: EstimateInput): WebsiteScenario & {
  alternative?: WebsiteScenario;
} {
  validateWebsiteInput(input);
  const service = websitePackages.find(({ id }) => id === input.serviceId);
  if (!service) throw new RangeError("ID paket website tidak dikenal.");

  const serviceNet = service.price;
  const schedule = developmentPayments(serviceNet);
  const hostingClass = input.cms || input.backend ? "dynamic" : service.hosting;

  const scenario = (
    domain: number,
    addHosting: boolean,
    ...notes: string[]
  ): WebsiteScenario => {
    const hosting = addHosting ? annualRates.hosting[hostingClass] : undefined;
    const infrastructure = domain + (hosting?.price ?? 0);
    if (infrastructure) {
      notes.push(
        "Biaya aktual penyedia domain atau hosting perlu diverifikasi.",
      );
    }
    return {
      service,
      terms: websiteTerms,
      requiredHosting: hostingClass,
      pricingVersion,
      kind: hosting?.kind ?? "fixed",
      serviceNet,
      discount: 0,
      infrastructure,
      prepaidCare: 0,
      total: serviceNet + infrastructure,
      ...schedule,
      dueAtStart: schedule.developmentDP + infrastructure,
      annualRenewal: infrastructure,
      monthlyCare: 0,
      notes,
    };
  };

  if (input.mode === "service") {
    return scenario(0, false, "Domain dan hosting terpisah.");
  }

  const domain = input.ownsDomain ? 0 : annualRates.domain;
  if (input.hosting === "unknown") {
    return {
      ...scenario(
        0,
        false,
        "Jasa saja. Kepemilikan infrastruktur belum pasti.",
      ),
      alternative: scenario(domain, true, "Simulasi Siap Online."),
    };
  }
  if (input.hosting === "unverified") {
    return {
      ...scenario(
        domain,
        false,
        "Kompatibilitas hosting perlu diperiksa. Estimasi ini berlaku jika hosting sesuai.",
      ),
      alternative: scenario(domain, true, "Jika hosting perlu diganti."),
    };
  }
  return scenario(domain, input.hosting === "none");
}
