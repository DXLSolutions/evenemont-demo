"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { testimonials } from "@/lib/content";
import { luxe } from "@/lib/motion";

const DURATION = 7000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const auto = !paused && !reduceMotion;

  useEffect(() => {
    if (!auto) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % testimonials.length), DURATION);
    return () => window.clearTimeout(t);
  }, [index, auto]);

  const t = testimonials[index];

  return (
    <section
      aria-labelledby="love-title"
      className="on-dark bg-berry px-5 py-24 text-pearl md:px-10 md:py-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1180px] text-center">
        <h2 id="love-title" className="font-serif text-2xl italic text-champagne">
          in their words
        </h2>

        <div className="relative mt-10 grid min-h-[16rem] place-items-center md:min-h-[19rem]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 0.9, ease: luxe }}
            >
              <blockquote className="font-serif text-[clamp(1.8rem,4.2vw,3.7rem)] leading-[1.15] tracking-[-0.02em]">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 text-dusk">
                <span className="text-pearl">{t.name}</span>, {t.occasion}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mx-auto mt-12 flex max-w-xs gap-3" role="group" aria-label="Choose a testimonial">
          {testimonials.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${item.name}'s words`}
              aria-current={i === index}
              className="group relative h-6 flex-1"
            >
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-pearl/20" />
              {i === index && (
                <motion.span
                  key={`${index}-${auto}`}
                  className="absolute left-0 top-1/2 h-px w-full origin-left -translate-y-1/2 bg-champagne"
                  initial={{ scaleX: auto ? 0 : 1 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: auto ? DURATION / 1000 : 0, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
