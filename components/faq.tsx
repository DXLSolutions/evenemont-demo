"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs } from "@/lib/content";
import { luxe } from "@/lib/motion";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/icons";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="on-light bg-petal px-5 py-24 text-velvet md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="faq-title" className="font-serif text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.98] tracking-[-0.03em]">
            good questions
          </h2>
          <p className="mt-6 max-w-[32ch] text-lg leading-relaxed text-cocoa">
            Something we did not cover? Ask us on WhatsApp and we will answer the same day.
          </p>
          <a
            href={whatsappLink("Hi Evenemont! I have a question.")}
            target="_blank"
            rel="noreferrer"
            className="btn btn-velvet mt-8"
          >
            <Icon name="whatsapp" className="h-4 w-4" />
            Ask on WhatsApp
          </a>
        </div>

        <ul className="border-t hairline">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.question} className="border-b hairline">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-8 py-7 text-left"
                  >
                    <span className="font-serif text-2xl tracking-[-0.01em] md:text-[1.9rem]">{f.question}</span>
                    <motion.span
                      aria-hidden
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border hairline"
                      animate={{ rotate: isOpen ? 45 : 0, backgroundColor: isOpen ? "#1A0B12" : "rgba(26,11,18,0)", color: isOpen ? "#F4EADF" : "#1A0B12" }}
                      transition={{ duration: 0.6, ease: luxe }}
                    >
                      <Icon name="plus" className="h-4 w-4" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.7, ease: luxe }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[58ch] pb-8 text-lg leading-relaxed text-cocoa">{f.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
