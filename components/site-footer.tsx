"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { navLinks, site } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/icons";

export function SiteFooter() {
  const markRef = useRef<HTMLParagraphElement>(null);
  const markInView = useInView(markRef, { once: true, margin: "0px 0px -40px 0px" });

  return (
    <footer className="on-dark relative overflow-hidden bg-berry px-5 text-pearl pb-8 pt-20 md:px-10 md:pt-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="max-w-[18ch] font-serif text-4xl leading-[1.08] tracking-[-0.02em] md:text-5xl">
              got a date in mind? <span className="italic text-champagne">let us light the room.</span>
            </p>
            <a href="#book" className="btn btn-rose mt-9">
              Book a room
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="text-sm text-dusk">Explore</p>
            <ul className="mt-5 space-y-3 text-lg">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-draw">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm text-dusk">Say hello</p>
            <ul className="mt-5 space-y-3 text-lg">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="link-draw">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="link-draw">
                  Instagram
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="link-draw">
                  {site.email}
                </a>
              </li>
              <li className="text-dusk">{site.location}</li>
            </ul>
          </div>
        </div>

        <p
          ref={markRef}
          aria-hidden
          className="mt-24 select-none whitespace-nowrap text-center font-serif text-[clamp(4rem,19vw,19rem)] italic leading-[0.9] tracking-[-0.055em] md:mt-32"
        >
          {site.name.split("").map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ y: "40%", opacity: 0 }}
              animate={markInView ? { y: "0%", opacity: 1 } : undefined}
              whileHover={{ color: "#F7A8C1", textShadow: "0 0 30px rgba(247,168,193,0.55)" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}
            >
              {ch}
            </motion.span>
          ))}
        </p>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t hairline pb-20 pt-6 text-sm text-dusk sm:flex-row sm:pb-0 sm:pr-24">
          <p>© {new Date().getFullYear()} Evenemont. Luxury room styling, {site.location}.</p>
          <a href="#top" className="link-draw inline-flex items-center gap-2 text-pearl">
            Back to top <Icon name="arrow" className="h-4 w-4 -rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  );
}
