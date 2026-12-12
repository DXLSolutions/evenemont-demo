"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { packages } from "@/lib/content";
import { planRoom } from "@/lib/plan";
import { Sticker } from "@/components/sticker";
import { SectionTitle } from "@/components/section-title";

type Pkg = (typeof packages)[number];

function PackageCard({ pkg, index }: { pkg: Pkg; index: number }) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), {
    stiffness: 220,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), {
    stiffness: 220,
    damping: 18,
  });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.li
      className={`relative [perspective:1000px] ${pkg.featured ? "lg:-mt-6" : "lg:mt-6"}`}
      initial={{
        opacity: 0,
        y: 60,
        rotate: index === 1 ? 0 : index === 0 ? -4 : 4,
      }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 16,
        delay: index * 0.1,
      }}
    >
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{
          rotateX,
          rotateY,
          backgroundColor: pkg.color,
          transformStyle: "preserve-3d",
        }}
        className="sticker-card relative flex h-full flex-col rounded-[28px] p-7 md:p-9"
      >
        {pkg.featured && (
          <div
            className="absolute -right-3 -top-9 h-24 w-24 md:-right-5 md:h-28 md:w-28"
            style={{ transform: "translateZ(40px)" }}
          >
            <span className="font-hand flex h-full w-full rotate-12 items-center justify-center rounded-full border-2 border-plum bg-butter text-center text-xl leading-[0.95] shadow-[4px_4px_0_#2A0F3D]">
              most
              <br />
              booked
            </span>
            <Sticker
              kind="sparkle"
              fill="#FFF8FC"
              className="spin-slow absolute -left-3 -top-2 h-9 w-9"
            />
          </div>
        )}

        <h3 className="font-display text-5xl font-bold tracking-[-0.03em] md:text-6xl">
          {pkg.name}
        </h3>
        <p className="mt-3 text-lg font-medium">{pkg.blurb}</p>

        <ul className="mt-8 flex-1 space-y-3 border-t-2 border-plum pt-6">
          {pkg.inclusions.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-base font-medium md:text-lg"
            >
              <Sticker
                kind="heart"
                fill="#FFF8FC"
                className="mt-0.5 h-5 w-5 shrink-0"
              />
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm font-semibold">
          Priced on your date, palette and room size.
        </p>
        <button
          type="button"
          onClick={() => planRoom({ pkg: pkg.name })}
          className={`btn mt-4 w-full ${pkg.featured ? "btn-plum" : "btn-milk"}`}
        >
          Get a {pkg.name} quote
        </button>
      </motion.div>
    </motion.li>
  );
}

export function Packages() {
  return (
    <section
      id="packages"
      aria-labelledby="packages-title"
      className="relative px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionTitle
          id="packages-title"
          title="Pick your package"
          intro="Three starting points. Every room is quoted for you, so tell us what you are dreaming of."
        />
        <ul className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-3 lg:gap-8">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.name} pkg={pkg} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
