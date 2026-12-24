import {
  bundleDiscountPercent,
  carePlans,
  defaultBundleMonths,
} from "@/config/maintenance";
import { websitePackages } from "@/config/pricing";
import { estimate, type EstimateInput } from "./pricing";

type CareId = (typeof carePlans)[number]["id"];
export type Months = NonNullable<EstimateInput["months"]>;
export type Website = (typeof websitePackages)[number];

/** One website package with the add-ons a visitor ticked in the order dialog. */
export type Order = {
  serviceId: Website["id"];
  care: boolean;
  careId: CareId;
  months: Months;
};

export function findWebsite(id: string | undefined) {
  return websitePackages.find((item) => item.id === id);
}

export function eligiblePlans(website: Website) {
  return carePlans.slice(
    carePlans.findIndex((plan) => plan.id === website.minimumCare),
  );
}

export function newOrder(website: Website, care = false): Order {
  return {
    serviceId: website.id,
    care,
    careId: website.minimumCare,
    months: defaultBundleMonths,
  };
}

/** Switch packages without keeping a Care choice that no longer fits. */
export function changeWebsite(order: Order, website: Website): Order {
  const careFits = eligiblePlans(website).some(({ id }) => id === order.careId);
  return {
    ...order,
    serviceId: website.id,
    careId: careFits ? order.careId : website.minimumCare,
  };
}

export function orderContext(order: Order) {
  const { serviceId, careId, months } = order;
  return order.care
    ? { type: "bundle" as const, input: { serviceId, careId, months } }
    : { type: "website" as const, serviceId };
}

export function estimateOrder(order: Order) {
  const context = orderContext(order);
  return context.type === "website"
    ? estimate({ mode: "service", serviceId: context.serviceId })
    : estimate({ ...context.input, mode: "bundle" });
}

const orderKey = "vourdev.order.v1";

/** Hands the choices in the order dialog to the brief, within this tab only. */
export function rememberOrder(order: Order) {
  try {
    sessionStorage.setItem(orderKey, JSON.stringify(order));
  } catch {
    /* The brief still opens with the package from its link. */
  }
}

export function rememberedOrder(serviceId: string | undefined): Order | null {
  const website = findWebsite(serviceId);
  if (!website) return null;
  try {
    const order = JSON.parse(sessionStorage.getItem(orderKey) ?? "null");
    return order?.serviceId === website.id &&
      typeof order.care === "boolean" &&
      eligiblePlans(website).some(({ id }) => id === order.careId) &&
      Object.hasOwn(bundleDiscountPercent, order.months)
      ? order
      : null;
  } catch {
    return null;
  }
}
