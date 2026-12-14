"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/icons";
import { SectionHead } from "@/components/section-head";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="shell">
        <SectionHead
          id="faq-title"
          eyebrow="FAQ"
          title={
            <>
              Questions, <span className="accent">answered.</span>
            </>
          }
        />

        <ul data-reveal className="mx-auto mt-14 max-w-[48rem] space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li
                key={f.question}
                className={`rounded-[var(--radius-md)] border transition-[background-color,border-color] duration-500 ${
                  isOpen ? "border-gold/25 bg-surface-2" : "border-line bg-surface hover:border-line-2"
                }`}
              >
                <h3 className="text-[1rem] font-normal tracking-normal">
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 px-6 py-5 text-left sm:px-7"
                  >
                    <span className="font-display text-[1.125rem] font-semibold tracking-[-0.025em] text-cream">{f.question}</span>
                    <span
                      aria-hidden
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-[transform,background-color,color] duration-500 ease-[var(--ease-out)] ${
                        isOpen ? "rotate-45 bg-gold text-on-gold" : "bg-surface-3 text-cream"
                      }`}
                    >
                      <Icon name="plus" className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} data-open={isOpen} inert={!isOpen} className="disclosure">
                  <div>
                    <p className="max-w-[60ch] px-6 pb-6 text-muted sm:px-7">{f.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <p data-reveal className="mt-10 text-center text-muted">
          Something else?{" "}
          <a href={whatsappLink("Hi Evenemont! I have a question.")} target="_blank" rel="noreferrer" className="link font-semibold text-gold">
            Ask us on WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
