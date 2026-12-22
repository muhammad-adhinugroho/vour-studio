"use client";
import { track } from "@/lib/analytics";

import * as Tabs from "@radix-ui/react-tabs";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BundlingCatalog } from "./bundling-catalog";
import motion from "@/components/ui/panel.module.css";
import styles from "./pricing-tabs.module.css";

const tabs = [
  ["website", "Paket Website"],
  ["custom", "Website Custom & Aplikasi"],
  ["bundling", "Bundling & Maintenance"],
] as const;

export function PricingTabs({
  children,
  custom,
}: {
  children: ReactNode;
  custom: ReactNode;
}) {
  const [active, setActive] = useState<string | null>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function restore() {
      const value = new URLSearchParams(location.search).get("tab");
      setActive(tabs.find(([id]) => id === value)?.[0] ?? "website");
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  useEffect(() => {
    const track = list.current;
    const tab = track?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!track || !tab) return;
    track.scrollLeft = tab.offsetLeft;
  }, [active]);

  function select(value: string) {
    const category = tabs.find(([id]) => id === value)?.[0];
    const url = new URL(location.href);
    url.searchParams.set("tab", value);
    url.hash = "harga";
    if (url.href !== location.href) {
      history.pushState(null, "", url);
      if (category && value !== active)
        track("change_pricing_tab", { category });
    }
    setActive(value);
  }

  return (
    <Tabs.Root value={active ?? "website"} onValueChange={select}>
      <Tabs.List
        ref={list}
        aria-label="Kategori layanan"
        className={`${styles.list} relative flex gap-glyph overflow-x-auto border-b border-separator`}
      >
        {tabs.map(([id, label]) => (
          <Tabs.Trigger
            key={id}
            value={id}
            className="group min-h-action shrink-0 cursor-pointer text-start text-control text-text-muted focus-visible:-outline-offset-4 data-[state=active]:text-text"
          >
            <span className="inline-block border-b-[3px] border-transparent py-actions group-data-[state=active]:border-action">
              {label}
            </span>
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <Tabs.Content value="website" className={`mt-group ${motion.panel}`}>
        {children}
      </Tabs.Content>
      <Tabs.Content value="custom" className={`mt-group ${motion.panel}`}>
        {custom}
      </Tabs.Content>
      <Tabs.Content
        value="bundling"
        className={`mt-group ${motion.panel}`}
        forceMount
        hidden={active !== "bundling"}
      >
        {active !== null && <BundlingCatalog interactive />}
      </Tabs.Content>
      {active === null && (
        <>
          <details className="mt-group">
            <summary className="min-h-action cursor-pointer text-control">
              Website Custom &amp; Aplikasi
            </summary>
            {custom}
          </details>
          <details className="mt-group">
            <summary className="min-h-action cursor-pointer text-control">
              Bundling &amp; Maintenance
            </summary>
            <BundlingCatalog />
          </details>
        </>
      )}
    </Tabs.Root>
  );
}
