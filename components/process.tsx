"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { processSteps } from "@/lib/content";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.5"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" ref={ref} className="bg-blush px-5 py-24 md:px-10 md:py-36 lg:py-44">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 border-b border-[rgba(43,27,24,0.15)] pb-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
              <span className="mr-3 inline-block h-[5px] w-[5px] translate-y-[-2px] rounded-full bg-cherry align-middle" aria-hidden />
              How it works
            </p>
            <h2 className="mt-6 font-serif text-[clamp(48px,7.2vw,124px)] leading-[0.86] tracking-[-0.04em] text-cocoa">
              Easy for you. <span className="italic text-cherry">Obsessive</span> for us.
            </h2>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-[28px] top-8 bottom-8 w-px md:left-0 md:right-0 md:top-[44px] md:bottom-auto md:h-px md:w-auto" aria-hidden>
            <div className="absolute inset-0 border-l border-dashed border-[rgba(43,27,24,0.25)] md:border-l-0 md:border-t" />
            {!reduceMotion ? (
              <>
                <motion.div className="absolute inset-0 hidden origin-left border-t border-cherry md:block" style={{ scaleX: lineScale }} />
                <motion.div className="absolute inset-0 origin-top border-l border-cherry md:hidden" style={{ scaleY: lineScale }} />
              </>
            ) : (
              <div className="absolute inset-0 border-l border-cherry md:border-l-0 md:border-t" />
            )}
          </div>

          <ol className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-10">
            {processSteps.map((step, i) => (
              <motion.li
                key={step.number}
                className="relative pl-20 md:pl-0 md:pt-20"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full bg-cherry font-serif text-[22px] italic text-cream md:left-0 md:top-4">
                  {step.number}
                </div>
                <p className="font-serif text-[clamp(28px,3vw,44px)] leading-[1] tracking-[-0.02em] text-cocoa">
                  {step.title}
                </p>
                <p className="mt-4 max-w-[280px] text-[15px] leading-[1.85] text-muted">
                  {step.line}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
