"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { processSteps, statement } from "@/lib/content";
import { SectionTitle } from "@/components/section-title";

const numerals = ["i", "ii", "iii", "iv"];

/** The four steps as full-width rows, a rose line drawing down beside them as you read. */
export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="process" aria-labelledby="process-title" className="section">
      <div className="container">
        <SectionTitle id="process-title" title="How does it work?" intro={statement} />

        <ol ref={listRef} className="rule-head relative mt-[var(--space-2xl)]">
          <li aria-hidden className="absolute bottom-0 left-0 top-0 w-px list-none">
            <motion.span className="block h-full w-full origin-top bg-accent" style={{ scaleY }} />
          </li>
          {processSteps.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={{ "--i": i } as React.CSSProperties}
              className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline gap-x-[var(--space-lg)] gap-y-[var(--space-xs)] border-b border-rule py-[var(--space-xl)] pl-[var(--space-lg)] md:grid-cols-12 md:gap-x-[var(--gap-columns)] md:pl-0"
            >
              <span className="font-display text-[clamp(2.5rem,4vw,3.75rem)] font-light leading-none text-gold md:col-span-2 md:pl-[var(--space-xl)]">
                {numerals[i]}
                <span className="visually-hidden">.</span>
              </span>
              <h3 className="max-w-none text-[clamp(1.5rem,2.4vw,2.25rem)] font-light tracking-[-0.02em] md:col-span-5">{step.title}</h3>
              <p className="col-start-2 max-w-[40ch] text-ink-2 md:col-span-4 md:col-start-8">{step.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
