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

export function estimate(input: EstimateInput) {
  if (
    input.mode !== "service" ||
    input.ownsDomain !== undefined ||
    input.hosting !== undefined ||
    input.careId !== undefined ||
    input.months !== undefined
  ) {
    throw new RangeError("Pilihan tidak sesuai dengan mode Website Only.");
  }
  const service = websitePackages.find(({ id }) => id === input.serviceId);
  if (!service) throw new RangeError("ID paket website tidak dikenal.");

  const serviceNet = service.price;
  const schedule = developmentPayments(serviceNet);
  return {
    service,
    terms: websiteTerms,
    pricingVersion,
    kind: "fixed",
    serviceNet,
    discount: 0,
    infrastructure: 0,
    prepaidCare: 0,
    total: serviceNet,
    ...schedule,
    dueAtStart: schedule.developmentDP,
    annualRenewal: 0,
    monthlyCare: 0,
    notes: ["Domain dan hosting terpisah."],
  } satisfies Estimate & {
    service: WebsitePackage;
    terms: typeof websiteTerms;
  };
}
