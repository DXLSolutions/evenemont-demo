"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { occasions } from "@/lib/content";

export function Occasions() {
  const [active, setActive] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 28, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 220, damping: 28, mass: 0.5 });

  const handleMove = (e: React.MouseEvent) => {
    if (reduceMotion) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <section id="occasions" className="bg-cream px-5 py-24 md:px-10 md:py-36 lg:py-44">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b hairline pb-8 md:mb-16 md:flex-row md:items-end">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
            <span className="mr-3 inline-block h-[5px] w-[5px] translate-y-[-2px] rounded-full bg-cherry align-middle" aria-hidden />
            The occasions
          </p>
          <p className="max-w-[320px] text-[14px] leading-[1.8] text-muted md:text-right">
            Five reasons to make a room feel like something.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative"
          onMouseMove={handleMove}
          onMouseLeave={() => setActive(null)}
        >
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-20 hidden w-[240px] md:block lg:w-[300px]"
            style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
          >
            <motion.div
              animate={{
                opacity: active !== null && !reduceMotion ? 1 : 0,
                scale: active !== null && !reduceMotion ? 1 : 0.92,
                rotate: active !== null ? -3 : -6,
              }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border border-[rgba(43,27,24,0.15)] bg-[#FCFAF7] p-2"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-blush/30">
                {occasions.map((o, i) => (
                  <Image
                    key={o.title}
                    src={o.image}
                    alt=""
                    fill
                    sizes="300px"
                    className="object-cover transition-opacity duration-300"
                    style={{ opacity: active === i ? 1 : 0 }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>

          <ul className="relative z-10">
            {occasions.map((item, i) => {
              const isActive = active === i;
              const dimmed = active !== null && active !== i;
              const isExpanded = expanded === i;
              return (
                <li key={item.title} className="border-b hairline">
                  <button
                    type="button"
                    className="group flex w-full min-w-0 items-start gap-3 py-6 text-left md:items-center md:gap-8 md:py-8"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(null)}
                    onClick={() => setExpanded(isExpanded ? null : i)}
                    aria-expanded={isExpanded}
                    aria-controls={`occasion-panel-${i}`}
                  >
                    <span className="pt-2 font-sans text-[11px] tracking-[0.2em] text-muted md:pt-0 md:text-[12px]">
                      {item.number}
                    </span>
                    <span
                      className="block font-serif text-[clamp(40px,8.8vw,148px)] leading-[0.82] tracking-[-0.045em] transition-[color,opacity,transform] duration-300"
                      style={{
                        color: isActive ? "#B3202E" : "#2B1B18",
                        fontStyle: isActive ? "italic" : "normal",
                        opacity: dimmed ? 0.3 : 1,
                        transform: isActive && !reduceMotion ? "translateX(12px)" : "translateX(0px)",
                      }}
                    >
                      {item.title}
                    </span>
                    <span
                      className="ml-auto hidden max-w-[260px] pt-4 text-right font-sans text-[12px] leading-[1.8] tracking-[0.01em] transition-opacity duration-300 md:block"
                      style={{ opacity: dimmed ? 0.3 : 1, color: "#5F4D49" }}
                    >
                      {item.descriptor}
                    </span>
                    <span
                      className="ml-auto pt-3 text-[18px] text-muted transition-transform duration-300 md:hidden"
                      aria-hidden
                      style={{ transform: isExpanded ? "rotate(45deg)" : "rotate(0deg)" }}
                    >
                      +
                    </span>
                  </button>

                  <div className="pb-5 pl-7 text-[13px] leading-[1.75] text-muted md:hidden">
                    <span style={{ opacity: dimmed ? 0.3 : 1 }}>{item.descriptor}</span>
                  </div>

                  <motion.div
                    id={`occasion-panel-${i}`}
                    initial={false}
                    animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden md:hidden"
                  >
                    <div className="pb-6 pl-7">
                      <div className="relative aspect-[4/5] w-full max-w-[340px] overflow-hidden border border-[rgba(43,27,24,0.15)] bg-[#FCFAF7] p-2">
                        <div className="relative h-full w-full overflow-hidden">
                          <Image src={item.image} alt={item.alt} fill sizes="80vw" className="object-cover" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
