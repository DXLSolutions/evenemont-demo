"use client";

import Image from "next/image";
import { useRef, type RefObject } from "react";
import { motion } from "framer-motion";
import { heroContent, palette, polaroids } from "@/lib/content";
import { Sticker } from "@/components/sticker";
import { vars } from "@/lib/css";

const hoverColors = [
  palette.bubblegum,
  palette.tangerine,
  palette.lilac,
  palette.mint,
  palette.sky,
];

/** A headline word whose letters spring in on load and hop when hovered. */
function BouncyWord({
  word,
  startIndex,
  baseDelay,
}: {
  word: string;
  startIndex: number;
  baseDelay: number;
}) {
  return (
    <span className="inline-block whitespace-nowrap">
      {word.split("").map((char, i) => {
        const n = startIndex + i;
        return (
          <motion.span
            key={i}
            className="inline-block will-change-transform"
            initial={{
              opacity: 0,
              y: 70,
              rotate: n % 2 ? 14 : -14,
              scale: 0.6,
            }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 14,
              delay: baseDelay + i * 0.035,
            }}
            whileHover={{
              y: -18,
              rotate: n % 2 ? 8 : -8,
              color: hoverColors[n % hoverColors.length],
              transition: { type: "spring", stiffness: 500, damping: 12 },
            }}
          >
            {char}
          </motion.span>
        );
      })}
    </span>
  );
}

function RotatingBadge({ className = "" }: { className?: string }) {
  const r = 58;
  return (
    <div className={`relative aspect-square ${className}`}>
      <div className="absolute inset-0 rounded-full border-2 border-plum bg-butter shadow-[4px_4px_0_#2A0F3D]" />
      <svg
        viewBox="0 0 160 160"
        className="spin-slow absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <path
            id="badge-path"
            d={`M80,80 m-${r},0 a${r},${r} 0 1,1 ${r * 2},0 a${r},${r} 0 1,1 -${r * 2},0`}
          />
        </defs>
        <text
          fill="#2A0F3D"
          fontSize="13"
          fontWeight="700"
          letterSpacing="1.6"
          style={{ fontFamily: "var(--font-figtree)" }}
        >
          <textPath href="#badge-path">{heroContent.badge}</textPath>
        </text>
      </svg>
      <Sticker
        kind="heart"
        className="wiggle-hover absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  );
}

type Polaroid = (typeof polaroids)[number];

function DraggablePolaroid({
  item,
  index,
  className,
  constraints,
}: {
  item: Polaroid;
  index: number;
  className: string;
  constraints: RefObject<HTMLElement | null>;
}) {
  return (
    <motion.div
      drag
      dragConstraints={constraints}
      dragElastic={0.12}
      data-cursor="drag"
      className={`absolute cursor-grab touch-none active:cursor-grabbing ${className}`}
      initial={{ opacity: 0, y: 80, rotate: item.rotate - 14, scale: 0.7 }}
      animate={{ opacity: 1, y: 0, rotate: item.rotate, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 110,
        damping: 13,
        delay: 0.75 + index * 0.14,
      }}
      whileHover={{ rotate: 0, scale: 1.04 }}
      whileDrag={{ scale: 1.08, rotate: item.rotate / 2, zIndex: 40 }}
    >
      <div
        className="polaroid bob"
        style={vars({
          "--bob-dur": `${5 + index}s`,
          "--bob-delay": `${index * 0.7}s`,
          "--bob-tilt": "1.5deg",
        })}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-lilac/40">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            draggable={false}
            priority={index === 0}
            sizes="(min-width: 1024px) 230px, 40vw"
            className="pointer-events-none select-none object-cover"
          />
        </div>
        <p className="font-hand py-2.5 text-center text-xl leading-none text-plum">
          {item.caption}
        </p>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineOneWords = heroContent.lineOne.split(" ");

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-36"
    >
      {/* Floating party bits */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Sticker
          kind="star"
          className="bob absolute left-[4%] top-[18%] hidden h-14 w-14 md:block"
          style={vars({ "--bob-rot": "-10deg" })}
        />
        <Sticker
          kind="sparkle"
          fill={palette.mint}
          className="bob absolute right-[8%] top-[46%] h-8 w-8 md:h-12 md:w-12"
          style={vars({ "--bob-dur": "6s", "--bob-delay": "1s" })}
        />
        <Sticker
          kind="flower"
          className="bob absolute bottom-[8%] left-[44%] hidden h-14 w-14 md:block"
          style={vars({ "--bob-dur": "7s", "--bob-rot": "20deg" })}
        />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lilac/50 md:h-[28rem] md:w-[28rem]" />
        <div className="absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-mint/50" />
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <motion.p
          className="inline-flex items-center gap-2 rounded-full border-2 border-plum bg-milk px-4 py-1.5 text-sm font-semibold"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="pulse-ring absolute inset-0 rounded-full bg-bubblegum" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-bubblegum" />
          </span>
          {heroContent.note}
        </motion.p>

        <motion.div
          className="absolute right-0 top-0 hidden w-36 md:block lg:w-44"
          initial={{ opacity: 0, scale: 0.3, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 140,
            damping: 14,
            delay: 0.55,
          }}
        >
          <RotatingBadge />
        </motion.div>

        <h1
          id="hero-title"
          aria-label={`${heroContent.lineOne} ${heroContent.lineTwo}`}
          className="font-display relative z-10 mt-6 text-[clamp(2.5rem,10.5vw,10rem)] font-semibold leading-[0.9] tracking-[-0.045em] md:mt-8"
        >
          <span aria-hidden className="block">
            {lineOneWords.map((word, i) => (
              <span key={word}>
                <BouncyWord
                  word={word}
                  startIndex={i * 4}
                  baseDelay={0.15 + i * 0.15}
                />
                {i < lineOneWords.length - 1 ? " " : null}
              </span>
            ))}
          </span>
          <span aria-hidden className="block">
            <BouncyWord
              word={heroContent.lineTwo}
              startIndex={7}
              baseDelay={0.4}
            />
          </span>
        </h1>

        <div className="mt-8 grid items-start gap-12 md:mt-12 lg:grid-cols-[minmax(0,29rem)_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="max-w-[30rem] text-lg leading-relaxed text-plum-soft md:text-xl">
              {heroContent.body}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={heroContent.primaryCta.href}
                className="btn btn-pink text-lg"
              >
                {heroContent.primaryCta.label}
                <Sticker
                  kind="sparkle"
                  fill={palette.butter}
                  className="h-5 w-5"
                />
              </a>
              <a
                href={heroContent.secondaryCta.href}
                className="btn btn-milk text-lg"
              >
                {heroContent.secondaryCta.label}
              </a>
            </div>
          </motion.div>

          {/* Desktop: a pile of polaroids you can drag around the hero */}
          <div className="relative hidden h-[22rem] lg:block">
            <DraggablePolaroid
              item={polaroids[0]}
              index={0}
              constraints={sectionRef}
              className="left-0 top-[6%] w-[33%] max-w-[230px]"
            />
            <DraggablePolaroid
              item={polaroids[1]}
              index={1}
              constraints={sectionRef}
              className="left-[31%] top-[-10%] w-[33%] max-w-[230px]"
            />
            <DraggablePolaroid
              item={polaroids[2]}
              index={2}
              constraints={sectionRef}
              className="left-[62%] top-[12%] w-[33%] max-w-[230px]"
            />
            <motion.p
              aria-hidden
              className="font-hand absolute -bottom-10 left-[18%] flex items-center gap-2 text-2xl text-berry"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
            >
              <svg
                viewBox="0 0 60 40"
                className="h-8 w-12 -scale-y-100"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M4 30C18 6 38 4 54 14" />
                <path d="M44 6l10 8-12 4" />
              </svg>
              {heroContent.dragHint}
            </motion.p>
          </div>

          {/* Mobile and tablet: a fanned row */}
          <div className="flex items-start justify-center lg:hidden">
            {polaroids.map((item, i) => (
              <motion.div
                key={item.caption}
                className={`polaroid w-[38%] max-w-[220px] ${i > 0 ? "-ml-[6%]" : ""} ${i === 1 ? "z-10 -mt-4" : "mt-4"}`}
                initial={{ opacity: 0, y: 40, rotate: item.rotate - 10 }}
                whileInView={{ opacity: 1, y: 0, rotate: item.rotate }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 14,
                  delay: i * 0.12,
                }}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-lilac/40">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="40vw"
                    className="object-cover"
                  />
                </div>
                <p className="font-hand py-2 text-center text-base leading-none">
                  {item.caption}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
