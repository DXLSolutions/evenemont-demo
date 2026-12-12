"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { statement } from "@/lib/content";

/** Little arch photos tucked into the sentence after these words. */
const inlineImages: Record<string, { src: string; alt: string }> = {
  studio: { src: "/images/occasion-date-night.webp", alt: "" },
  "florals,": { src: "/images/occasion-anniversary.webp", alt: "" },
  door: { src: "/images/occasion-proposal.webp", alt: "" },
};

function Word({
  children,
  progress,
  range,
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const words = statement.split(" ");

  return (
    <section aria-label="About Evenemont" className="px-5 py-28 md:px-10 md:py-44">
      <p
        ref={ref}
        className="mx-auto max-w-[1180px] font-serif text-[clamp(1.75rem,3.9vw,3.6rem)] leading-[1.22] tracking-[-0.02em]"
      >
        <span className="sr-only">{statement}</span>
        <span aria-hidden>
          {words.map((word, i) => {
            const start = i / words.length;
            const img = inlineImages[word.replace(/\.$/, "")] ?? inlineImages[word];
            return (
              <span key={i}>
                <Word progress={scrollYProgress} range={[start, start + 1 / words.length]}>
                  {word}
                </Word>
                {img && (
                  <span className="relative ml-[0.3em] inline-block h-[0.82em] w-[1.5em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline">
                    <Image src={img.src} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                )}{" "}
              </span>
            );
          })}
        </span>
      </p>
    </section>
  );
}
