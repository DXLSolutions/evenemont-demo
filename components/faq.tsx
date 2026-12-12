"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs, palette } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";
import { Sticker } from "@/components/sticker";

const openColors = [
  palette.butter,
  palette.lilac,
  palette.mint,
  palette.sky,
  "#FFC2DC",
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2
            id="faq-title"
            className="font-display text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.035em]"
          >
            Good questions
          </h2>
          <p className="mt-6 max-w-[30ch] text-lg leading-relaxed text-plum-soft">
            Something we did not cover? Ask us on WhatsApp and we will answer
            the same day.
          </p>
          <a
            href={whatsappLink("Hi Evenemont! I have a question.")}
            target="_blank"
            rel="noreferrer"
            className="btn btn-milk mt-8"
          >
            Ask on WhatsApp
          </a>
          <Sticker
            kind="sparkle"
            fill={palette.bubblegum}
            className="spin-slow mt-12 hidden h-16 w-16 lg:block"
          />
        </div>

        <ul className="space-y-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.question}>
                <motion.div
                  className="overflow-hidden rounded-[24px] border-2 border-plum"
                  animate={{
                    backgroundColor: isOpen
                      ? openColors[i % openColors.length]
                      : palette.milk,
                    boxShadow: isOpen
                      ? "6px 6px 0 #2A0F3D"
                      : "0px 0px 0 #2A0F3D",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left md:px-8 md:py-6"
                    >
                      <span className="font-display text-xl font-semibold tracking-[-0.01em] md:text-2xl">
                        {f.question}
                      </span>
                      <motion.span
                        aria-hidden
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-plum bg-milk text-2xl font-bold leading-none"
                        animate={{ rotate: isOpen ? 135 : 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 16,
                        }}
                      >
                        +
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
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <p className="max-w-[60ch] px-6 pb-6 text-lg leading-relaxed md:px-8 md:pb-8">
                          {f.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
