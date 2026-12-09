"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const t = testimonials[index];

  return (
    <section className="bg-cream px-5 py-24 md:px-10 md:py-36 lg:py-44" aria-label="Testimonials">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-10 text-[11px] uppercase tracking-[0.28em] text-muted">
          <span className="mr-3 inline-block h-[5px] w-[5px] translate-y-[-2px] rounded-full bg-cherry align-middle" aria-hidden />
          Kind words
        </p>

        <div className="relative min-h-[300px] md:min-h-[360px]">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-6 -left-2 font-serif text-[120px] leading-none text-blush md:-top-10 md:text-[180px]"
          >
            “
          </span>
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <blockquote className="font-serif text-[clamp(34px,5.2vw,78px)] leading-[1.02] tracking-[-0.035em] text-cocoa">
                <span className="italic">{t.quote}</span>
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4 text-[13px] tracking-[0.01em] text-muted">
                <span className="inline-block h-px w-8 bg-[rgba(43,27,24,0.25)]" aria-hidden />
                <span className="text-cocoa">{t.name}</span>
                <span className="text-muted">/</span>
                <span>{t.occasion}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center gap-3">
          {testimonials.map((_, i) => {
            const active = i === index;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                aria-pressed={active}
                onClick={() => setIndex(i)}
                className="h-2.5 w-2.5 rounded-full border transition-colors duration-300"
                style={{ backgroundColor: active ? "#B3202E" : "transparent", borderColor: active ? "#B3202E" : "rgba(43,27,24,0.25)" }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
