"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { faqs } from "@/lib/content";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" className="bg-cream px-5 py-24 md:px-10 md:py-36 lg:py-44">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
            <span className="mr-3 inline-block h-[5px] w-[5px] translate-y-[-2px] rounded-full bg-cherry align-middle" aria-hidden />
            FAQ
          </p>
          <h2 className="mt-6 font-serif text-[clamp(48px,7.2vw,124px)] leading-[0.86] tracking-[-0.04em] text-cocoa">
            The little
            <br />
            <span className="italic text-cherry">details.</span>
          </h2>
          <p className="mt-8 max-w-[340px] text-[15px] leading-[1.9] text-muted">
            A few things people usually ask. If yours isn’t here, WhatsApp us — we’re nice.
          </p>
        </div>

        <div className="border-t hairline">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question} className="border-b hairline">
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-6 py-6 text-left md:py-7"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-button-${i}`}
                >
                  <span className="font-serif text-[24px] leading-[1.15] tracking-[-0.01em] text-cocoa md:text-[32px]">
                    {faq.question}
                  </span>
                  <span aria-hidden className="relative mt-1 flex h-6 w-6 shrink-0 items-center justify-center text-cocoa">
                    <span className="absolute h-px w-4 bg-current" />
                    <motion.span
                      className="absolute h-4 w-px bg-current"
                      animate={{ scaleY: isOpen ? 0 : 1, opacity: isOpen ? 0 : 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[580px] pb-8 pr-4 text-[15px] leading-[1.9] text-muted md:pr-10">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
