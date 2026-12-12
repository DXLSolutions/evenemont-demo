"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { processSteps } from "@/lib/content";
import { luxe } from "@/lib/motion";
import { SectionTitle } from "@/components/section-title";

const numerals = ["i", "ii", "iii", "iv"];

export function Process() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 85%", "end 55%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="process" aria-labelledby="process-title" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <SectionTitle
          id="process-title"
          title="four steps. you only do the first."
          intro="From your first message to the moment the door opens, this is how a room comes together."
        />

        <div ref={listRef} className="relative mt-16 md:mt-24">
          <div aria-hidden className="absolute inset-x-0 top-0 hidden h-px bg-berry/15 lg:block">
            <motion.div className="h-full origin-left bg-champagne" style={{ scaleX }} />
          </div>
          <ol className="grid gap-14 md:grid-cols-2 md:gap-x-12 lg:grid-cols-4">

          {processSteps.map((step, i) => (
            <motion.li
              key={step.title}
              className="relative lg:pt-10"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, ease: luxe, delay: i * 0.12 }}
            >
              <span aria-hidden className="absolute -top-[5px] left-0 hidden h-[11px] w-[11px] rounded-full border border-champagne bg-ivory lg:block" />
              <span className="font-serif text-6xl italic leading-none text-gold md:text-7xl">
                {numerals[i]}
                <span className="sr-only">.</span>
              </span>
              <h3 className="mt-6 font-serif text-3xl tracking-[-0.02em] md:text-[2.1rem]">{step.title}</h3>
              <p className="mt-3 max-w-[30ch] leading-relaxed text-mauve">{step.line}</p>
            </motion.li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
