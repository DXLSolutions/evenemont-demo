"use client";

import { Fragment, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { luxe } from "@/lib/motion";

type SectionTitleProps = {
  id?: string;
  title: string;
  intro?: string;
  /** Light text for dark (berry) sections. */
  dark?: boolean;
  className?: string;
};

/** Lowercase serif heading; each word rises out of a mask when it scrolls into view. */
export function SectionTitle({ id, title, intro, dark, className = "" }: SectionTitleProps) {
  const words = title.split(" ");
  const ref = useRef<HTMLHeadingElement>(null);
  // Observe the heading itself: the masked words start fully clipped, so they never report as in view.
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });

  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-16 ${className}`}
    >
      <h2
        ref={ref}
        id={id}
        aria-label={title}
        className={`max-w-[16ch] font-serif text-[clamp(2.6rem,6.4vw,6rem)] font-normal leading-[0.98] tracking-[-0.03em] ${
          dark ? "text-pearl" : "text-berry"
        }`}
      >
        {words.map((word, i) => (
          <Fragment key={i}>
            <span aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={inView ? { y: "0%" } : undefined}
                transition={{ duration: 1.1, ease: luxe, delay: i * 0.05 }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </h2>
      {intro && (
        <motion.p
          className={`max-w-[36ch] text-base leading-relaxed md:pb-4 md:text-right md:text-lg ${
            dark ? "text-dusk" : "text-mauve"
          }`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          {intro}
        </motion.p>
      )}
    </div>
  );
}
