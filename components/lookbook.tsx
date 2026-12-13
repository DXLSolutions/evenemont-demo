"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { lookbookItems } from "@/lib/content";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** A matted print with its wall label. Every other one hangs a little lower. */
function Print({ item, index }: { item: (typeof lookbookItems)[number]; index: number }) {
  const low = index % 2 === 1;
  return (
    <figure className={`stock group w-[78vw] max-w-[22rem] shrink-0 snap-start p-[var(--space-sm)] sm:w-[20rem] lg:w-[22rem] ${low ? "lg:translate-y-12" : ""}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-paper-3">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 352px, (min-width: 640px) 320px, 78vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
        />
      </div>
      <figcaption className="flex items-baseline justify-between gap-[var(--space-md)] pt-[var(--space-sm)] text-sm">
        <span className="text-ink">{item.caption}</span>
        <span className="text-pencil">{item.place}</span>
      </figcaption>
    </figure>
  );
}

function Heading() {
  return (
    <div className="max-w-[26rem] shrink-0">
      <h2 id="lookbook-title">Want to see a room?</h2>
      <p className="lead mt-[var(--space-lg)] text-muted">Real setups from real celebrations around DHA and Clifton. Yours could be next.</p>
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
      if (on && trackRef.current) setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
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
      className="relative bg-paper-2"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      {pinned ? (
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div ref={trackRef} style={{ x }} className="flex items-center gap-[var(--space-2xl)] pl-[max(var(--gutter),calc((100vw-var(--container))/2+var(--gutter)))] pr-[12vw]">
            <Heading />
            {lookbookItems.map((item, i) => (
              <Print key={item.caption} item={item} index={i} />
            ))}
          </motion.div>
        </div>
      ) : (
        <div className="section-s">
          <div className="container">
            <Heading />
          </div>
          <div
            ref={trackRef}
            tabIndex={0}
            aria-label="Lookbook photos, scroll sideways"
            className="mt-[var(--space-2xl)] flex snap-x snap-mandatory gap-[var(--space-lg)] overflow-x-auto px-[var(--gutter)] pb-[var(--space-lg)] [scrollbar-width:none]"
          >
            {lookbookItems.map((item, i) => (
              <Print key={item.caption} item={item} index={i} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
