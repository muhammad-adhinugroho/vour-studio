"use client";
import motion from "@/components/ui/panel.module.css";
import tabs from "@/components/ui/tabs.module.css";
import { track, analyticsHeaders } from "@/lib/analytics";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { choiceRing } from "@/components/ui/control";
import { inlineLink, TextLink } from "@/components/ui/text-link";
import { Input } from "@/components/ui/input";
import {
  briefSchema,
  briefSections,
  briefText,
  chatSummary,
  emptyBrief,
  initialBrief,
  lastStep,
  moodLimit,
  options,
  steps,
  wibDate,
  type Brief,
  type Catalog,
} from "@/lib/brief";
import {
  pricingVersion,
  websitePackages,
  websiteTerms,
  type WebsitePackage,
} from "@/config/pricing";
import { rememberedOrder } from "@/lib/order";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { ChatLink } from "@/components/shared/chat-link";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const draftKey = "vourdev.brief.v2";
const control =
  "action-transition w-full min-w-0 min-h-action rounded-none border-0 border-b border-control-border bg-transparent px-0 pt-1 pb-actions text-body text-text placeholder:text-text/50 placeholder:truncate hover:border-text enabled:hover:border-text aria-invalid:border-error-border";
// A thicker underline marks the active field instead of a ring around it.
const active =
  "outline-hidden focus:border-text focus:shadow-[0_1px_var(--color-text)] aria-invalid:focus:border-error-border aria-invalid:focus:shadow-[0_1px_var(--color-error-border)]";
const chip = `action-transition relative inline-flex min-h-action cursor-pointer items-center rounded-button border border-control-border px-glyph py-2 text-control hover:border-text has-checked:border-action has-disabled:cursor-not-allowed has-disabled:opacity-50 ${choiceRing}`;

// One line on a phone. A wrapped placeholder is cut off at the bottom of a textarea.
const placeholders: Partial<Record<keyof Brief, string>> = {
  brand: "Contoh: Kedai Senja",
  industry: "Contoh: toko kue, klinik gigi",
  area: "Contoh: Bandung dan Cimahi",
  links: "Contoh: instagram.com/usahamu",
  description: "Contoh: kami menjual kue pesanan",
  products: "Contoh: kue ulang tahun, hampers",
  audience: "Contoh: keluarga muda dan kantor",
  edge: "Contoh: bisa pesan mendadak",
  name: "Contoh: Rina Putri",
  whatsapp: "Contoh: 0812 3456 7890",
  email: "Contoh: nama@usahamu.com",
  action: "Contoh: memesan lewat WhatsApp",
  folder: "https://drive.google.com/…",
  reference: "Satu link per baris dan alasannya",
  avoid: "Contoh: warna neon",
  domain: "Contoh: usahamu.com, usahamu.id",
  notes: "Contoh: perlu siap sebelum Juni",
};

type Props = { catalog: Catalog; simulate: boolean };
type Option = { value: string; text?: string };

function plain(values: readonly string[]): Option[] {
  return values.map((value) => ({ value }));
}
function priced(name: string, price?: string) {
  return price ? `${name} (${price.replace(/^Mulai/, "mulai")})` : name;
}

export function BriefForm({ catalog, simulate }: Props) {
  const [draft, setDraft] = useState<ReturnType<typeof initialBrief>>();
  useEffect(() => {
    let stored = null;
    try {
      stored = sessionStorage.getItem(draftKey);
    } catch {
      /* Storage can be disabled. */
    }
    const query = new URLSearchParams(location.search);
    const initial = initialBrief(
      catalog,
      query,
      stored,
      rememberedOrder(query.get("service") ?? undefined),
    );
    queueMicrotask(() => setDraft(initial));
  }, [catalog]);
  if (!draft) return null;
  return <Steps catalog={catalog} simulate={simulate} draft={draft} />;
}

function Stepper({ step }: { step: number }) {
  return (
    <>
      <p className="metadata text-text-secondary">
        Langkah {step + 1} dari {steps.length}
      </p>
      <ol aria-label="Langkah" className="mt-field grid grid-cols-5 gap-label">
        {steps.map(({ title }, index) => (
          <li
            key={title}
            aria-current={index === step ? "step" : undefined}
            className={cn(
              "border-t-2 pt-label text-help",
              index > step
                ? "border-separator text-text-secondary"
                : "border-text text-text",
            )}
          >
            <span className="max-tablet:sr-only">{title}</span>
            {index < step && <span className="sr-only"> selesai</span>}
          </li>
        ))}
      </ol>
    </>
  );
}

function Steps({
  catalog,
  simulate,
  draft,
}: Props & { draft: ReturnType<typeof initialBrief> }) {
  const priceChanged =
    draft.version !== undefined && draft.version !== pricingVersion;
  // Changed prices lead back to the packages, and consent is asked again.
  const [step, setStep] = useState(
    priceChanged ? Math.min(draft.step, 1) : draft.step,
  );
  const [done, setDone] = useState<"simulation" | "sent" | "unconfirmed">();
  const [failure, setFailure] = useState("");
  const [incomplete, setIncomplete] = useState(false);
  const [copied, setCopied] = useState("");
  const [identity, setIdentity] = useState(() => ({
    submissionId: draft.submissionId ?? crypto.randomUUID(),
    context: draft.context,
    source: draft.source,
  }));
  const [revision, setRevision] = useState<{
    version: number;
    services: Catalog["services"];
  }>();
  const trap = useRef<HTMLInputElement>(null);
  const version = revision?.version ?? pricingVersion;
  const title = useRef<HTMLHeadingElement>(null);
  const started = useRef(draft.step > 0);
  function start() {
    if (started.current) return;
    started.current = true;
    track("start_brief", {
      source:
        identity.source === "catalog" || identity.source === "project"
          ? identity.source
          : "contact",
    });
  }
  const submitting = useRef(false);
  const form = useForm({
    defaultValues: priceChanged
      ? { ...draft.values, consent: false }
      : draft.values,
    resolver: zodResolver(briefSchema),
    mode: "onTouched",
  });
  const {
    register,
    trigger,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;
  const values = useWatch({ control: form.control }) as Brief;
  const services = revision?.services ?? catalog.services;
  const service = services.find((s) => s.id === values.service);
  const selected = service?.packages.find((p) => p.id === values.packageId);
  const project = catalog.projects.find((p) => p.slug === values.projectSlug);
  const label = selected
    ? `${service?.name} · ${selected.name}`
    : service?.name;
  const [tomorrow] = useState(() => wibDate(Date.now() + 86_400_000));

  useEffect(() => {
    try {
      if (
        done ||
        (step === 0 && JSON.stringify(values) === JSON.stringify(emptyBrief))
      ) {
        sessionStorage.removeItem(draftKey);
      } else {
        sessionStorage.setItem(
          draftKey,
          JSON.stringify({ values, step, ...identity, version }),
        );
      }
    } catch {
      /* Keep the form usable without browser storage. */
    }
  }, [values, step, done, identity, version]);

  function move(next: number) {
    setStep(next);
    setIncomplete(false);
    setCopied("");
    requestAnimationFrame(() => title.current?.focus());
  }
  function restart() {
    window.history.replaceState(null, "", "/kontak");
    reset(emptyBrief);
    started.current = false;
    submitting.current = false;
    setDone(undefined);
    setFailure("");
    setRevision(undefined);
    setIdentity({
      source: "contact",
      context: "//",
      submissionId: crypto.randomUUID(),
    });
    move(0);
  }
  async function advance() {
    start();
    if (await trigger(steps[step].fields, { shouldFocus: true }))
      move(step + 1);
    else setIncomplete(true);
  }
  function focusError(key: keyof Brief) {
    const next = steps.findIndex(({ fields }) => fields.includes(key));
    if (next < 0) return;
    setStep(next);
    requestAnimationFrame(() => form.setFocus(key));
  }
  async function submit({ service, ...fields }: Brief) {
    if (submitting.current) return;
    submitting.current = true;
    setFailure("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { ...analyticsHeaders(), "Content-Type": "application/json" },
        signal: AbortSignal.timeout(22000),
        body: JSON.stringify({
          ...fields,
          serviceId: service,
          source: identity.source,
          submissionId: identity.submissionId,
          pricingVersion: version,
          companyFax: trap.current?.value,
        }),
      });
      const result = await response.json().catch(() => null);
      if (response.status === 200 && result?.accepted === true) {
        window.history.replaceState(null, "", "/kontak");
        setDone(
          result.simulated
            ? "simulation"
            : result.confirmed === false
              ? "unconfirmed"
              : "sent",
        );
        requestAnimationFrame(() => title.current?.focus());
        return;
      }
      if (response.status === 400) {
        if (result?.field === "pricingVersion") {
          setRevision({
            version: result.pricingVersion,
            services: result.services,
          });
          setValue("consent", false);
          move(1);
          return;
        }
        // The reference only comes from a project link, so a stale one is dropped.
        if (result?.field === "projectSlug") setValue("projectSlug", "");
        else if (result?.field && Object.hasOwn(emptyBrief, result.field)) {
          form.setError(result.field, { message: result.message });
          focusError(result.field);
        }
        setFailure(
          "Periksa kembali isian dan pilihan paket sebelum mengirim ulang.",
        );
      } else if (response.status === 429) {
        setFailure(
          "Tunggu sebentar sebelum mencoba lagi, atau kirim lewat WhatsApp.",
        );
      } else {
        setFailure(
          "Pengiriman belum terkonfirmasi. Isianmu masih tersedia di tab ini. Coba lagi atau kirim lewat WhatsApp.",
        );
      }
    } catch {
      setFailure(
        "Periksa koneksi internetmu. Isianmu masih tersedia. Coba lagi atau kirim lewat WhatsApp.",
      );
    } finally {
      submitting.current = false;
    }
  }

  function describe(name: keyof Brief, hint?: string) {
    const error = errors[name]?.message;
    return {
      error: error && (
        <p id={name + "-error"} className="text-help text-error-text">
          {error}
        </p>
      ),
      hint: hint && (
        <p id={name + "-hint"} className="text-help text-text-secondary">
          {hint}
        </p>
      ),
      aria: {
        "aria-invalid": !!error,
        "aria-describedby":
          [hint && name + "-hint", error && name + "-error"]
            .filter(Boolean)
            .join(" ") || undefined,
      },
    };
  }
  function field(
    name: keyof Brief,
    text: string,
    {
      required,
      half,
      rows,
      choices,
      ...input
    }: {
      required?: boolean;
      half?: boolean;
      rows?: number;
      choices?: string[];
      type?: string;
      min?: string;
      autoComplete?: string;
    } = {},
  ) {
    const about = describe(name);
    // Dates and lists have no placeholder, so their empty text is dimmed.
    const empty = (choices || input.type === "date") && !values[name];
    const props = {
      ...register(name),
      ...about.aria,
      id: name,
      required,
      className: `${control} ${active} ${empty ? "text-text/50" : ""}`,
    };
    return (
      <div
        className={cn(
          "grid min-w-0 content-start gap-label",
          !half && "tablet:col-span-2",
        )}
      >
        <label htmlFor={name} className="text-control">
          {text}
          {required && " *"}
        </label>
        {choices ? (
          <Select {...props}>
            <option value="">Pilih jam</option>
            {choices.map((choice) => (
              <option key={choice}>{choice}</option>
            ))}
          </Select>
        ) : rows ? (
          <textarea
            {...props}
            // Text rests on the underline, like in the single-line fields.
            className={cn(props.className, "content-end")}
            placeholder={placeholders[name]}
            rows={rows}
          />
        ) : (
          <Input {...props} {...input} placeholder={placeholders[name]} />
        )}
        {about.error}
      </div>
    );
  }
  /** One answer slides a marker between pills. Several answers fill each pill. */
  function pills(
    name: keyof Brief,
    text: string,
    choices: Option[],
    {
      required,
      multiple,
      max,
      hint,
      onChange,
    }: {
      required?: boolean;
      multiple?: boolean;
      max?: number;
      hint?: string;
      onChange?: (value: string) => void;
    } = {},
  ) {
    const about = describe(name, hint);
    const registration = register(name, {
      onChange: onChange && ((event) => onChange(event.target.value)),
    });
    const chosen = values[name];
    const full =
      max !== undefined && Array.isArray(chosen) && chosen.length >= max;
    return (
      <fieldset
        {...about.aria}
        role={multiple ? undefined : "radiogroup"}
        aria-required={multiple ? undefined : required}
        className="grid min-w-0 gap-label tablet:col-span-2"
      >
        <legend className="mb-actions text-control">
          {text}
          {required && " *"}
          {max && <span className="text-text-secondary"> (maks. {max})</span>}
        </legend>
        <div
          className={cn("flex flex-wrap gap-actions", !multiple && tabs.pill)}
        >
          {choices.map((choice) => (
            <label
              key={choice.value}
              className={cn(
                chip,
                multiple ? "has-checked:bg-action" : tabs.tab,
              )}
            >
              <input
                {...registration}
                type={multiple ? "checkbox" : "radio"}
                value={choice.value}
                disabled={
                  full &&
                  Array.isArray(chosen) &&
                  !chosen.includes(choice.value)
                }
                className="sr-only"
              />
              {choice.text ?? choice.value}
            </label>
          ))}
        </div>
        {about.hint}
        {about.error}
      </fieldset>
    );
  }

  if (done)
    return (
      <section className="space-y-field">
        <h3 ref={title} tabIndex={-1} className="outline-none">
          {done === "simulation"
            ? "Simulasi selesai"
            : "Brief kamu sudah terkirim."}
        </h3>
        <p>
          {done === "simulation"
            ? "Brief lolos validasi. Tidak ada email yang dikirim."
            : "Kami akan menghubungimu lewat WhatsApp paling lambat satu hari kerja untuk mengonfirmasi jadwal."}
        </p>
        {done === "unconfirmed" && (
          <p>
            Email konfirmasi belum terkirim. Kamu tidak perlu mengirim ulang
            brief.
          </p>
        )}
        <Button variant="white" onClick={restart}>
          Buat brief baru
        </Button>
      </section>
    );

  const sections = briefSections(values, {
    service: label,
    price: selected?.price,
    project: project && `${project.title} · ${project.label}`,
  });
  const chat = buildWhatsAppLink({
    type: "brief",
    service: values.service === "unsure" ? "pilihan layanan" : label,
    project: project && {
      title: project.title,
      label: project.label,
      publishedSlug: project.slug,
    },
    summary: chatSummary(sections),
    approved: values.consent,
  });
  const care = services.find((s) => s.id === "maintenance")?.packages ?? [];

  return (
    <form
      noValidate
      onChange={(event) => {
        start();
        const { name } = event.target as unknown as HTMLInputElement;
        if (errors[name as keyof Brief]) void trigger(name as keyof Brief);
        setIdentity((old) => ({ ...old, submissionId: crypto.randomUUID() }));
      }}
      onSubmit={
        step === lastStep
          ? (event) =>
              void handleSubmit(submit, (invalid) =>
                focusError(Object.keys(invalid)[0] as keyof Brief),
              )(event)
          : (event) => {
              event.preventDefault();
              void advance();
            }
      }
      className="min-w-0 numeric"
    >
      <Stepper step={step} />
      <h3
        ref={title}
        tabIndex={-1}
        className="mt-group scroll-mt-32 outline-none"
      >
        {steps[step].title}
      </h3>
      {step === 0 && (
        <p className="mt-field text-text-secondary">
          Ceritakan usahamu. Kolom bertanda * wajib, sisanya boleh dikosongkan
          atau ditulis “bantu sarankan”.
        </p>
      )}
      {step === 1 && (revision || priceChanged) && (
        <p role="alert" className="mt-field">
          Harga telah berubah. Tinjau kembali paketmu, lalu centang lagi
          persetujuan sebelum mengirim.
        </p>
      )}
      {step === lastStep && (
        <p className="mt-field text-text-secondary">
          Cek sekali lagi. Kalau sudah sesuai, kirim ke WhatsApp vourdev. Kami
          balas dengan konfirmasi jadwal dan tautan Zoom.
        </p>
      )}
      <fieldset
        key={step}
        disabled={isSubmitting}
        className={cn(
          "mt-group grid min-w-0 gap-group tablet:grid-cols-2",
          motion.panel,
        )}
      >
        <legend className="sr-only">{steps[step].title}</legend>
        {step === 0 && (
          <>
            {field("brand", "Nama usaha / brand", {
              required: true,
              half: true,
              autoComplete: "organization",
            })}
            {field("industry", "Bidang usaha", {
              required: true,
              half: true,
            })}
            {field("area", "Kota & area layanan", { half: true })}
            {field("links", "Link Instagram / Maps / marketplace", {
              half: true,
            })}
            {field(
              "description",
              "Ceritakan usahamu dalam 2 sampai 3 kalimat",
              { rows: 3 },
            )}
            {field("products", "Produk / layanan utama", {
              half: true,
              rows: 2,
            })}
            {field("audience", "Siapa pelanggan utamamu?", {
              half: true,
              rows: 2,
            })}
            {field("edge", "Apa yang membuatmu beda dari pesaing?", {
              rows: 2,
            })}
            {field("name", "Nama penanggung jawab", {
              required: true,
              half: true,
              autoComplete: "name",
            })}
            {field("whatsapp", "WhatsApp", {
              required: true,
              half: true,
              type: "tel",
              autoComplete: "tel",
            })}
            {field("email", "Email", {
              half: true,
              type: "email",
              autoComplete: "email",
            })}
          </>
        )}
        {step === 1 && (
          <>
            {pills("goal", "Tujuan utama website", plain(options.goal), {
              required: true,
            })}
            {field(
              "action",
              "Apa satu hal yang kamu ingin pengunjung lakukan di website?",
            )}
            {pills(
              "service",
              "Layanan",
              services.map(({ id, name }) => ({ value: id, text: name })),
              {
                required: true,
                onChange: (id) => {
                  setValue("packageId", "");
                  if (id === "maintenance") setValue("extras", []);
                },
              },
            )}
            {!!service?.packages.length &&
              pills("packageId", "Paket", [
                ...service.packages.map(({ id, name, price }) => ({
                  value: id,
                  text: priced(name, price),
                })),
                { value: "", text: "Belum yakin, minta disarankan" },
              ])}
            <p className="text-help text-text-secondary tablet:col-span-2">
              {(() => {
                const selected: WebsitePackage | undefined =
                  values.service === "website"
                    ? websitePackages.find(
                        (item) => item.id === values.packageId,
                      )
                    : undefined;
                if (selected?.hostingNote) return selected.hostingNote;
                if (values.service === "website" || values.service === "custom")
                  return websiteTerms.clientHosting;
                return null;
              })()}{" "}
              Detail paket ada di{" "}
              <Link href="/#harga" className={inlineLink}>
                daftar harga
              </Link>
              .
            </p>
            {pills("pages", "Halaman yang dibutuhkan", plain(options.pages), {
              multiple: true,
            })}
            {pills("features", "Fitur", plain(options.features), {
              multiple: true,
              hint: "Fitur di luar cakupan paket kami hitung dalam penawaran.",
            })}
          </>
        )}
        {step === 2 && (
          <>
            {pills(
              "assets",
              "Aset yang sudah kamu punya",
              plain(options.assets),
              { multiple: true },
            )}
            {pills("copywriting", "Teks website", plain(options.copywriting), {
              hint: "Penulisan penuh tidak termasuk paket website. Kami hitung dalam penawaran.",
            })}
            {field("folder", "Link folder aset (Google Drive / Dropbox)", {
              type: "url",
            })}
            {field(
              "reference",
              "Website referensi yang kamu suka + alasannya",
              { rows: 3 },
            )}
            {pills("mood", "Kesan yang diinginkan", plain(options.mood), {
              multiple: true,
              max: moodLimit,
            })}
            {field("avoid", "Warna atau gaya yang tidak kamu inginkan")}
          </>
        )}
        {step === 3 && (
          <>
            {pills(
              "infrastructure",
              "Status domain dan hosting yang kamu siapkan sendiri",
              plain(options.infrastructure),
            )}
            {field("domain", "Nama domain yang kamu siapkan")}
            {field("deadline", "Target website online", {
              type: "date",
              min: tomorrow,
            })}
            {values.service !== "maintenance" &&
              pills(
                "extras",
                "Layanan lanjutan yang ingin dibahas (tidak mengikat)",
                care.map(({ name, price }) => ({
                  value: "Care " + name,
                  text: priced("Care " + name, price),
                })),
                { multiple: true },
              )}
            {values.extras.length > 0 &&
              pills("careMonths", "Durasi Care", plain(options.careMonths))}
            <div className="grid gap-group border-y border-separator py-group tablet:col-span-2 tablet:grid-cols-2">
              <div className="tablet:col-span-2">
                <p className="text-control">Jadwal Zoom konsultasi *</p>
                <p className="mt-1 text-help text-text-secondary">
                  Usulkan waktu yang kamu inginkan. Kami konfirmasi lewat
                  WhatsApp beserta tautan Zoom.
                </p>
              </div>
              {field("meetingDate", "Tanggal", {
                required: true,
                half: true,
                type: "date",
                min: tomorrow,
              })}
              {field("meetingTime", "Jam (WIB)", {
                required: true,
                half: true,
                choices: options.meetingTime,
              })}
            </div>
            {field("notes", "Catatan lain", { rows: 2 })}
            <div className="tablet:col-span-2">
              <label className="flex min-h-target cursor-pointer items-start gap-actions">
                <input
                  type="checkbox"
                  className="mt-0.5 size-5 shrink-0 accent-action"
                  required
                  {...register("consent")}
                  {...describe("consent").aria}
                />
                <span>
                  Saya sudah membaca{" "}
                  <a
                    href="/syarat-ketentuan"
                    target="_blank"
                    className={inlineLink}
                  >
                    Syarat & ketentuan
                  </a>{" "}
                  dan{" "}
                  <a
                    href="/kebijakan-privasi"
                    target="_blank"
                    className={inlineLink}
                  >
                    Kebijakan privasi
                  </a>
                  , dan setuju data saya digunakan untuk menanggapi brief ini.
                  Pengerjaan dimulai setelah DP terverifikasi.
                </span>
              </label>
              {describe("consent").error}
            </div>
          </>
        )}
        {step === lastStep && (
          <>
            <input
              hidden
              name="companyFax"
              ref={trap}
              autoComplete="off"
              tabIndex={-1}
            />
            {sections.map(({ step: index, title: name, rows }) => (
              <section
                key={name}
                className="border-t border-separator pt-field tablet:col-span-2"
              >
                <div className="flex items-center justify-between gap-field">
                  <h4 className="font-heading text-package">{name}</h4>
                  <TextLink asChild className="text-link">
                    <button type="button" onClick={() => move(index)}>
                      Ubah<span className="sr-only"> {name}</span>
                    </button>
                  </TextLink>
                </div>
                {rows.length ? (
                  <dl className="mt-label grid gap-label [overflow-wrap:anywhere]">
                    {rows.map((row) => (
                      <div
                        key={row.key}
                        className="grid gap-x-field tablet:grid-cols-[180px_minmax(0,1fr)]"
                      >
                        <dt className="text-text-secondary">{row.label}</dt>
                        <dd className="whitespace-pre-wrap">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="mt-label text-text-secondary">Belum diisi.</p>
                )}
              </section>
            ))}
          </>
        )}
        {failure && (
          <p role="alert" className="text-error-text tablet:col-span-2">
            {failure}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-actions tablet:col-span-2">
          {step === lastStep && (
            <>
              <Button variant="white" asChild>
                <ChatLink chat={chat} target="_blank" rel="noopener">
                  Kirim brief ke WhatsApp
                </ChatLink>
              </Button>
              <Button variant="outline" type="submit" disabled={isSubmitting}>
                {isSubmitting
                  ? "Mengirim brief…"
                  : failure
                    ? "Coba kirim lagi"
                    : "Kirim lewat email"}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  navigator.clipboard.writeText(briefText(sections)).then(
                    () => setCopied("Isi brief disalin."),
                    () => setCopied("Browser menolak akses salin."),
                  );
                }}
              >
                Salin isi brief
              </Button>
            </>
          )}
          {step > 0 && (
            <Button variant="light-gray" onClick={() => move(step - 1)}>
              Kembali
            </Button>
          )}
          {step < lastStep && (
            <Button variant="white" type="submit">
              {step === lastStep - 1 ? "Lihat ringkasan" : "Lanjut"}
            </Button>
          )}
          {incomplete && Object.keys(errors).length > 0 && (
            <p role="alert" className="text-help text-error-text">
              Lengkapi kolom yang ditandai dulu.
            </p>
          )}
          <p role="status" className="text-help text-text-secondary">
            {copied && (
              <>
                <Check aria-hidden size={16} className="me-1 inline" />
                {copied}
              </>
            )}
          </p>
        </div>
        <div className="grid gap-label text-help text-text-secondary tablet:col-span-2">
          {step === lastStep && (
            <p>
              Nomor, email, dan tautan tidak ikut di pesan WhatsApp. Brief belum
              memesan slot proyek.
              {simulate && " Mode simulasi. Tidak ada email yang dikirim."}
            </p>
          )}
          <p>
            Isian tersimpan otomatis di tab ini sampai brief terkirim lewat
            email atau tab ditutup.{" "}
            <button type="button" onClick={restart} className={inlineLink}>
              Kosongkan formulir
            </button>
          </p>
        </div>
      </fieldset>
    </form>
  );
}
