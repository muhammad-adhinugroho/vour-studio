"use client";
import motion from "@/components/ui/panel.module.css";
import { track } from "@/lib/analytics";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { changeGoal, goals, recommend } from "@/lib/consultation";
import styles from "./consultation.module.css";

export function Consultation() {
  const [invalid, setInvalid] = useState(false);
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({ goal: "", answer: "" });
  const goal = goals.find((item) => item.id === answers.goal);
  const current = step === 1 ? answers.goal : answers.answer;
  const result = step === 3 ? recommend(answers) : null;
  const panel = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const previous = useRef(step);
  function edit() {
    setInvalid(false);
    setStep(1);
  }
  useEffect(() => {
    if (previous.current !== step) {
      panel.current?.querySelector<HTMLElement>("legend,h3")?.focus();
      previous.current = step;
    }
  }, [step]);
  return (
    <div className={styles.widget} ref={panel} data-consultation="">
      <p className="metadata mb-field text-text-muted">
        {result ? "Rekomendasi kami" : `Langkah ${step} dari 2`}
      </p>
      <div className="sr-only" role="status" aria-atomic="true">
        {result &&
          (result.costs.length
            ? result.costs
                .map(([label, value]) => label + " " + value)
                .join(". ")
            : result.reason)}
      </div>
      {result ? (
        <div className={motion.panel}>
          <h3 tabIndex={-1}>{result.name}</h3>
          <p className="mt-label">{result.reason}</p>
          {result.costs.length > 0 && (
            <dl className="my-glyph divide-y divide-separator border-y border-separator numeric">
              {result.costs.map(([label, value]) => (
                <div
                  className="flex flex-wrap justify-between gap-label py-actions"
                  key={label}
                >
                  <dt>{label}</dt>
                  <dd className="ms-auto whitespace-nowrap font-semibold">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {result.notes.map((note) => (
            <p
              className="mt-label text-help text-text-muted numeric"
              key={note}
            >
              {note}
            </p>
          ))}
          {result.excluded && (
            <div className="mt-field text-help numeric">
              <h4 className="font-semibold">Di luar paket</h4>
              <ul className="mt-label list-disc space-y-label ps-5 text-text-muted">
                {result.excluded.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-group flex flex-wrap items-start gap-actions">
            <Button variant="secondary" onClick={edit}>
              <ArrowLeft aria-hidden />
              Ubah pilihan
            </Button>
            {result.chat.href ? (
              <Button asChild>
                <a href={result.chat.href}>
                  Konsultasi via WhatsApp <ArrowUpRight aria-hidden />
                </a>
              </Button>
            ) : (
              <details className="min-w-0 flex-1 basis-56">
                <Button asChild>
                  <summary className="list-none [&::-webkit-details-marker]:hidden">
                    <MessageCircle aria-hidden />
                    Pratinjau pesan
                  </summary>
                </Button>
                <p className="mt-field numeric">{result.chat.message}</p>
              </details>
            )}
          </div>
          {result.chat.href && (
            <p className="mt-field text-help text-text-muted">
              Kamu bisa mengubah pesan sebelum mengirimnya di WhatsApp.
            </p>
          )}
        </div>
      ) : (
        <form
          noValidate
          key={step}
          className={motion.panel}
          onSubmit={(event) => {
            event.preventDefault();
            if (!current) {
              setInvalid(true);
              event.currentTarget.querySelector("input")?.focus();
              return;
            }
            if (step === 2) track("complete_consultation");
            setStep(step + 1);
          }}
        >
          <fieldset aria-invalid={invalid} className="min-w-0">
            <legend
              tabIndex={-1}
              className="mb-glyph font-heading text-feature"
            >
              {step === 1 ? "Apa tujuan utamamu?" : goal?.question}
            </legend>
            {invalid && (
              <p
                id="consultation-error"
                role="alert"
                className="mb-field text-error-text"
              >
                Pilih satu jawaban untuk melanjutkan.
              </p>
            )}
            <div className="grid gap-actions desktop:grid-cols-2">
              {(step === 1 ? goals : goal?.choices)?.map(({ id, label }) => {
                const selected = current === id;
                return (
                  <label
                    key={id}
                    className="action-transition flex min-h-action cursor-pointer items-center gap-actions rounded-input border border-control-border px-field py-actions hover:bg-hover-neutral has-checked:border-action has-checked:text-action has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-focus"
                  >
                    <input
                      type="radio"
                      name="pilihan"
                      value={id}
                      checked={selected}
                      aria-describedby={
                        invalid ? "consultation-error" : undefined
                      }
                      required
                      className="sr-only"
                      onChange={() => {
                        if (!started.current) {
                          started.current = true;
                          track("start_consultation");
                        }
                        setInvalid(false);
                        setAnswers(
                          step === 1
                            ? changeGoal(answers, id)
                            : { ...answers, answer: id },
                        );
                      }}
                    />
                    <span
                      aria-hidden
                      className={`grid size-5 shrink-0 place-items-center rounded-full border ${selected ? "border-action bg-action text-text-on-action" : "border-control-border"}`}
                    >
                      {selected && <Check size={16} />}
                    </span>
                    <span className="text-control">{label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <div className="mt-glyph flex flex-wrap gap-actions">
            {step === 2 && (
              <Button variant="secondary" onClick={edit}>
                <ArrowLeft aria-hidden />
                Kembali
              </Button>
            )}
            <Button type="submit">
              Lanjutkan <ArrowRight aria-hidden />
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
