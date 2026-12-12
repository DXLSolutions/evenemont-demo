"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { lookbookItems } from "@/lib/content";
import { Icon } from "@/components/icons";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function Card({ item, index }: { item: (typeof lookbookItems)[number]; index: number }) {
  const tall = index % 2 === 0;
  return (
    <figure className={`group w-[80vw] shrink-0 snap-center sm:w-[22rem] ${tall ? "lg:w-[25rem]" : "lg:w-[21rem] lg:self-end"}`}>
      <div className={`relative overflow-hidden bg-velvet/10 ${tall ? "arch aspect-[3/4]" : "aspect-[4/5] rounded-[0.75rem]"}`}>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 352px, 80vw"
          className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        />
      </div>
      <figcaption className="mt-4 flex items-baseline justify-between gap-4">
        <span className="font-serif text-2xl italic tracking-[-0.01em] text-velvet">{item.caption}</span>
        <span className="text-sm text-cocoa">{item.place}</span>
      </figcaption>
    </figure>
  );
}

function Heading() {
  return (
    <div className="flex shrink-0 flex-col justify-center gap-6 lg:w-[28rem] lg:pr-8">
      <h2
        id="lookbook-title"
        className="font-serif text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.98] tracking-[-0.03em] text-velvet"
      >
        rooms we have styled
      </h2>
      <p className="max-w-[30ch] text-lg leading-relaxed text-cocoa">
        Real setups from real celebrations around DHA and Clifton. Yours could be next.
      </p>
      <p aria-hidden className="hidden items-center gap-3 text-sm text-cocoa lg:flex">
        Keep scrolling <Icon name="arrow" className="h-4 w-4" />
      </p>
    </div>
  );
}

export function Lookbook() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  useIsoLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const measure = () => {
      const on = mq.matches && !reduceMotion;
      setPinned(on);
      if (on && trackRef.current) {
        setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
    };
  }, [reduceMotion, pinned]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      aria-labelledby="lookbook-title"
      className="on-light relative bg-petal text-velvet"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-screen items-center overflow-hidden" : "py-24 md:py-32"}>
        {pinned ? (
          <motion.div ref={trackRef} style={{ x }} className="flex h-[78vh] items-center gap-12 pl-10 pr-[10vw]">
            <Heading />
            {lookbookItems.map((item, i) => (
              <Card key={item.caption} item={item} index={i} />
            ))}
          </motion.div>
        ) : (
          <>
            <div className="px-5 md:px-10">
              <Heading />
            </div>
            <div
              ref={trackRef}
              tabIndex={0}
              aria-label="Lookbook photos, scroll sideways"
              className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 [scrollbar-width:none] md:px-10"
            >
              {lookbookItems.map((item, i) => (
                <Card key={item.caption} item={item} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
