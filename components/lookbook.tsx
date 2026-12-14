"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { lookbookItems } from "@/lib/content";
import { Icon } from "@/components/icons";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Width and offset, then frame ratio, so the prints hang at different heights. */
const FRAMES = [
  ["lg:w-[24rem]", "aspect-[4/5]"],
  ["lg:w-[19rem] lg:mt-24", "aspect-[3/4]"],
  ["lg:w-[28rem] lg:max-w-none lg:-mt-16", "aspect-[4/5] lg:aspect-[5/4]"],
] as const;

function Print({ item, index }: { item: (typeof lookbookItems)[number]; index: number }) {
  const [frame, ratio] = FRAMES[index % FRAMES.length];
  return (
    <figure className={`group w-[78vw] max-w-[21rem] shrink-0 snap-start sm:w-[21rem] ${frame}`}>
      <div className={`relative overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface ${ratio}`}>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 448px, 80vw"
          className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-[1.05]"
        />
        <span className="glass absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.75rem] font-semibold text-cream">
          <Icon name="pin" className="h-3.5 w-3.5 text-gold" />
          {item.place}
        </span>
      </div>
      <figcaption className="mt-4 px-1 font-display text-[1.2rem] font-semibold tracking-[-0.03em] text-cream">{item.caption}</figcaption>
    </figure>
  );
}

function Heading() {
  return (
    <div className="max-w-[24rem] shrink-0">
      <p className="eyebrow">Lookbook</p>
      <h2 id="lookbook-title" className="mt-5">
        Rooms we have <span className="accent">lit.</span>
      </h2>
      <p className="lead mt-6">Setups from celebrations around DHA and Clifton. Yours could be next.</p>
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
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      aria-labelledby="lookbook-title"
      data-nav-dark
      className="dark-scope relative border-y border-line bg-ink-2"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      {pinned ? (
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute left-[-10%] top-[10%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_71_107/0.14),transparent)]" />
          <motion.div ref={trackRef} style={{ x }} className="relative flex items-center gap-14 pl-[max(var(--gutter),calc((100vw-var(--container))/2))] pr-[10vw]">
            <Heading />
            {lookbookItems.map((item, i) => (
              <Print key={item.caption} item={item} index={i} />
            ))}
          </motion.div>
          <div aria-hidden className="absolute bottom-10 left-1/2 h-1 w-48 -translate-x-1/2 overflow-hidden rounded-full bg-line-2">
            <motion.div className="h-full origin-left rounded-full bg-[linear-gradient(90deg,var(--color-rose-deep),var(--color-gold))]" style={{ scaleX: smooth }} />
          </div>
        </div>
      ) : (
        <div className="relative py-[var(--section-gap)]">
          <div className="shell">
            <Heading />
          </div>
          <div
            ref={trackRef}
            tabIndex={0}
            aria-label="Lookbook photos, scroll sideways"
            className="no-scrollbar mt-12 flex snap-x snap-mandatory scroll-px-[var(--gutter)] items-start gap-5 overflow-x-auto px-[var(--gutter)] pb-2"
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
