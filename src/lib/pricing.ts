import {
  carePlans,
  careTerms,
  bundleDiscountPercent,
  defaultBundleMonths,
  promoRatesApproved,
} from "@/config/maintenance";
import { annualRates } from "@/config/infrastructure";
import {
  customServices,
  customTerms,
  quotationTerms,
  studentPackages,
  studentTerms,
  paymentTiers,
  pricingVersion,
  websitePackages,
  websiteTerms,
  type WebsitePackage,
} from "@/config/pricing";

export type EstimateInput = {
  serviceId: string;
  mode: "service" | "online" | "infrastructure" | "bundle" | "care" | "student";
  ownsDomain?: boolean;
  cms?: boolean;
  backend?: boolean;
  hosting?: "none" | "compatible" | "unverified" | "unknown";
  careId?: (typeof carePlans)[number]["id"];
  months?: keyof typeof bundleDiscountPercent;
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

function validateInput(input: EstimateInput) {
  const { mode, ownsDomain, hosting, cms, backend, careId, months } = input;
  if (
    mode !== "bundle" &&
    mode !== "care" &&
    (careId !== undefined || months !== undefined)
  ) {
    throw new RangeError("Pilihan Care tidak berlaku untuk paket ini.");
  }
  if (mode === "service" || mode === "care" || mode === "student") {
    if (
      [ownsDomain, hosting, cms, backend].some((value) => value !== undefined)
    ) {
      throw new RangeError("Pilihan tidak sesuai dengan mode ini.");
    }
    return;
  }
  if (
    !["online", "bundle", "infrastructure"].includes(mode) ||
    !hosting ||
    !["none", "compatible", "unverified", "unknown"].includes(hosting) ||
    (hosting !== "unknown" && ownsDomain === undefined) ||
    [ownsDomain, cms, backend].some(
      (value) => value !== undefined && typeof value !== "boolean",
    )
  ) {
    throw new RangeError("Pilihan infrastruktur tidak valid.");
  }
}

function selectCare(input: EstimateInput, service: WebsitePackage) {
  if (input.mode !== "care" && input.mode !== "bundle") return;
  const index = carePlans.findIndex((plan) => plan.id === input.careId);
  if (index < carePlans.findIndex((plan) => plan.id === service.minimumCare)) {
    throw new RangeError(
      "Tingkat Care tidak valid atau di bawah minimum paket.",
    );
  }
  const { months = input.mode === "bundle" ? defaultBundleMonths : 1 } = input;
  if (
    typeof months !== "number" ||
    (input.months !== undefined &&
      !Object.hasOwn(bundleDiscountPercent, input.months))
  ) {
    throw new RangeError("Durasi Care tidak valid.");
  }
  return { ...carePlans[index], months, terms: careTerms };
}

type WebsiteScenario = Estimate & {
  service: WebsitePackage;
  terms: typeof websiteTerms;
  requiredHosting: WebsitePackage["hosting"];
  care?: ReturnType<typeof selectCare>;
};

type PricedScenario = WebsiteScenario &
  PaymentSchedule & { dueAtStart: number; total: number };

const baseEstimate = {
  pricingVersion,
  discount: 0,
  infrastructure: 0,
  prepaidCare: 0,
  annualRenewal: 0,
  monthlyCare: 0,
};

function estimateStudent(serviceId: string) {
  const service = studentPackages.find(({ id }) => id === serviceId);
  if (!service) throw new RangeError("ID Student Pack tidak dikenal.");
  return {
    ...baseEstimate,
    service,
    terms: studentTerms,
    kind: "fixed",
    serviceNet: service.price,
    total: service.price,
    developmentDP: 0,
    dueAtStart: service.price,
    laterPayments: [],
    notes: [studentTerms.payment],
  } satisfies Estimate & {
    service: typeof service;
    terms: typeof studentTerms;
  };
}

function estimateCustom(serviceId: string) {
  const service = customServices.find(({ id }) => id === serviceId);
  if (!service && serviceId !== "custom")
    throw new RangeError("ID layanan tidak dikenal.");
  const common = {
    ...baseEstimate,
    terms: quotationTerms,
    infrastructurePending: true,
    developmentDP: null,
    dueAtStart: null,
    laterPayments: [] as [],
    notes: [quotationTerms.quotation],
  };
  if (!service)
    return {
      ...common,
      service: { id: "custom", name: "Proyek custom" },
      kind: "quote" as const,
      serviceNet: null,
      total: null,
    };
  return {
    ...common,
    service,
    terms: service.id === "pwa-upgrade" ? quotationTerms : customTerms,
    kind: "from" as const,
    serviceNet: service.price,
    total: service.price,
  };
}

type WebsiteResult = WebsiteScenario & { alternative?: WebsiteScenario };
type CustomResult = ReturnType<typeof estimateCustom>;
type StudentResult = ReturnType<typeof estimateStudent>;
type Result = WebsiteResult | CustomResult | StudentResult;

export function estimate(
  input: EstimateInput & { mode: "student" },
): StudentResult;
export function estimate(
  input: EstimateInput & {
    mode: "service";
    serviceId: (typeof customServices)[number]["id"] | "custom";
  },
): CustomResult;
export function estimate(
  input: EstimateInput &
    (
      | { mode: "service"; serviceId: (typeof websitePackages)[number]["id"] }
      | { mode: "online" | "care" | "infrastructure" }
    ),
): PricedScenario & { alternative?: PricedScenario };
export function estimate(
  input: EstimateInput & { mode: "bundle" },
): WebsiteResult;
export function estimate(input: EstimateInput): Result;
export function estimate(input: EstimateInput): Result {
  validateInput(input);
  if (input.mode === "student") return estimateStudent(input.serviceId);
  const service = websitePackages.find(({ id }) => id === input.serviceId);
  if (!service && input.mode === "service")
    return estimateCustom(input.serviceId);
  if (!service) throw new RangeError("ID paket website tidak dikenal.");

  const care = selectCare(input, service);
  const monthlyCare = care?.monthly ?? 0;
  const prepaidCare = monthlyCare * (care?.months ?? 0);
  const standalone = input.mode === "care" || input.mode === "infrastructure";
  const bundle = input.mode === "bundle";
  const percent =
    bundle && promoRatesApproved
      ? bundleDiscountPercent[input.months ?? defaultBundleMonths]
      : 0;
  const discount = Math.round((service.price * percent) / 100);
  const serviceNet = standalone ? 0 : service.price - discount;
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
    const common = {
      service,
      terms: websiteTerms,
      requiredHosting: hostingClass,
      pricingVersion,
      discount,
      infrastructure,
      annualRenewal: infrastructure,
      care,
      monthlyCare,
      prepaidCare,
      notes,
    };
    if (bundle && !promoRatesApproved) {
      notes.push("Minta penawaran paket");
      return {
        ...common,
        kind: "quote",
        serviceNet: null,
        total: null,
        developmentDP: null,
        dueAtStart: null,
        laterPayments: [],
      };
    }
    const schedule = standalone
      ? { developmentDP: 0, laterPayments: [] }
      : developmentPayments(serviceNet);
    const upfront = infrastructure + prepaidCare;
    return {
      ...common,
      kind:
        hosting?.kind === "from" || care?.kind === "from" ? "from" : "fixed",
      serviceNet,
      total: serviceNet + upfront,
      ...schedule,
      dueAtStart: schedule.developmentDP + upfront,
    };
  };

  if (input.mode === "care") return scenario(0, false);
  if (input.mode === "service") {
    return scenario(0, false, "Domain dan hosting terpisah.");
  }

  const domain = input.ownsDomain ? 0 : annualRates.domain;
  if (input.hosting === "unknown") {
    return {
      ...scenario(
        0,
        false,
        "Kepemilikan infrastruktur belum pasti. Biaya domain dan hosting belum dihitung.",
      ),
      alternative: scenario(
        domain,
        true,
        "Simulasi dengan infrastruktur yang diperlukan.",
      ),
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

export function minimumCareQuote(systemId: string) {
  if (systemId === "app") {
    const custom = carePlans.find((plan) => plan.id === "custom");
    if (!custom) throw new RangeError("Care aplikasi belum tersedia.");
    return { system: "aplikasi", plan: custom };
  }
  const website = websitePackages.find((item) => item.id === systemId);
  if (!website) throw new RangeError("Jenis sistem tidak dikenal.");
  const result = estimate({
    mode: "care",
    serviceId: website.id,
    careId: website.minimumCare,
  });
  if (!result.care) throw new RangeError("Pilihan Care tidak valid.");
  return { system: website.name, plan: result.care };
}
