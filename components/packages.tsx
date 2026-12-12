"use client";

import { motion } from "framer-motion";
import { packages } from "@/lib/content";
import { luxe } from "@/lib/motion";
import { planRoom } from "@/lib/plan";
import { Icon } from "@/components/icons";
import { SectionTitle } from "@/components/section-title";

export function Packages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="on-light bg-petal px-5 py-24 text-velvet md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <SectionTitle
          id="packages-title"
          title="three ways to begin"
          intro="Every room is quoted for your date, palette and space. Start with the one that feels closest."
          light
        />

        <ul className="mt-16 grid items-stretch gap-6 md:mt-24 lg:grid-cols-3 lg:gap-0">
          {packages.map((pkg, i) => (
            <motion.li
              key={pkg.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, ease: luxe, delay: i * 0.12 }}
              className={
                pkg.featured
                  ? "relative z-10 flex flex-col rounded-[1.5rem] bg-velvet p-8 text-candle shadow-[0_40px_80px_-40px_rgba(26,11,18,0.7)] md:p-11 lg:-my-8"
                  : `flex flex-col rounded-[1.5rem] border hairline p-8 md:p-11 lg:rounded-none lg:border-y lg:border-x-0 ${
                      i === 0 ? "lg:rounded-l-[1.5rem] lg:border-l" : "lg:rounded-r-[1.5rem] lg:border-r"
                    }`
              }
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-serif text-5xl italic tracking-[-0.02em] md:text-6xl">{pkg.name.toLowerCase()}</h3>
                {pkg.featured && (
                  <span className="mt-2 inline-flex items-center gap-2 rounded-full bg-cherry px-3 py-1 text-xs font-medium text-candle">
                    <span className="live-dot relative h-1.5 w-1.5 rounded-full bg-candle" />
                    most booked
                  </span>
                )}
              </div>
              <p className={`mt-4 text-lg ${pkg.featured ? "text-smoke" : "text-cocoa"}`}>{pkg.blurb}</p>

              <ul className={`mt-10 flex-1 space-y-4 border-t pt-8 ${pkg.featured ? "border-candle/15" : "hairline"}`}>
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Icon name="sparkle" className={`mt-1 h-3.5 w-3.5 shrink-0 ${pkg.featured ? "text-flame" : "text-velvet/60"}`} />
                    {item}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => planRoom({ pkg: pkg.name })}
                className={`btn mt-12 w-full ${pkg.featured ? "btn-cherry" : "btn-outline-dark"}`}
              >
                Get a {pkg.name} quote
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
