"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { occasions } from "@/lib/content";
import { planRoom } from "@/lib/plan";
import { Sticker } from "@/components/sticker";
import { SectionTitle } from "@/components/section-title";

export function Occasions() {
  const [active, setActive] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 26, mass: 0.5 });
  const y = useSpring(my, { stiffness: 260, damping: 26, mass: 0.5 });

  const onMove = (e: React.MouseEvent) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <section
      id="occasions"
      aria-labelledby="occasions-title"
      className="px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionTitle
          id="occasions-title"
          title="What are we celebrating?"
          intro="Five kinds of rooms we style every week. Pick one and we will start planning."
        />

        <ul
          ref={listRef}
          className="relative mt-14 border-t-2 border-plum md:mt-20"
          onMouseMove={onMove}
          onMouseLeave={() => setActive(null)}
        >
          {/* Cursor-following preview, desktop only */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-30 hidden w-[15rem] md:block lg:w-[18rem]"
            style={{ x, y, translateX: "-50%", translateY: "-60%" }}
          >
            <motion.div
              className="polaroid"
              animate={{
                opacity: active !== null ? 1 : 0,
                scale: active !== null ? 1 : 0.6,
                rotate: active !== null ? (active % 2 ? 5 : -5) : -15,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-lilac/40">
                {occasions.map((o, i) => (
                  <Image
                    key={o.title}
                    src={o.image}
                    alt=""
                    fill
                    sizes="288px"
                    className="object-cover transition-opacity duration-300"
                    style={{ opacity: active === i ? 1 : 0 }}
                  />
                ))}
              </div>
              <p className="font-hand py-2.5 text-center text-xl leading-none">
                {active !== null ? occasions[active].title.toLowerCase() : " "}
              </p>
            </motion.div>
          </motion.div>

          {occasions.map((item, i) => {
            const isActive = active === i;
            const isOpen = expanded === i;
            return (
              <li
                key={item.title}
                className="relative overflow-hidden border-b-2 border-plum"
                onMouseEnter={() => setActive(i)}
              >
                <motion.span
                  aria-hidden
                  className="absolute inset-0 origin-bottom"
                  style={{ backgroundColor: item.color }}
                  initial={false}
                  animate={{ scaleY: isActive || isOpen ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                />

                {/* Mobile: tap to open */}
                <button
                  type="button"
                  className="relative flex w-full items-center gap-4 px-1 py-5 text-left md:hidden"
                  onClick={() => setExpanded(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`occasion-panel-${i}`}
                >
                  <Sticker kind={item.sticker} className="h-9 w-9 shrink-0" />
                  <span className="font-display text-[clamp(2rem,9vw,3rem)] font-semibold leading-none tracking-[-0.035em]">
                    {item.title}
                  </span>
                  <motion.span
                    aria-hidden
                    className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-plum bg-milk text-xl font-bold"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`occasion-panel-${i}`}
                      className="relative md:hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="flex gap-4 px-1 pb-6">
                        <div className="polaroid w-[42%] shrink-0 -rotate-3">
                          <div className="relative aspect-[4/5] overflow-hidden rounded-[3px]">
                            <Image
                              src={item.image}
                              alt={item.alt}
                              fill
                              sizes="42vw"
                              className="object-cover"
                            />
                          </div>
                          <div className="h-3" />
                        </div>
                        <div className="flex flex-col justify-between gap-4">
                          <p className="text-lg leading-snug">
                            {item.descriptor}
                          </p>
                          <button
                            type="button"
                            onClick={() => planRoom({ occasion: item.booking })}
                            className="btn btn-plum self-start px-5 py-2.5 text-base"
                          >
                            Plan this one
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Desktop row */}
                <div className="relative hidden items-center gap-8 px-4 py-6 md:flex lg:py-7">
                  <motion.span
                    aria-hidden
                    animate={{
                      rotate: isActive ? -12 : 0,
                      scale: isActive ? 1.15 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 14 }}
                  >
                    <Sticker
                      kind={item.sticker}
                      className="h-12 w-12 lg:h-14 lg:w-14"
                    />
                  </motion.span>
                  <motion.span
                    className="font-display text-[clamp(3rem,7vw,6.75rem)] font-semibold leading-[0.95] tracking-[-0.04em]"
                    animate={{ x: isActive ? 16 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  >
                    {item.title}
                  </motion.span>
                  <p className="ml-auto max-w-[16rem] text-right text-lg leading-snug">
                    {item.descriptor}
                  </p>
                  <button
                    type="button"
                    onClick={() => planRoom({ occasion: item.booking })}
                    onFocus={() => setActive(i)}
                    className="btn btn-plum shrink-0 px-5 py-2.5 text-base"
                  >
                    Plan this one
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
