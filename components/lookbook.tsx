"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { lookbookItems } from "@/lib/content";

export function Lookbook() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxX, setMaxX] = useState(0);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxX]);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const total = track.scrollWidth;
      const viewport = window.innerWidth;
      setMaxX(Math.max(0, total - viewport + viewport * 0.06));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section id="lookbook" className="bg-cream">
      <div className="px-5 pt-24 md:px-10 md:pt-36 lg:pt-44">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 border-b hairline pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
              <span className="mr-3 inline-block h-[5px] w-[5px] translate-y-[-2px] rounded-full bg-cherry align-middle" aria-hidden />
              The lookbook
            </p>
            <h2 className="mt-6 font-serif text-[clamp(48px,7.2vw,120px)] leading-[0.86] tracking-[-0.04em] text-cocoa">
              Rooms with <span className="italic text-cherry">feelings.</span>
            </h2>
          </div>
          <p className="max-w-[280px] text-[14px] leading-[1.8] text-muted md:text-right">
            A few moments we’ve dressed. Yours is next.
          </p>
        </div>
      </div>

      <div ref={sectionRef} className="relative hidden md:block" style={{ height: "300vh" }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div
            ref={trackRef}
            style={{ x: reduceMotion ? 0 : x }}
            className="flex items-end gap-8 pl-10 pr-[10vw]"
          >
            {lookbookItems.map((item) => (
              <figure key={item.number} className="group relative w-[28vw] min-w-[320px] max-w-[420px] shrink-0">
                <div className="relative aspect-[3/4.4] overflow-hidden bg-blush/30" style={{ borderRadius: "999px 999px 0 0" }}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 28vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 border border-[rgba(43,27,24,0.15)]" style={{ borderRadius: "999px 999px 0 0" }} aria-hidden />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <p className="font-script text-[28px] leading-none text-muted">{item.caption}</p>
                  <span className="pt-1 font-sans text-[11px] tracking-[0.2em] text-muted">{item.number}</span>
                </div>
              </figure>
            ))}

            <a
              href="#book"
              className="group flex aspect-[3/4.4] w-[28vw] min-w-[320px] max-w-[420px] shrink-0 flex-col items-start justify-between border border-[rgba(43,27,24,0.15)] bg-blush/40 p-8 transition-colors duration-300 hover:bg-blush"
              style={{ borderRadius: "999px 999px 0 0" }}
            >
              <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-muted">Next</span>
              <div>
                <p className="font-serif text-[clamp(40px,4.5vw,72px)] leading-[0.9] tracking-[-0.03em] text-cocoa">
                  your room
                  <br />
                  <span className="italic text-cherry">is next.</span>
                </p>
                <span className="mt-8 inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.2em] text-cocoa">
                  <span className="border-b border-cocoa/30 pb-1 transition-colors duration-300 group-hover:border-cherry group-hover:text-cherry">
                    Book your moment
                  </span>
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                </span>
              </div>
              <span className="font-script text-[30px] text-muted">let’s make it yours</span>
            </a>
          </motion.div>
        </div>
      </div>

      <div className="md:hidden">
        <div className="flex gap-5 overflow-x-auto px-5 pb-16 pt-10 snap-x snap-mandatory [-webkit-overflow-scrolling:touch]">
          {lookbookItems.map((item) => (
            <figure key={item.number} className="w-[72vw] shrink-0 snap-start">
              <div className="relative aspect-[3/4.4] overflow-hidden bg-blush/30" style={{ borderRadius: "999px 999px 0 0" }}>
                <Image src={item.src} alt={item.alt} fill sizes="72vw" className="object-cover" />
                <div className="pointer-events-none absolute inset-0 border border-[rgba(43,27,24,0.15)]" style={{ borderRadius: "999px 999px 0 0" }} aria-hidden />
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <p className="font-script text-[26px] leading-none text-muted">{item.caption}</p>
                <span className="pt-1 font-sans text-[11px] tracking-[0.2em] text-muted">{item.number}</span>
              </div>
            </figure>
          ))}
          <a href="#book" className="flex aspect-[3/4.4] w-[72vw] shrink-0 snap-start flex-col items-start justify-between border border-[rgba(43,27,24,0.15)] bg-blush/40 p-7" style={{ borderRadius: "999px 999px 0 0" }}>
            <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-muted">Next</span>
            <p className="font-serif text-[52px] leading-[0.9] tracking-[-0.03em] text-cocoa">
              your room<br /><span className="italic text-cherry">is next.</span>
            </p>
            <span className="text-[12px] uppercase tracking-[0.2em] text-cocoa underline decoration-cocoa/30 underline-offset-4">Book your moment</span>
          </a>
        </div>
      </div>
    </section>
  );
}
