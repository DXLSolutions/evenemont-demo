"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { lookbookItems } from "@/lib/content";
import { Sticker } from "@/components/sticker";
import { vars } from "@/lib/css";

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function Card({
  item,
  index,
}: {
  item: (typeof lookbookItems)[number];
  index: number;
}) {
  const tilt = index % 2 ? 3 : -3;
  return (
    <motion.figure
      className="relative w-[78vw] shrink-0 snap-center sm:w-[22rem] lg:w-[26rem]"
      style={{ rotate: tilt }}
      whileHover={{ rotate: 0, y: -12, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      <span
        aria-hidden
        className="tape"
        style={vars({ "--tape": item.tint })}
      />
      <div className="polaroid">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-lilac/40">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 416px, (min-width: 640px) 352px, 78vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
        <figcaption className="font-hand py-3 text-center text-2xl leading-none text-plum">
          {item.caption}
        </figcaption>
      </div>
    </motion.figure>
  );
}

function Heading() {
  return (
    <div className="flex shrink-0 flex-col justify-center gap-6 pr-6 lg:w-[30rem] lg:pr-10">
      <h2
        id="lookbook-title"
        className="font-display text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.035em] text-milk"
      >
        Rooms we have styled
      </h2>
      <p className="max-w-[26ch] text-lg leading-relaxed text-milk/80">
        Real setups from real celebrations around DHA. Your room could be next.
      </p>
      <p
        aria-hidden
        className="font-hand hidden items-center gap-3 text-2xl text-butter lg:flex"
      >
        keep scrolling
        <svg
          viewBox="0 0 48 16"
          className="h-4 w-12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <path d="M2 8h42M36 2l8 6-8 6" />
        </svg>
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
        setDistance(
          Math.max(0, trackRef.current.scrollWidth - window.innerWidth),
        );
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

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      aria-labelledby="lookbook-title"
      className="on-dark relative bg-plum text-milk"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <Sticker
        kind="sparkle"
        fill="#FFE066"
        ink="#FFF8FC"
        className="bob pointer-events-none absolute right-[6%] top-10 z-10 h-12 w-12"
      />

      <div
        className={
          pinned
            ? "sticky top-0 flex h-screen items-center overflow-hidden"
            : "py-24 md:py-32"
        }
      >
        {pinned ? (
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex items-center gap-14 pl-10 pr-[12vw]"
          >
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
              className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-8 pt-6 [scrollbar-width:none] md:px-10"
              tabIndex={0}
              aria-label="Lookbook photos, scroll sideways"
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
