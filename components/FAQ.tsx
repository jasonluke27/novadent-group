"use client";

import { useState } from "react";
import { Icon } from "./Icon";

// Accessible accordion: each trigger is a button controlling a labelled region.
export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-gold/20 border-y border-gold/20">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q}>
            <h3>
              <button type="button" id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center justify-between gap-6 py-7 text-left font-heading text-lg font-semibold tracking-tight transition-colors duration-300 hover:text-gold-bright sm:text-xl ${isOpen ? "text-gold" : ""}`}>
                {it.q}
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/60 text-gold transition-all duration-500 ease-out-soft ${isOpen ? "gold-metal rotate-45 !text-ink" : ""}`}>
                  <Icon name="plus" className="h-4 w-4" strokeWidth={2} />
                </span>
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-soft ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-7 text-lg text-ivory/85">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
