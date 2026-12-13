"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { occasions } from "@/lib/content";
import { luxe } from "@/lib/motion";
import { planRoom } from "@/lib/plan";
import { SectionTitle } from "@/components/section-title";

/** Rows of the five rooms, with the chosen one hung as a print beside them. */
export function Occasions() {
  const [active, setActive] = useState(0);
  const current = occasions[active];

  return (
    <section id="occasions" aria-labelledby="occasions-title" className="section">
      <div className="container">
        <SectionTitle
          id="occasions-title"
          title="What are we celebrating?"
          intro="Five kinds of rooms we style every week. Choose one and we will start planning it with you."
        />

        <div className="mt-[var(--space-2xl)] grid gap-[var(--gap-columns)] lg:grid-cols-12">
          <ul className="rule-head lg:col-span-7">
            {occasions.map((item, i) => {
              const isActive = active === i;
              return (
                <li
                  key={item.title}
                  data-reveal
                  style={{ "--i": i } as React.CSSProperties}
                  className="border-b border-rule"
                  onMouseEnter={() => setActive(i)}
                  onFocusCapture={() => setActive(i)}
                >
                  <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-[var(--space-lg)] gap-y-[var(--space-sm)] py-[var(--space-lg)] sm:grid-cols-[minmax(0,1fr)_auto] lg:py-[var(--space-xl)]">
                    <div className="relative aspect-[4/5] overflow-hidden bg-paper-3 sm:hidden">
                      <Image src={item.image} alt="" fill sizes="88px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <h3
                        className={`font-light text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.05] tracking-[-0.025em] transition-[color,transform] duration-300 ease-[var(--ease-out)] ${
                          isActive ? "lg:translate-x-3 lg:text-accent" : ""
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-[var(--space-2xs)] text-muted">{item.descriptor}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => planRoom({ occasion: item.booking })}
                      className="btn btn-line btn-sm col-span-2 justify-self-start sm:col-span-1 sm:justify-self-end"
                    >
                      {item.plan}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <figure className="stock sticky top-24 p-[var(--space-md)]">
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-3">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={current.title}
                    className="absolute inset-0"
                    initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                    animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: luxe }}
                  >
                    <Image src={current.image} alt={current.alt} fill sizes="400px" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <figcaption className="flex items-baseline justify-between gap-[var(--space-md)] pt-[var(--space-sm)] text-sm">
                <span className="text-ink">{current.title}</span>
                <span className="text-pencil">
                  {active + 1} of {occasions.length}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
