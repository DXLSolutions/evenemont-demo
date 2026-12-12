"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { heroContent } from "@/lib/content";
import { luxe } from "@/lib/motion";
import { Icon } from "@/components/icons";

/** Letters blush hot rose wherever the pointer is. */
const litText = {
  backgroundImage:
    "radial-gradient(circle 13rem at var(--lx, 6%) var(--ly, 30%), #DB2463 0%, #E2577F 22%, #3B0D24 62%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
} as const;

const SEAL = "luxury room styling ✦ dha karachi ✦ ";

function Seal() {
  const r = 52;
  return (
    <div className="relative aspect-square w-28 md:w-36">
      <div className="absolute inset-0 rounded-full bg-blush" />
      <svg viewBox="0 0 140 140" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="seal-path" d={`M70,70 m-${r},0 a${r},${r} 0 1,1 ${r * 2},0 a${r},${r} 0 1,1 -${r * 2},0`} />
        </defs>
        <text fill="#9C7434" fontSize="11.5" letterSpacing="2.2" style={{ fontFamily: "var(--font-geist)" }}>
          <textPath href="#seal-path">{SEAL}</textPath>
        </text>
      </svg>
      <Icon name="sparkle" className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-rose" />
    </div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const smallY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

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
      className="relative isolate overflow-hidden px-5 pb-16 pt-28 md:px-10 md:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-20"
    >
      <div aria-hidden className="absolute -right-40 top-10 -z-10 h-[36rem] w-[36rem] rounded-full bg-blush/70 md:h-[48rem] md:w-[48rem]" />

      <div className="mx-auto grid w-full max-w-[1500px] items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <div>
          <motion.p
            className="inline-flex items-center gap-3 rounded-full border hairline bg-ivory/70 px-4 py-1.5 text-sm text-mauve"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: luxe, delay: 0.3 }}
          >
            <span className="live-dot relative h-2 w-2 rounded-full bg-rose" />
            {heroContent.status}
          </motion.p>

          <h1
            id="hero-title"
            aria-label={`${heroContent.lineOne} ${heroContent.lineTwo}`}
            className="mt-7 font-serif text-[clamp(3.1rem,8.4vw,8.6rem)] font-normal leading-[0.95] tracking-[-0.045em]"
          >
            {lines.map((line, i) => (
              <span key={line} aria-hidden className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  ref={(el) => {
                    lineRefs.current[i] = el;
                  }}
                  className={`block ${i === 1 ? "italic" : ""}`}
                  style={litText}
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.4, ease: luxe, delay: 0.45 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-[34rem] text-base leading-relaxed text-mauve md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: luxe, delay: 0.85 }}
          >
            {heroContent.body}
          </motion.p>
          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: luxe, delay: 1 }}
          >
            <a href={heroContent.primaryCta.href} className="btn btn-rose">
              {heroContent.primaryCta.label}
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href={heroContent.secondaryCta.href} className="btn btn-outline">
              {heroContent.secondaryCta.label}
            </a>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-[30rem] lg:mr-0">
          <motion.div
            className="arch relative aspect-[3/4] overflow-hidden bg-blush"
            style={{ y: photoY }}
            initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 12px 12px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 12px 12px)" }}
            transition={{ duration: 1.6, ease: luxe, delay: 0.2 }}
          >
            <div className="ken-burns absolute inset-0">
              <Image
                src={heroContent.image}
                alt={heroContent.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 480px, 90vw"
                className="object-cover object-[45%_center]"
              />
            </div>
          </motion.div>

          <motion.div
            className="arch absolute -left-6 bottom-10 w-[40%] overflow-hidden border-[5px] border-ivory bg-blush shadow-[0_30px_60px_-30px_rgba(59,13,36,0.55)] sm:-left-12 lg:-left-20"
            style={{ y: smallY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: luxe, delay: 0.9 }}
          >
            <div className="relative aspect-[3/4]">
              <Image src="/images/occasion-birthday.webp" alt="" fill sizes="200px" className="object-cover" />
            </div>
          </motion.div>

          <motion.div
            className="absolute -right-2 -top-8 sm:-right-8"
            initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.4, ease: luxe, delay: 1.1 }}
          >
            <Seal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
