"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/icons";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-paper-2">
      <div className="container grid gap-[var(--space-2xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
        <div data-reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2 id="faq-title">Anything else?</h2>
            <p className="lead mt-[var(--space-lg)] text-muted">Something we did not cover? Ask us on WhatsApp and we will answer the same day.</p>
            <a href={whatsappLink("Hi Evenemont! I have a question.")} target="_blank" rel="noreferrer" className="btn btn-line mt-[var(--space-xl)]">
              <Icon name="whatsapp" className="h-4 w-4" />
              Ask on WhatsApp
            </a>
          </div>
        </div>

        <ul className="rule-head lg:col-span-7 lg:col-start-6">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.question} className="border-b border-rule">
                <h3 className="max-w-none">
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-[var(--space-lg)] py-[var(--space-lg)] text-left"
                  >
                    <span className="text-[clamp(1.3rem,1.8vw,1.7rem)] tracking-[-0.015em]">{f.question}</span>
                    <span
                      aria-hidden
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,color,border-color] duration-[420ms] ease-[var(--ease-out)] ${
                        isOpen ? "rotate-45 border-ink bg-ink text-paper" : "border-ink/30 text-ink"
                      }`}
                    >
                      <Icon name="plus" className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} data-open={isOpen} inert={!isOpen} className="disclosure">
                  <div>
                    <p className="max-w-[58ch] pb-[var(--space-lg)] text-ink-2">{f.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
