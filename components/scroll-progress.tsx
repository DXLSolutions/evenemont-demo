"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-110 h-1.5 origin-left"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg,#FF4FA3 0 20%,#FF9A4D 20% 40%,#FFE066 40% 60%,#A8EBCB 60% 80%,#C9B6FF 80% 100%)",
      }}
    />
  );
}
