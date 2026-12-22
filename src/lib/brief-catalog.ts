import "server-only";
import { estimate, formatRupiah, type Estimate } from "./pricing";
import {
  customServices,
  studentPackages,
  websitePackages,
} from "@/config/pricing";
import { carePlans } from "@/config/maintenance";
import { projectKinds } from "@/lib/project-kinds";
import { publishedProjects } from "@/lib/projects";

export function priceLabel(result: Estimate) {
  return result.total === null
    ? "Menunggu penawaran"
    : (result.kind === "from" ? "Mulai " : "") + formatRupiah(result.total);
}
function option({ id, name }: { id: string; name: string }) {
  const mode = studentPackages.some((p) => p.id === id) ? "student" : "service";
  return { id, name, price: priceLabel(estimate({ serviceId: id, mode })) };
}
export function briefCatalog() {
  const services = [
    { id: "website", name: "Website", packages: websitePackages.map(option) },
    {
      id: "custom",
      name: "Website custom dan aplikasi",
      packages: customServices.map(option),
    },
    {
      id: "maintenance",
      name: "Maintenance",
      packages: carePlans.map(({ id, name, monthly, kind }) => ({
        id,
        name,
        price:
          (kind === "from" ? "Mulai " : "") +
          formatRupiah(monthly) +
          " per bulan",
      })),
    },
    {
      id: "student",
      name: "Student Pack",
      packages: studentPackages.map(option),
    },
    { id: "unsure", name: "Belum yakin", packages: [] },
  ];
  const projects = publishedProjects().map(
    ({ slug, title, kind, service }) => ({
      label: projectKinds[kind],
      slug,
      title,
      service,
    }),
  );
  return { services, projects };
}
