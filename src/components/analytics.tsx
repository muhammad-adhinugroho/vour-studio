"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { track, selectPackage } from "@/lib/analytics";
import type { BrowserEvent } from "@/lib/analytics-event";

type Params = BrowserEvent["params"];

export function Analytics() {
  const path = usePathname();
  const previous = useRef<string>(null);
  useEffect(() => {
    const project = document.querySelector<HTMLElement>("[data-project-slug]");
    const category = project?.dataset.service as Params["category"];
    const student = path === "/student-pack";
    if (previous.current !== path) {
      previous.current = path;
      if (project) track("view_project", { category });
      if (student) track("view_student_pack");
    }
    const pricing = document.getElementById("harga");
    const observer =
      pricing &&
      new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          track("view_pricing");
          observer?.disconnect();
        }
      });
    if (pricing) observer?.observe(pricing);

    function click(e: MouseEvent) {
      if (!(e.target instanceof Element)) return;
      const target = e.target.closest<HTMLElement>("a,button,summary");
      if (!target) return;
      const chat = target.matches('a[href^="https://wa.me/"]');
      const pkg = target.closest<HTMLElement>("[data-package]");
      const source = project
        ? "project"
        : student
          ? "student"
          : pkg
            ? "catalog"
            : target.closest("[data-consultation]")
              ? "consultation"
              : target.closest("form")
                ? "brief"
                : path === "/kontak"
                  ? "contact"
                  : path === "/"
                    ? "home"
                    : "other";
      const params: Params = {
        source,
        category: category ?? (pkg?.dataset.mode as Params["category"]),
        service_id: pkg?.dataset.package as Params["service_id"],
        value: pkg?.dataset.price ? Number(pkg.dataset.price) : undefined,
      };
      // The order dialog continues a choice that its card already reported.
      if (
        pkg &&
        !pkg.matches("[data-order-dialog]") &&
        (chat ||
          (target.matches("summary") && !target.closest("details")?.open) ||
          target.matches(
            '[aria-haspopup="dialog"],a[href^="/kontak?service="]',
          ))
      )
        selectPackage(pkg, params);
      if (
        project &&
        (target.matches('a[href^="/kontak?project="]') ||
          (chat && project.contains(target)))
      )
        track("click_project_cta", params);
      if (chat) track("click_whatsapp", params);
    }
    document.addEventListener("click", click, true);
    return () => {
      observer?.disconnect();
      document.removeEventListener("click", click, true);
    };
  }, [path]);
  return null;
}
