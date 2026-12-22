"use client";
import styles from "./sections.module.css";
import { track, selectPackage } from "@/lib/analytics";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useRef, useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { annualRates } from "@/config/infrastructure";
import {
  bundleDiscountPercent,
  carePlans,
  defaultBundleMonths,
} from "@/config/maintenance";
import { websitePackages } from "@/config/pricing";
import { formatRupiah, type EstimateInput } from "@/lib/pricing";
import {
  buildWhatsAppLink,
  estimatePackage,
  type PackageContext,
} from "@/lib/whatsapp";

const packages = {
  online: [
    "Siap Online",
    "Untuk kamu yang ingin meluncurkan website dengan domain dan hosting.",
  ],
  bundle: [
    "Paket Hemat",
    "Untuk kamu yang ingin website baru sekaligus perawatan rutin.",
  ],
  care: [
    "Maintenance",
    "Untuk kamu yang ingin merawat website yang sudah berjalan.",
  ],
};
type Mode = keyof typeof packages;
type Website = (typeof websitePackages)[number];
type Months = NonNullable<EstimateInput["months"]>;
type Hosting = NonNullable<EstimateInput["hosting"]>;
function eligiblePlans(website: Website) {
  return carePlans.slice(
    carePlans.findIndex((plan) => plan.id === website.minimumCare),
  );
}
const initialWebsite =
  websitePackages.find((item) => item.recommended) ?? websitePackages[0];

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
    <label className="grid min-w-0 gap-label text-help">
      {label}
      <select
        className="min-h-action w-full min-w-0 rounded-input border border-control-border bg-canvas px-field text-control"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {children}
      </select>
    </label>
  );
}

function price(amount: number, minimum = false) {
  return (minimum ? "Mulai " : "") + formatRupiah(amount);
}

function Cost({
  label,
  amount,
  minimum,
}: {
  label: string;
  amount: number;
  minimum?: boolean;
}) {
  return (
    <div className="flex flex-wrap justify-between gap-label">
      <dt>{label}</dt>
      <dd className="ms-auto whitespace-nowrap font-semibold">
        {price(amount, minimum)}
      </dd>
    </div>
  );
}

function totalLabel(hosting: Hosting) {
  if (hosting === "unknown") return "Total tanpa domain dan hosting";
  if (hosting === "unverified")
    return "Total tahun pertama jika hosting sesuai";
  return "Total tahun pertama";
}

function Breakdown({
  result,
  hostingStatus,
  ownsDomain,
}: {
  result: NonNullable<ReturnType<typeof estimatePackage>["alternative"]>;
  hostingStatus: Hosting;
  ownsDomain: boolean;
}) {
  const {
    service,
    care,
    discount,
    infrastructure,
    requiredHosting,
    annualRenewal,
    monthlyCare,
    developmentDP,
    dueAtStart,
    laterPayments,
    total,
    notes,
  } = result;
  const includesHosting = hostingStatus === "none";
  const hosting = annualRates.hosting[requiredHosting];
  const infrastructureLabel = includesHosting
    ? (ownsDomain ? "Hosting " : "Domain + hosting ") + requiredHosting
    : "Domain";

  const minimumHosting = includesHosting && hosting.kind === "from";
  const minimum = result.kind === "from";
  return (
    <div className="grid gap-field border-t border-separator pt-field text-help">
      {notes
        .filter((note) => note !== "Minta penawaran paket")
        .map((note) => (
          <p key={note}>{note}</p>
        ))}
      <dl className="grid gap-label">
        <Cost label="Jasa pembuatan" amount={service.price} />
        {discount > 0 && result.serviceNet !== null && (
          <>
            <Cost label="Diskon jasa" amount={discount} />
            <Cost label="Jasa setelah diskon" amount={result.serviceNet} />
          </>
        )}
        {infrastructure > 0 && (
          <Cost
            label={infrastructureLabel}
            amount={infrastructure}
            minimum={minimumHosting}
          />
        )}
        {care && (
          <Cost
            label={`Care ${care.name} · ${care.months} bulan`}
            amount={result.prepaidCare}
            minimum={care.kind === "from"}
          />
        )}
        {developmentDP !== null && (
          <Cost label="DP jasa" amount={developmentDP} />
        )}
        {dueAtStart !== null && (
          <Cost label="Tagihan awal" amount={dueAtStart} minimum={minimum} />
        )}
        {laterPayments.map((amount, i) => (
          <Cost
            key={i}
            label={
              i === laterPayments.length - 1 ? "Pelunasan" : "Termin kedua"
            }
            amount={amount}
          />
        ))}
        {total !== null && (
          <Cost
            label={totalLabel(hostingStatus)}
            amount={total}
            minimum={minimum}
          />
        )}
      </dl>
      {(annualRenewal > 0 || care) && (
        <dl className="grid gap-label border-t border-separator pt-field">
          {annualRenewal > 0 && (
            <Cost
              label="Perpanjangan per tahun"
              amount={annualRenewal}
              minimum={minimumHosting}
            />
          )}
          {care && (
            <Cost
              label="Care per bulan"
              amount={monthlyCare}
              minimum={care.kind === "from"}
            />
          )}
        </dl>
      )}
    </div>
  );
}

function BundleCard({
  mode,
  interactive,
}: {
  mode: Mode;
  interactive: boolean;
}) {
  const [website, setWebsite] = useState<Website>(
    mode === "care" ? websitePackages[0] : initialWebsite,
  );
  const [hosting, setHosting] = useState<Hosting>("none");
  const [ownsDomain, setOwnsDomain] = useState(false);
  const [careId, setCareId] = useState<(typeof carePlans)[number]["id"]>(
    website.minimumCare,
  );
  const [months, setMonths] = useState<Months>(defaultBundleMonths);
  const [name, audience] = packages[mode];
  const standalone = mode === "care";
  const serviceId = website.id;
  const available = eligiblePlans(website);
  function changeWebsite(id: string) {
    const next = websitePackages.find((item) => item.id === id);
    if (!next) return;
    if (next.hosting !== website.hosting && hosting === "compatible")
      setHosting("unverified");
    if (!eligiblePlans(next).some((plan) => plan.id === careId))
      setCareId(next.minimumCare);
    setWebsite(next);
  }
  const input = { serviceId, ownsDomain, hosting };
  const context: PackageContext = standalone
    ? { type: "maintenance", serviceId, careId }
    : mode === "bundle"
      ? { type: mode, input: { ...input, careId, months } }
      : { type: mode, input };
  const result = estimatePackage(context);
  const { care, total, alternative } = result;
  const chat = buildWhatsAppLink(context);

  const card = useRef<HTMLElement>(null);
  const changed = useRef(false);
  useEffect(() => {
    if (!changed.current) return;
    changed.current = false;
    const params = {
      service_id: serviceId,
      category: mode,
      value: total ?? undefined,
      duration: mode === "bundle" ? months : undefined,
    };
    if (card.current)
      selectPackage(card.current, { ...params, source: "catalog" });
    track("calculate_bundle", params);
  }, [serviceId, mode, total, months, careId, ownsDomain, hosting]);
  const period = standalone ? "Per bulan" : totalLabel(hosting);
  const minimumHosting = annualRates.hosting[website.hosting].kind === "from";
  return (
    <Card className="flex flex-col">
      <article
        ref={card}
        data-mode={mode}
        data-package={serviceId}
        data-price={total}
        className="flex flex-1 flex-col gap-glyph numeric"
      >
        <header>
          <h3 className="text-package">{name}</h3>
          <p className="mt-label text-text-muted">{audience}</p>
        </header>
        <div role="status" aria-atomic="true">
          <span className="sr-only">
            {website.name}.{" "}
            {!standalone &&
              (ownsDomain ? "Sudah punya domain. " : "Tambah domain. ")}
            {!standalone &&
              hosting === "unverified" &&
              "Hosting perlu diperiksa. "}
            {result.infrastructure > 0 &&
              `Infrastruktur ${price(result.infrastructure, hosting === "none" && minimumHosting)}. `}
            {care && `Care ${care.name}. `}
            {!standalone &&
              result.dueAtStart !== null &&
              `Tagihan awal ${price(result.dueAtStart, result.kind === "from")}. `}
          </span>
          {total === null ? (
            <p className="text-package">Minta penawaran paket</p>
          ) : (
            <>
              <p className="min-h-[1lh] text-help text-text-muted">
                {result.kind === "from" && "Mulai"}
              </p>
              <p key={total} className={`price ${styles.price}`}>
                {formatRupiah(total)}
              </p>
              <p className="text-help text-text-muted">{period}</p>
            </>
          )}
          {alternative && (
            <p className="text-help">
              {alternative.total === null
                ? `Infrastruktur dengan hosting baru · ${price(alternative.infrastructure, minimumHosting)}`
                : `Total tahun pertama dengan hosting baru · ${price(alternative.total, alternative.kind === "from")}`}
            </p>
          )}
          {care && !standalone && (
            <p className="text-help">
              Care {care.months} bulan ·{" "}
              {price(result.prepaidCare, care.kind === "from")}
            </p>
          )}
        </div>
        {interactive ? (
          <fieldset
            onChange={() => {
              changed.current = true;
            }}
            className="grid min-w-0 gap-field"
          >
            <legend className="sr-only">Pilihan {name}</legend>
            <Choice
              label="Jenis website"
              value={serviceId}
              onChange={changeWebsite}
            >
              {websitePackages.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </Choice>
            {!standalone && (
              <>
                <Choice
                  label="Domain"
                  value={ownsDomain ? "owned" : "new"}
                  onChange={(value) => setOwnsDomain(value === "owned")}
                >
                  <option value="new">Tambahkan domain</option>
                  <option value="owned">Sudah punya domain</option>
                </Choice>
                <Choice
                  label={`Hosting ${website.hosting}`}
                  value={hosting}
                  onChange={(value) => setHosting(value as Hosting)}
                >
                  <option value="none">Tambahkan hosting</option>
                  <option value="compatible">Sudah punya dan sesuai</option>
                  <option value="unverified">Perlu diperiksa</option>
                  <option value="unknown">Belum tahu</option>
                </Choice>
              </>
            )}
            {care && (
              <Choice
                label={`Care (minimal ${available[0].name})`}
                value={careId}
                onChange={(value) => setCareId(value as typeof careId)}
              >
                {available.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.name}
                  </option>
                ))}
              </Choice>
            )}
            {mode === "bundle" && (
              <Choice
                label="Durasi Care"
                value={months}
                onChange={(value) => setMonths(Number(value) as Months)}
              >
                {Object.keys(bundleDiscountPercent).map((duration) => (
                  <option key={duration} value={duration}>
                    {duration} bulan
                  </option>
                ))}
              </Choice>
            )}
          </fieldset>
        ) : (
          <p>
            {website.name}
            {care && ` · Care ${care.name}`}
          </p>
        )}
        {!standalone && (
          <p className="text-help text-text-muted">
            {website.workingDays.join("–")} hari kerja · Garansi{" "}
            {website.warrantyDays} hari kalender
          </p>
        )}
        {standalone ? (
          <p className="text-help">
            Bayar penuh di awal untuk satu bulan perawatan. Jasa pembuatan,
            domain dan hosting terpisah.
          </p>
        ) : (
          <details open>
            <summary className="min-h-action cursor-pointer text-control">
              Rincian biaya
            </summary>
            <Breakdown
              result={result}
              hostingStatus={hosting}
              ownsDomain={ownsDomain}
            />
            {alternative && (
              <Breakdown
                result={alternative}
                hostingStatus="none"
                ownsDomain={ownsDomain}
              />
            )}
          </details>
        )}
        {!standalone && (
          <p className="text-help">
            {total === null
              ? "Besaran DP dan termin mengikuti penawaran."
              : "DP jasa dibayar di awal."}{" "}
            {care
              ? "Infrastruktur dan Care yang dipilih dibayar penuh di muka."
              : "Biaya domain dan hosting baru dibayar penuh di muka."}
          </p>
        )}
        {care && (
          <details className="text-help">
            <summary className="min-h-action cursor-pointer text-control">
              Cakupan Care {care.name}
            </summary>
            <ul className="list-disc space-y-label ps-5">
              {care.included.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            {care.terms.map((text) => (
              <p key={text} className="mt-field">
                {text}
              </p>
            ))}
          </details>
        )}
        <div className="mt-auto">
          {chat.href ? (
            <>
              <p className="mb-field text-help">
                Kamu bisa mengubah pesan sebelum mengirimnya di WhatsApp.
              </p>
              <Button variant="secondary" asChild className="w-full">
                <a href={chat.href}>
                  Bahas paket di WhatsApp
                  <span className="sr-only"> {name}</span>
                  <ArrowUpRight aria-hidden />
                </a>
              </Button>
            </>
          ) : (
            <details>
              <Button variant="secondary" asChild className="w-full">
                <summary className="list-none [&::-webkit-details-marker]:hidden">
                  <MessageCircle aria-hidden />
                  Pratinjau pesan<span className="sr-only"> {name}</span>
                </summary>
              </Button>
              <p className="mt-field">{chat.message}</p>
            </details>
          )}
        </div>
      </article>
    </Card>
  );
}

export function BundlingCatalog({
  interactive = false,
}: {
  interactive?: boolean;
}) {
  return (
    <div className="grid gap-gutter tablet:grid-cols-2 desktop:grid-cols-3">
      <BundleCard mode="online" interactive={interactive} />
      <BundleCard mode="bundle" interactive={interactive} />
      <BundleCard mode="care" interactive={interactive} />
    </div>
  );
}
