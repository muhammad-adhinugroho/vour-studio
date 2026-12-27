"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { ChatLink } from "@/components/shared/chat-link";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Select } from "@/components/ui/select";
import { bundleDiscountPercent } from "@/config/maintenance";
import { websitePackages, websiteTerms } from "@/config/pricing";
import { track } from "@/lib/analytics";
import {
  changeWebsite,
  eligiblePlans,
  estimateOrder,
  findWebsite,
  newOrder,
  orderContext,
  rememberOrder,
  type Months,
  type Order,
} from "@/lib/order";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { CostBreakdown, price } from "./cost-breakdown";
import { cn } from "@/lib/utils";

function Choice({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <label className="grid min-w-0 content-start gap-label text-help">
      {label}
      <Select value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </Select>
    </label>
  );
}

function Addon({
  title,
  description,
  amount,
  period,
  checked,
  onChange,
  children,
}: {
  title: string;
  description: string;
  amount: string;
  period: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
}) {
  return (
    <li
      className={cn(
        "action-transition rounded-card border",
        checked
          ? "border-action bg-surface-tint"
          : "border-separator-hover hover:border-action",
      )}
    >
      <label className="flex cursor-pointer items-center gap-field p-field tablet:px-glyph">
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="size-5 shrink-0 cursor-pointer accent-action"
        />
        <span className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-field gap-y-label">
          <span className="min-w-0 flex-1 basis-48">
            <span className="block text-control font-semibold">{title}</span>
            <span className="mt-1 block text-help text-text-secondary">
              {description}
            </span>
          </span>
          <span className="whitespace-nowrap text-link numeric">
            <strong className="text-control font-semibold">{amount}</strong>
            <span className="text-help text-text-secondary">{period}</span>
          </span>
        </span>
      </label>
      {checked && (
        <div className="grid gap-field px-field pb-field tablet:grid-cols-2 tablet:ps-15 tablet:pe-glyph tablet:pb-glyph">
          {children}
        </div>
      )}
    </li>
  );
}

const legacyTabs: Record<string, string> = {
  custom: "harga-custom",
  bundling: "paket-hemat",
};

/** One headline number in the footer. The scrolling body itemizes it. */
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-help text-text-secondary">{label}</dt>
      <dd className="mt-0.5 text-question font-semibold text-link">{value}</dd>
    </div>
  );
}

/**
 * Turns every `a[data-order]` inside into a step that offers add-ons first.
 * Before hydration the same links lead straight to WhatsApp.
 */
export function OrderArea({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [order, setOrder] = useState<Order>(() => newOrder(websitePackages[0]));
  // Offers without a fixed package let the visitor pick the website here.
  const [choosing, setChoosing] = useState(false);

  // Links shared before the catalog became one page still find their section.
  useEffect(() => {
    const tab = new URLSearchParams(location.search).get("tab");
    if (tab && location.hash === "#harga")
      document.getElementById(legacyTabs[tab])?.scrollIntoView();
  }, []);

  function open(event: MouseEvent<HTMLDivElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    const link = (event.target as Element).closest<HTMLElement>("[data-order]");
    const website = findWebsite(link?.dataset.order);
    if (!link || !website || !dialog.current?.showModal) return;
    event.preventDefault();
    setOrder(newOrder(website, link.dataset.care !== undefined));
    setChoosing(link.dataset.choose !== undefined);
    // From a details dialog, focus returns to the button that opened it.
    const details = link.closest("dialog");
    if (details) details.close();
    else link.focus({ preventScroll: true });
    dialog.current.showModal();
  }

  const website = findWebsite(order.serviceId)!;
  const plans = eligiblePlans(website);
  const plan = plans.find(({ id }) => id === order.careId)!;
  const result = estimateOrder(order);
  const chat = buildWhatsAppLink(orderContext(order));

  const minimum = result.kind === "from";
  const totals: [string, string][] = [
    [
      order.care ? "Total paket" : "Total jasa",
      result.total === null
        ? "Menunggu penawaran"
        : price(result.total, minimum),
    ],
  ];
  if (result.dueAtStart !== null)
    totals.push(["Dibayar di awal", price(result.dueAtStart, minimum)]);

  function change(part: Partial<Order>) {
    const next = { ...order, ...part };
    setOrder(next);
    track("calculate_bundle", {
      service_id: next.serviceId,
      category: next.care ? "bundle" : "website",
      value: estimateOrder(next).total ?? undefined,
      duration: next.care ? next.months : undefined,
    });
  }

  return (
    <div onClick={open}>
      {children}
      <Dialog
        id={id}
        ref={dialog}
        eyebrow={`Paket ${website.name}, ${price(website.price)}`}
        title="Rincian pesanan"
        closeLabel="Tutup pilihan perawatan"
        data-order-dialog=""
        data-package={order.serviceId}
        data-price={result.total ?? undefined}
        footer={
          <>
            <div role="status" aria-atomic="true">
              <dl className="flex flex-wrap gap-x-group gap-y-actions numeric">
                {totals.map(([label, value]) => (
                  <Stat key={label} label={label} value={value} />
                ))}
              </dl>
            </div>
            <div className="mt-field flex flex-wrap gap-actions">
              <Button asChild variant="blue" className="flex-1 basis-56">
                <ChatLink chat={chat}>Lanjut pesan lewat WhatsApp</ChatLink>
              </Button>
              <Button asChild variant="light-gray" className="flex-1 basis-56">
                <a
                  href={`/kontak?service=${order.serviceId}`}
                  onClick={() => rememberOrder(order)}
                >
                  Isi brief dulu
                </a>
              </Button>
            </div>
          </>
        }
      >
        {choosing && (
          <div className="mb-field">
            <Choice
              label="Jenis website"
              value={order.serviceId}
              onChange={(id) =>
                change(changeWebsite(order, findWebsite(id) ?? website))
              }
            >
              {websitePackages.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} · {price(item.price)}
                </option>
              ))}
            </Choice>
          </div>
        )}
        <ul role="list" className="grid gap-actions">
          <Addon
            title="Perawatan Care"
            description="Pemantauan, backup, dan pembaruan konten setelah website meluncur."
            amount={price(plan.monthly, plan.kind === "from")}
            period="/bulan"
            checked={order.care}
            onChange={(care) => change({ care })}
          >
            <Choice
              label={`Tingkat Care (minimal ${plans[0].name})`}
              value={order.careId}
              onChange={(value) => change({ careId: value as Order["careId"] })}
            >
              {plans.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} · {price(item.monthly, item.kind === "from")}
                </option>
              ))}
            </Choice>
            <Choice
              label="Durasi Care"
              value={order.months}
              onChange={(value) => change({ months: Number(value) as Months })}
            >
              {Object.keys(bundleDiscountPercent).map((months) => (
                <option key={months} value={months}>
                  {months} bulan
                </option>
              ))}
            </Choice>
          </Addon>
        </ul>
        <section className="mt-glyph">
          <h3 className="text-question">Rincian biaya</h3>
          <div className="mt-actions rounded-card bg-surface p-field text-help tablet:px-glyph">
            <CostBreakdown result={result} />
          </div>
          <p className="mt-actions text-help text-text-secondary">
            {"hostingNote" in website && website.hostingNote
              ? website.hostingNote
              : websiteTerms.clientHosting}{" "}
            {result.total === null
              ? "Kami mengirim harga paket, DP, dan termin lewat penawaran."
              : "Estimasi awal. Kami mengonfirmasi harga setelah melihat kebutuhanmu."}
          </p>
        </section>
      </Dialog>
    </div>
  );
}
