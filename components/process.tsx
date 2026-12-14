"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { processSteps } from "@/lib/content";
import { Icon, type IconName } from "@/components/icons";
import { SectionHead } from "@/components/section-head";

const icons: IconName[] = ["chat", "palette", "clock", "sparkle"];

/** Four steps, joined by a line that fills as you read. */
export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 85%", "end 60%"] });
  const scale = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  return (
    <section id="process" aria-labelledby="process-title" className="section">
      <div className="shell">
        <SectionHead
          id="process-title"
          eyebrow="How it works"
          title={
            <>
              From a feeling to a room in <span className="accent">four</span> steps
            </>
          }
        />

        <ol ref={listRef} className="relative mt-16 grid gap-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-6">
          <li aria-hidden className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px list-none bg-line-2 lg:block">
            <motion.span className="block h-full origin-left bg-[linear-gradient(90deg,var(--color-rose-deep),var(--color-gold))] shadow-[0_0_10px_var(--color-gold)]" style={{ scaleX: scale }} />
          </li>
          {processSteps.map((step, i) => (
            <li key={step.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="relative text-center">
              <span className={`tile relative z-[1] h-16 w-16 rounded-[18px] ${i % 2 ? "tile-rose" : ""}`}>
                <Icon name={icons[i]} className="h-7 w-7" strokeWidth={1.6} />
              </span>
              <p className="mt-6 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-gold">Step {i + 1}</p>
              <h3 className="mt-2 font-bold">{step.title}</h3>
              <p className="mx-auto mt-3 max-w-[28ch] text-[0.95rem] text-muted">{step.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
