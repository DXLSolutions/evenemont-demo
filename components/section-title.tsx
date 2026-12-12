"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";

type SectionTitleProps = {
  id?: string;
  title: string;
  intro?: string;
  /** Use light text on dark sections. */
  inverse?: boolean;
  className?: string;
};

/** Section heading whose words rise in one after another when it scrolls into view. */
export function SectionTitle({
  id,
  title,
  intro,
  inverse,
  className = "",
}: SectionTitleProps) {
  const words = title.split(" ");

  return (
    <div
      className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12 ${className}`}
    >
      <h2
        id={id}
        aria-label={title}
        className={`font-display max-w-[14ch] text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.035em] ${
          inverse ? "text-milk" : "text-plum"
        }`}
      >
        {words.map((word, i) => (
          <Fragment key={i}>
            <span
              aria-hidden
              className="inline-block overflow-hidden pb-[0.08em] align-bottom"
            >
              <motion.span
                className="inline-block"
                initial={{ y: "105%", rotate: 6 }}
                whileInView={{ y: "0%", rotate: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  type: "spring",
                  stiffness: 160,
                  damping: 18,
                  delay: i * 0.06,
                }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </h2>
      {intro && (
        <p
          className={`max-w-[34ch] text-lg leading-relaxed md:pb-3 md:text-right ${
            inverse ? "text-milk/80" : "text-plum-soft"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
