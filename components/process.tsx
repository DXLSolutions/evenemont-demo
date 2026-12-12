"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { processSteps } from "@/lib/content";
import { SectionTitle } from "@/components/section-title";

export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 85%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="bg-butter px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-350">
        <SectionTitle
          id="process-title"
          title="Four steps. You only do the first."
          intro="From your first message to the moment the door opens, here is how it goes."
        />

        <ol
          ref={listRef}
          className="relative mt-16 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-x-10 lg:grid-cols-4"
        >
          {/* Dashed path that draws itself as you scroll (desktop) */}
          <svg
            aria-hidden
            className="pointer-events-none absolute left-10 top-8 hidden h-4 lg:block"
            preserveAspectRatio="none"
            viewBox="0 0 100 4"
            // From the centre of the first circle to the centre of the last: 3 columns + 3 gaps.
            style={{ width: "calc(75% + 1.875rem)" }}
          >
            <motion.path
              d="M0 2 H100"
              fill="none"
              stroke="#2A0F3D"
              strokeWidth="0.6"
              strokeDasharray="2 1.5"
              style={{ pathLength: progress }}
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {processSteps.map((step, i) => (
            <motion.li
              key={step.title}
              className="relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                type: "spring",
                stiffness: 140,
                damping: 16,
                delay: i * 0.12,
              }}
            >
              <motion.span
                className="font-display relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-plum text-4xl font-bold shadow-[4px_4px_0_#2A0F3D]"
                style={{ backgroundColor: step.color }}
                whileHover={{ rotate: -12, scale: 1.08 }}
                transition={{ type: "spring", stiffness: 400, damping: 12 }}
              >
                {i + 1}
              </motion.span>
              <h3 className="font-display mt-7 text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[28ch] text-lg leading-relaxed text-plum-soft">
                {step.line}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
