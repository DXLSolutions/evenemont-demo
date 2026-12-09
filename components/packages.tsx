"use client";

import { motion, useReducedMotion } from "framer-motion";
import { packages } from "@/lib/content";

export function Packages() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="packages" className="bg-cream px-5 py-24 md:px-10 md:py-36 lg:py-44">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 border-b hairline pb-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
              <span className="mr-3 inline-block h-[5px] w-[5px] translate-y-[-2px] rounded-full bg-cherry align-middle" aria-hidden />
              Packages
            </p>
            <h2 className="mt-6 font-serif text-[clamp(48px,7.2vw,124px)] leading-[0.86] tracking-[-0.04em] text-cocoa">
              Pick your <span className="italic text-cherry">moment.</span>
            </h2>
          </div>
          <p className="max-w-[300px] text-[14px] leading-[1.8] text-muted md:text-right">
            Three ways to do it. All of them unforgettable.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-0 border-l border-t hairline md:grid-cols-3">
          {packages.map((pkg, i) => (
            <motion.article
              key={pkg.name}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex min-h-[420px] flex-col border-r border-b hairline p-7 md:min-h-[480px] md:p-10"
              style={{ backgroundColor: pkg.featured ? "#EBCFC9" : "#F7F1EA" }}
            >
              <div className="flex items-start justify-between gap-4">
                <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-muted">
                  {pkg.name}
                </p>
                {pkg.tag ? (
                  <span className="rounded-full bg-cherry px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-cream">
                    {pkg.tag}
                  </span>
                ) : null}
              </div>

              <p className="mt-10 font-serif text-[clamp(44px,5vw,64px)] leading-[0.88] tracking-[-0.04em] text-cocoa">
                {pkg.price}
              </p>
              <p className="mt-3 text-[12px] tracking-[0.04em] text-muted">
                starting from
              </p>

              <div className="mt-10 h-px w-full bg-[rgba(43,27,24,0.15)]" aria-hidden />

              <ul className="mt-8 flex flex-1 flex-col gap-4">
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] leading-[1.7] text-cocoa">
                    <span className="mt-[9px] inline-block h-[5px] w-[5px] shrink-0 rounded-full bg-cherry" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#book"
                className="mt-10 inline-flex items-center gap-3 self-start text-[12px] uppercase tracking-[0.2em] text-cocoa transition-colors duration-300 hover:text-cherry"
              >
                <span className="border-b border-cocoa/30 pb-1 transition-colors duration-300 hover:border-cherry">
                  Book {pkg.name.toLowerCase()}
                </span>
                <span aria-hidden>&rarr;</span>
              </a>
            </motion.article>
          ))}
        </div>

        <p className="mt-6 text-[12px] leading-[1.7] text-muted">
          Every room is quoted to fit your space and vision. Prices above are starting points.
        </p>
      </div>
    </section>
  );
}
