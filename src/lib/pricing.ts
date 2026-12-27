import {
  carePlans,
  careTerms,
  bundleDiscountPercent,
  defaultBundleMonths,
  promoRatesApproved,
} from "@/config/maintenance";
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
  mode: "service" | "bundle" | "care" | "student";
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
  prepaidCare: number;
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

/** The starting price of a group, for "Mulai" labels. */
export function lowestPrice(items: readonly { price: number }[]) {
  return formatRupiah(Math.min(...items.map(({ price }) => price)));
}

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
  const { mode, careId, months } = input;
  if (
    !["service", "care", "bundle", "student"].includes(mode) ||
    Object.keys(input).some(
      (key) => !["mode", "serviceId", "careId", "months"].includes(key),
    )
  ) {
    throw new RangeError("Pilihan paket tidak valid.");
  }
  if (
    mode !== "bundle" &&
    mode !== "care" &&
    (careId !== undefined || months !== undefined)
  ) {
    throw new RangeError("Pilihan Care tidak berlaku untuk paket ini.");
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
  prepaidCare: 0,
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

type CustomResult = ReturnType<typeof estimateCustom>;
type StudentResult = ReturnType<typeof estimateStudent>;
type Result = WebsiteScenario | CustomResult | StudentResult;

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
      | { mode: "care" }
    ),
): PricedScenario;
export function estimate(
  input: EstimateInput & { mode: "bundle" },
): WebsiteScenario;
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
  const standalone = input.mode === "care";
  const bundle = input.mode === "bundle";
  const percent =
    bundle && promoRatesApproved
      ? bundleDiscountPercent[input.months ?? defaultBundleMonths]
      : 0;
  const discount = Math.round((service.price * percent) / 100);
  const serviceNet = standalone ? 0 : service.price - discount;
  const common = {
    ...baseEstimate,
    service,
    terms: websiteTerms,
    requiredHosting: service.hosting,
    discount,
    care,
    monthlyCare,
    prepaidCare,
    notes: standalone
      ? []
      : [
          "hostingNote" in service && service.hostingNote
            ? service.hostingNote
            : websiteTerms.clientHosting,
        ],
  };
  if (bundle && !promoRatesApproved) {
    return {
      ...common,
      notes: [...common.notes, "Minta penawaran paket"],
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
  return {
    ...common,
    kind: care?.kind === "from" ? "from" : "fixed",
    serviceNet,
    total: serviceNet + prepaidCare,
    ...schedule,
    dueAtStart: schedule.developmentDP + prepaidCare,
  };
}
