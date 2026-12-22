"use client";

import { useRef, useState } from "react";
import { ChatLink } from "@/components/shared/chat-link";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { choiceRing } from "@/components/ui/control";
import tabs from "@/components/ui/tabs.module.css";
import { defaultNeed, needs, recommend } from "@/lib/consultation";
import { cn } from "@/lib/utils";

const choice = `action-transition inline-flex min-h-target cursor-pointer items-center justify-center text-body has-checked:text-text-on-action ${choiceRing}`;

export function Consultation() {
  const [need, setNeed] = useState(defaultNeed);
  const started = useRef(false);
  const completed = useRef(false);
  const { name, price, detail, chat } = recommend(need);

  return (
    <div
      data-consultation=""
      className="rounded-card border border-separator p-card"
      onChange={() => {
        if (started.current) return;
        started.current = true;
        track("start_consultation");
      }}
    >
      <h2 className="text-feature">
        Website atau aplikasi seperti apa yang kamu butuhkan?
      </h2>
      <fieldset className="mt-glyph min-w-0 [@media(scripting:none)]:hidden">
        <legend className="sr-only">Pilih layanan</legend>
        <div className={cn("flex flex-wrap gap-label", tabs.pill, tabs.round)}>
          {needs.map((item) => (
            <label
              key={item.id}
              className={cn(
                choice,
                "rounded-full border border-control-border px-3 max-tablet:text-help tablet:px-5 hover:border-action has-checked:border-action",
                tabs.tab,
              )}
            >
              <input
                type="radio"
                name="kebutuhan"
                className="sr-only"
                checked={need === item.id}
                onChange={() => setNeed(item.id)}
              />
              {item.name}
            </label>
          ))}
        </div>
      </fieldset>
      <div
        id="kontak"
        tabIndex={-1}
        className="mt-group flex flex-wrap items-center justify-between gap-glyph border-t border-separator pt-glyph"
      >
        <div
          role="status"
          className="min-w-0 flex-1 basis-72 numeric [@media(scripting:none)]:hidden"
        >
          <p className="text-control text-text-secondary">
            Rekomendasi:{" "}
            <strong className="font-semibold text-text">
              {name}
              {price && `, ${price}`}
            </strong>
          </p>
          <p className="mt-1 text-help text-text-secondary">{detail}</p>
        </div>
        <noscript>
          <p className="max-w-description">
            Bandingkan paketnya di{" "}
            <a className="underline" href="#harga">
              daftar harga
            </a>{" "}
            atau hubungi kami untuk saran.
          </p>
        </noscript>
        <div
          onClickCapture={() => {
            if (completed.current) return;
            completed.current = true;
            track("complete_consultation");
          }}
        >
          <Button variant="blue" asChild>
            <ChatLink chat={chat}>
              Konsultasi gratis<span className="sr-only"> via WhatsApp</span>
            </ChatLink>
          </Button>
        </div>
      </div>
    </div>
  );
}
