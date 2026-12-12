"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { occasions } from "@/lib/content";
import { luxe } from "@/lib/motion";
import { planRoom } from "@/lib/plan";
import { Icon } from "@/components/icons";
import { SectionTitle } from "@/components/section-title";

export function Occasions() {
  const [active, setActive] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 140, damping: 22, mass: 0.6 });
  const y = useSpring(my, { stiffness: 140, damping: 22, mass: 0.6 });

  const onMove = (e: React.MouseEvent) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <section id="occasions" aria-labelledby="occasions-title" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <SectionTitle
          id="occasions-title"
          title="what are we celebrating?"
          intro="Five kinds of rooms we style every week. Choose one and we will start planning it with you."
        />

        {/* Mobile: arch cards */}
        <ul className="mt-14 grid gap-12 sm:grid-cols-2 md:hidden">
          {occasions.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1.1, ease: luxe, delay: (i % 2) * 0.1 }}
            >
              <div className="arch relative aspect-[4/5] overflow-hidden bg-wine">
                <Image src={item.image} alt={item.alt} fill sizes="(min-width: 640px) 45vw, 90vw" className="object-cover" />
              </div>
              <h3 className="mt-5 font-serif text-4xl tracking-[-0.02em]">{item.title}</h3>
              <p className="mt-2 text-smoke">{item.descriptor}</p>
              <button
                type="button"
                onClick={() => planRoom({ occasion: item.booking })}
                className="link-draw link-under mt-4 inline-flex items-center gap-2 text-flame"
              >
                Plan this one <Icon name="arrow" className="h-4 w-4" />
              </button>
            </motion.li>
          ))}
        </ul>

        {/* Desktop: editorial list with a photo that follows the cursor */}
        <ul
          ref={listRef}
          className="relative mt-20 hidden border-t hairline md:block"
          onMouseMove={onMove}
          onMouseLeave={() => setActive(null)}
        >
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-20 w-[17rem] lg:w-[20rem]"
            style={{ x, y, translateX: "-50%", translateY: "-50%" }}
          >
            <motion.div
              className="arch relative aspect-[4/5] overflow-hidden bg-wine"
              animate={{
                clipPath: active !== null ? "inset(0% 0% 0% 0% round 999px 999px 12px 12px)" : "inset(50% 50% 50% 50% round 999px 999px 12px 12px)",
                opacity: active !== null ? 1 : 0,
              }}
              transition={{ duration: 0.7, ease: luxe }}
            >
              {occasions.map((o, i) => (
                <motion.div
                  key={o.title}
                  className="absolute inset-0"
                  animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.12 }}
                  transition={{ duration: 0.8, ease: luxe }}
                >
                  <Image src={o.image} alt="" fill sizes="320px" className="object-cover" />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {occasions.map((item, i) => {
            const isActive = active === i;
            const dimmed = active !== null && !isActive;
            return (
              <li
                key={item.title}
                className="border-b hairline"
                onMouseEnter={() => setActive(i)}
              >
                <div className="relative z-10 flex items-center gap-10 py-7 lg:py-9">
                  <motion.span
                    className="font-serif text-[clamp(3rem,6.6vw,6.5rem)] leading-[1] tracking-[-0.035em]"
                    animate={{
                      x: isActive ? 24 : 0,
                      opacity: dimmed ? 0.28 : 1,
                      color: isActive ? "#EFB45F" : "#F4EADF",
                    }}
                    transition={{ duration: 0.7, ease: luxe }}
                  >
                    {item.title}
                  </motion.span>
                  <motion.p
                    className="ml-auto max-w-[17rem] text-right text-base leading-snug text-smoke lg:text-lg"
                    animate={{ opacity: dimmed ? 0.3 : 1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {item.descriptor}
                  </motion.p>
                  <button
                    type="button"
                    onClick={() => planRoom({ occasion: item.booking })}
                    onFocus={() => setActive(i)}
                    aria-label={`Plan a ${item.booking.toLowerCase()} room`}
                    className="group flex h-14 w-14 shrink-0 items-center justify-center rounded-full border hairline transition-colors duration-500 hover:border-flame hover:bg-flame hover:text-velvet"
                  >
                    <Icon name="arrow" className="h-5 w-5 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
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
