"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[310] h-[2px] origin-left bg-[linear-gradient(90deg,var(--color-rose-deep),var(--color-gold))] shadow-[0_0_12px_var(--color-gold)]"
      style={{ scaleX }}
    />
  );
}
