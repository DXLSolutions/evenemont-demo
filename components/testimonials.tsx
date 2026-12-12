"use client";

import { motion } from "framer-motion";
import { palette, testimonials } from "@/lib/content";
import { Sticker } from "@/components/sticker";
import { SectionTitle } from "@/components/section-title";
import { vars } from "@/lib/css";

const tapeColors = [palette.bubblegum, palette.sky, palette.tangerine];

export function Testimonials() {
  return (
    <section
      aria-labelledby="love-title"
      className="relative overflow-hidden bg-mint px-5 py-24 md:px-10 md:py-32"
    >
      <Sticker
        kind="heart"
        className="bob pointer-events-none absolute -left-6 top-24 h-24 w-24 opacity-90 md:left-[3%]"
        style={vars({ "--bob-rot": "-14deg" })}
      />

      <div className="mx-auto max-w-[1400px]">
        <SectionTitle
          id="love-title"
          title="They walked in and gasped"
          intro="A few words from the people the rooms were made for."
        />

        <ul className="mt-16 grid gap-12 md:mt-24 md:grid-cols-3 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.li
              key={t.name}
              className="relative"
              initial={{ opacity: 0, y: 60, rotate: t.rotate * 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: t.rotate }}
              viewport={{ once: true, margin: "-80px" }}
              whileHover={{ rotate: 0, y: -10, scale: 1.02 }}
              transition={{
                type: "spring",
                stiffness: 160,
                damping: 14,
                delay: i * 0.08,
              }}
            >
              <span
                aria-hidden
                className="tape"
                style={vars({ "--tape": tapeColors[i % tapeColors.length] })}
              />
              <figure
                className="flex h-full flex-col justify-between rounded-[6px] border-2 border-plum p-8 shadow-[6px_6px_0_#2A0F3D] md:p-9"
                style={{ backgroundColor: t.color }}
              >
                <blockquote className="font-display text-2xl font-medium leading-snug tracking-[-0.01em] md:text-[1.7rem]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className="font-hand text-3xl leading-none">
                    {t.name}
                  </span>
                  <span className="rounded-full border-2 border-plum bg-milk px-3 py-1 text-sm font-semibold">
                    {t.occasion}
                  </span>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
