"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { heroContent } from "@/lib/content";
import { luxe } from "@/lib/motion";
import { Icon } from "@/components/icons";

/** Candle-lit text: a warm radial light is painted through the letters at the pointer. */
const litText = {
  backgroundImage:
    "radial-gradient(circle 15rem at var(--lx, 22%) var(--ly, 30%), #FFE2B0 0%, #EFB45F 22%, #F4EADF 58%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
} as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  const onPointerMove = (e: React.PointerEvent) => {
    for (const el of lineRefs.current) {
      if (!el) continue;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--lx", `${e.clientX - r.left}px`);
      el.style.setProperty("--ly", `${e.clientY - r.top}px`);
    }
  };

  const lines = [heroContent.lineOne, heroContent.lineTwo];

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={onPointerMove}
      aria-labelledby="hero-title"
      className="relative isolate flex h-[100svh] min-h-[640px] items-end overflow-hidden"
    >
      <motion.div aria-hidden className="absolute inset-0 -z-10" style={{ y: imageY }}>
        <div className="ken-burns absolute inset-0">
          <Image
            src={heroContent.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[60%_center]"
          />
        </div>
        {/* Scrims so the type always reads over the photograph */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#1A0B12_2%,rgba(26,11,18,0.55)_34%,rgba(26,11,18,0.08)_70%,rgba(26,11,18,0.4)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(26,11,18,0.7),rgba(26,11,18,0)_55%)]" />
      </motion.div>

      <span className="sr-only">{heroContent.imageAlt}</span>

      <motion.div
        className="mx-auto w-full max-w-[1500px] px-5 pb-12 md:px-10 md:pb-16"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <motion.p
          className="inline-flex items-center gap-3 text-sm text-candle/85"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: luxe, delay: 0.6 }}
        >
          <span className="live-dot relative h-2 w-2 rounded-full bg-cherry" />
          {heroContent.status}
        </motion.p>

        <h1
          id="hero-title"
          aria-label={`${heroContent.lineOne} ${heroContent.lineTwo}`}
          className="mt-5 font-serif text-[clamp(3.3rem,11.5vw,11.5rem)] font-normal leading-[0.92] tracking-[-0.045em]"
        >
          {lines.map((line, i) => (
            <span key={line} aria-hidden className="block overflow-hidden pb-[0.06em]">
              <motion.span
                ref={(el) => {
                  lineRefs.current[i] = el;
                }}
                className={`block ${i === 1 ? "italic md:pl-[0.6em]" : ""}`}
                style={litText}
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.4, ease: luxe, delay: 0.75 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-[1fr_auto] md:items-end">
          <motion.p
            className="max-w-[34rem] text-base leading-relaxed text-candle/80 md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: luxe, delay: 1.15 }}
          >
            {heroContent.body}
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: luxe, delay: 1.3 }}
          >
            <a href={heroContent.primaryCta.href} className="btn btn-cherry">
              {heroContent.primaryCta.label}
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href={heroContent.secondaryCta.href} className="btn btn-ghost">
              {heroContent.secondaryCta.label}
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
